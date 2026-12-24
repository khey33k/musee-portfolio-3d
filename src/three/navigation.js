import * as THREE from 'three';
import { MUSEUM_LAYOUT } from './museumBuilder.js';

const PLAYER_RADIUS = 0.45;
const WALK_SPEED = 6.2;
const SPRINT_SPEED = 9.4;
const PITCH_LIMIT = 0.6;

function lookAngles(from, to) {
  const dir = new THREE.Vector3().subVectors(to, from).normalize();
  const yaw = Math.atan2(-dir.x, -dir.z);
  const pitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.98, 0.98));
  return { yaw, pitch };
}

function lerpAngle(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

/**
 * Courbe d'accélération vive au départ et posée à l'arrivée (zéro sensation de lenteur).
 */
function easeSnappy(t) {
  const outCubic = 1 - Math.pow(1 - t, 3);
  const inOut = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  return outCubic * 0.62 + inOut * 0.38;
}

function segmentNearOrigin(ax, az, bx, bz, minDist = 2.05) {
  const dx = bx - ax;
  const dz = bz - az;
  const lenSq = dx * dx + dz * dz;
  if (lenSq < 0.001) return false;
  const t = THREE.MathUtils.clamp(-(ax * dx + az * dz) / lenSq, 0, 1);
  const cx = ax + t * dx;
  const cz = az + t * dz;
  return Math.hypot(cx, cz) < minDist;
}

export class MuseumNavigator {
  constructor({
    camera,
    domElement,
    scene,
    museum,
    onRoomChange,
    onExhibitSelect,
    onHoverChange,
    onPointerLockChange,
    onManualMove,
    onFloorStep,
  }) {
    this.camera = camera;
    this.domElement = domElement;
    this.scene = scene;
    this.museum = museum;

    this.onRoomChange = onRoomChange || (() => {});
    this.onExhibitSelect = onExhibitSelect || (() => {});
    this.onHoverChange = onHoverChange || (() => {});
    this.onPointerLockChange = onPointerLockChange || (() => {});
    this.onManualMove = onManualMove || (() => {});
    this.onFloorStep = onFloorStep || (() => {});

    this.enabled = false;
    this.isPointerLocked = false;
    this.isInspecting = false;
    this.currentRoomId = 'atrium';

    this.camera.rotation.order = 'YXZ';
    this.camera.position.copy(MUSEUM_LAYOUT.atrium.entryPos);
    const initAngles = lookAngles(MUSEUM_LAYOUT.atrium.entryPos, MUSEUM_LAYOUT.atrium.entryTarget);
    this.yaw = initAngles.yaw;
    this.pitch = initAngles.pitch;
    this.targetYaw = initAngles.yaw;
    this.targetPitch = initAngles.pitch;
    this.camera.rotation.set(this.pitch, this.yaw, 0);

    // Parallaxe subtile pendant la lecture d'une fiche
    this.parallaxOffset = { x: 0, y: 0 };

    // Mouvement clavier + inertie fluide molette/trackpad
    this.keys = new Set();
    this.velocity = new THREE.Vector3();
    this.wheelForwardVel = 0;
    this.walkPhase = 0;

    // Vecteurs réutilisés à chaque frame (zéro allocation GC)
    this._fwd = new THREE.Vector3();
    this._right = new THREE.Vector3();
    this._desiredVel = new THREE.Vector3();
    this._centerNDC = new THREE.Vector2(0, 0);

    // Souris / Raycasting optimisé (~20Hz hors clic)
    this.isDragging = false;
    this.lastPointerPos = { x: 0, y: 0 };
    this.dragMoved = 0;
    this.pointerNDC = new THREE.Vector2(99, 99);
    this.raycaster = new THREE.Raycaster();
    this.hoveredInteractable = null;
    this.floorHoverPoint = null;
    this.hoverAccum = 0;
    this.pointerDirty = false;

    this.transition = null;

    this.floorMarker = this._createFloorMarker();
    this.scene.add(this.floorMarker);

    this.clickRipple = this._createClickRipple();
    this.scene.add(this.clickRipple);
    this.rippleProgress = 1;

    this._bindEvents();
  }

  _createFloorMarker() {
    const group = new THREE.Group();
    group.visible = false;

    const outer = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.285, 36),
      new THREE.MeshBasicMaterial({
        color: '#B59463',
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    outer.rotation.x = -Math.PI / 2;
    outer.userData.noAO = true;

    const inner = new THREE.Mesh(
      new THREE.CircleGeometry(0.06, 20),
      new THREE.MeshBasicMaterial({
        color: '#B59463',
        transparent: true,
        opacity: 0.62,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    inner.rotation.x = -Math.PI / 2;
    inner.userData.noAO = true;

    group.add(outer, inner);
    return group;
  }

  _createClickRipple() {
    const mat = new THREE.MeshBasicMaterial({
      color: '#B59463',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.26, 0.31, 40), mat);
    ring.userData.noAO = true;
    ring.rotation.x = -Math.PI / 2;
    ring.visible = false;
    return ring;
  }

  _spawnClickRipple(x, z) {
    this.clickRipple.position.set(x, 0.018, z);
    this.clickRipple.scale.set(0.6, 1, 0.6);
    this.clickRipple.visible = true;
    this.rippleProgress = 0;
  }

  setInspecting(flag) {
    this.isInspecting = flag;
  }

  setEnabled(flag) {
    if (flag && !this.enabled) {
      this.camera.rotation.order = 'YXZ';
      this.yaw = this.camera.rotation.y;
      this.pitch = THREE.MathUtils.clamp(this.camera.rotation.x, -PITCH_LIMIT, PITCH_LIMIT);
      this.targetYaw = this.yaw;
      this.targetPitch = this.pitch;
    }
    this.enabled = flag;
    if (!flag) {
      this.keys.clear();
      this.isDragging = false;
      this.wheelForwardVel = 0;
      this.floorMarker.visible = false;
    }
  }

  requestImmersionMode() {
    if (this.domElement.requestPointerLock) {
      this.domElement.requestPointerLock();
    }
  }

  exitImmersionMode() {
    if (document.pointerLockElement === this.domElement) {
      document.exitPointerLock();
    }
  }

  toggleImmersionMode() {
    if (this.isPointerLocked) this.exitImmersionMode();
    else this.requestImmersionMode();
  }

  detectRoomAt(x, z) {
    for (const [id, meta] of this.museum.roomsMeta.entries()) {
      if (id === 'atrium') continue;
      const b = meta.bounds;
      if (x >= b.minX - 0.5 && x <= b.maxX + 0.5 && z >= b.minZ - 0.5 && z <= b.maxZ + 0.5) {
        return id;
      }
    }
    return 'atrium';
  }

  _collides(x, z) {
    if (x < -19.2 || x > 19.2 || z < -16.8 || z > 16.8) return true;
    const cols = this.museum.colliders;
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      if (
        x + PLAYER_RADIUS > c.minX &&
        x - PLAYER_RADIUS < c.maxX &&
        z + PLAYER_RADIUS > c.minZ &&
        z - PLAYER_RADIUS < c.maxZ
      ) {
        return true;
      }
    }
    return false;
  }

  _buildDoorwayWaypoints(startPos, endPos, targetRoomId) {
    const startRoomId = this.detectRoomAt(startPos.x, startPos.z);
    const pts = [startPos.clone()];

    if (startRoomId !== targetRoomId) {
      if (startRoomId !== 'atrium') {
        const fromMeta = this.museum.roomsMeta.get(startRoomId);
        if (fromMeta) pts.push(fromMeta.atriumApproach.clone());
      }

      const lastPt = pts[pts.length - 1];
      const nextAnchor =
        targetRoomId === 'atrium'
          ? endPos
          : this.museum.roomsMeta.get(targetRoomId)?.atriumApproach || endPos;

      if (segmentNearOrigin(lastPt.x, lastPt.z, nextAnchor.x, nextAnchor.z, 2.15)) {
        const candidates = [
          new THREE.Vector3(-3.3, MUSEUM_LAYOUT.eyeHeight, -2.9),
          new THREE.Vector3(3.3, MUSEUM_LAYOUT.eyeHeight, -2.9),
          new THREE.Vector3(3.3, MUSEUM_LAYOUT.eyeHeight, 2.9),
          new THREE.Vector3(-3.3, MUSEUM_LAYOUT.eyeHeight, 2.9),
        ];
        let best = candidates[0];
        let bestScore = Infinity;
        for (const c of candidates) {
          const score = lastPt.distanceTo(c) + c.distanceTo(nextAnchor);
          if (score < bestScore) {
            bestScore = score;
            best = c;
          }
        }
        pts.push(best);
      }

      if (targetRoomId !== 'atrium') {
        const toMeta = this.museum.roomsMeta.get(targetRoomId);
        if (toMeta && toMeta.atriumApproach.distanceTo(endPos) > 1.2) {
          pts.push(toMeta.atriumApproach.clone());
        }
      }
    }

    pts.push(endPos.clone());

    const cleaned = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].distanceTo(cleaned[cleaned.length - 1]) > 0.35) {
        cleaned.push(pts[i]);
      }
    }
    if (cleaned.length < 2) cleaned.push(endPos.clone());
    return cleaned;
  }

  _startTransition(waypoints, targetLookAt, duration = 0.72, onComplete = null) {
    const curve =
      waypoints.length >= 3
        ? new THREE.CatmullRomCurve3(waypoints, false, 'centripetal', 0.35)
        : new THREE.LineCurve3(waypoints[0], waypoints[waypoints.length - 1]);

    const endPos = waypoints[waypoints.length - 1];
    const endAngles = lookAngles(endPos, targetLookAt);

    this.wheelForwardVel = 0;
    this.transition = {
      curve,
      startYaw: this.yaw,
      startPitch: this.pitch,
      endYaw: endAngles.yaw,
      endPitch: endAngles.pitch,
      elapsed: 0,
      duration,
      onComplete,
    };
  }

  navigateToRoom(roomId, onComplete = null) {
    const meta = this.museum.roomsMeta.get(roomId);
    if (!meta) return;

    const waypoints = this._buildDoorwayWaypoints(this.camera.position, meta.entryPos, roomId);
    const totalDist = waypoints.reduce(
      (acc, p, idx) => (idx === 0 ? 0 : acc + p.distanceTo(waypoints[idx - 1])),
      0
    );
    const duration = THREE.MathUtils.clamp(totalDist / 15.5, 0.42, 0.98);
    this._startTransition(waypoints, meta.entryLook, duration, onComplete);
  }

  focusExhibit(exhibitId, onComplete = null) {
    const item = this.museum.exhibitMap.get(exhibitId);
    if (!item) return;

    const waypoints = this._buildDoorwayWaypoints(this.camera.position, item.viewPos, item.roomId);
    const totalDist = waypoints.reduce(
      (acc, p, idx) => (idx === 0 ? 0 : acc + p.distanceTo(waypoints[idx - 1])),
      0
    );
    const duration = THREE.MathUtils.clamp(totalDist / 14.5, 0.32, 0.86);
    this._startTransition(waypoints, item.viewTarget, duration, onComplete);
  }

  walkToFloorPoint(point) {
    const target = new THREE.Vector3(point.x, MUSEUM_LAYOUT.eyeHeight, point.z);
    if (this._collides(target.x, target.z)) return;

    const dist = this.camera.position.distanceTo(target);
    if (dist < 0.4) return;

    this._spawnClickRipple(point.x, point.z);
    this.onFloorStep();

    const targetRoom = this.detectRoomAt(target.x, target.z);
    const waypoints = this._buildDoorwayWaypoints(this.camera.position, target, targetRoom);

    const forwardLook = target
      .clone()
      .add(
        new THREE.Vector3()
          .subVectors(target, this.camera.position)
          .setY(0)
          .normalize()
          .multiplyScalar(4)
      );
    forwardLook.y = 1.62;

    const duration = THREE.MathUtils.clamp(dist / 11.2, 0.24, 0.72);
    this._startTransition(waypoints, forwardLook, duration);
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (!this.enabled) return;
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      if (this.isInspecting && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
        return;
      }

      const moveCodes = [
        'KeyW',
        'KeyA',
        'KeyS',
        'KeyD',
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
        'ShiftLeft',
        'ShiftRight',
      ];
      if (moveCodes.includes(e.code)) {
        this.keys.add(e.code);
        if (this.transition && e.code !== 'ShiftLeft' && e.code !== 'ShiftRight') {
          this.transition = null;
        }
        if (e.code !== 'ShiftLeft' && e.code !== 'ShiftRight') {
          this.onManualMove();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.isDragging = false;
      this.wheelForwardVel = 0;
    });

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = document.pointerLockElement === this.domElement;
      this.onPointerLockChange(this.isPointerLocked);
      if (this.isPointerLocked) {
        this.floorMarker.visible = false;
      }
    });

    this.domElement.addEventListener('pointerdown', (e) => {
      if (!this.enabled || e.button !== 0) return;
      if (this.isPointerLocked) {
        this._handleCenterClick();
        return;
      }
      this.isDragging = true;
      this.dragMoved = 0;
      this.lastPointerPos = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.enabled) return;

      if (this.isPointerLocked) {
        this.targetYaw -= e.movementX * 0.0026;
        this.targetPitch = THREE.MathUtils.clamp(
          this.targetPitch - e.movementY * 0.0023,
          -PITCH_LIMIT,
          PITCH_LIMIT
        );
        this.transition = null;
        return;
      }

      const rect = this.domElement.getBoundingClientRect();
      this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.pointerDirty = true;

      if (this.isDragging) {
        const dx = e.clientX - this.lastPointerPos.x;
        const dy = e.clientY - this.lastPointerPos.y;
        this.lastPointerPos = { x: e.clientX, y: e.clientY };
        this.dragMoved += Math.hypot(dx, dy);

        if (this.dragMoved > 3) {
          this.transition = null;
          this.targetYaw += dx * 0.0056;
          this.targetPitch = THREE.MathUtils.clamp(
            this.targetPitch + dy * 0.0042,
            -PITCH_LIMIT,
            PITCH_LIMIT
          );
          this.domElement.style.cursor = 'grabbing';
        }
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (!this.enabled || !this.isDragging) return;
      this.isDragging = false;
      this.domElement.style.cursor = 'default';

      if (this.dragMoved < 7 && e.target === this.domElement) {
        // Raycast immédiat au moment du clic pour une précision instantanée
        this._performHoverRaycast(performance.now() * 0.001);
        this._handlePointerClick();
      }
    });

    // Défilement trackpad / molette fluide par inertie :
    // vertical = avancer/reculer en douceur, horizontal (trackpad 2 doigts) = tourner le regard !
    this.domElement.addEventListener(
      'wheel',
      (e) => {
        if (!this.enabled) return;
        e.preventDefault();
        this.transition = null;
        this.onManualMove();

        const impulse = THREE.MathUtils.clamp(-e.deltaY * 0.095, -9.5, 9.5);
        this.wheelForwardVel = THREE.MathUtils.clamp(
          this.wheelForwardVel * 0.55 + impulse,
          -10,
          10
        );

        if (Math.abs(e.deltaX) > 2) {
          this.targetYaw -= e.deltaX * 0.0032;
        }
      },
      { passive: false }
    );
  }

  _handleCenterClick() {
    this.raycaster.setFromCamera(this._centerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.museum.interactables, false);
    if (hits.length > 0 && hits[0].distance < 15) {
      const u = hits[0].object.userData;
      if (u.interactType === 'exhibit') {
        this.exitImmersionMode();
        this.focusExhibit(u.exhibitId);
        this.onExhibitSelect(u.exhibitId);
      } else if (u.interactType === 'portal') {
        this.navigateToRoom(u.roomId);
      }
    }
  }

  _handlePointerClick() {
    if (this.hoveredInteractable) {
      const u = this.hoveredInteractable.userData;
      if (u.interactType === 'exhibit') {
        this.focusExhibit(u.exhibitId);
        this.onExhibitSelect(u.exhibitId);
        return;
      }
      if (u.interactType === 'portal') {
        this.navigateToRoom(u.roomId);
        return;
      }
    }

    if (this.floorHoverPoint) {
      this.walkToFloorPoint(this.floorHoverPoint);
    }
  }

  _performHoverRaycast(elapsedTime) {
    const castCoords = this.isPointerLocked ? this._centerNDC : this.pointerNDC;
    this.raycaster.setFromCamera(castCoords, this.camera);

    const hits = this.raycaster.intersectObjects(this.museum.interactables, false);
    let nextHovered = null;
    if (hits.length > 0 && hits[0].distance < 16) {
      nextHovered = hits[0].object;
    }

    if (nextHovered !== this.hoveredInteractable) {
      this.hoveredInteractable = nextHovered;
      if (nextHovered) {
        const u = nextHovered.userData;
        this.onHoverChange({
          type: u.interactType,
          label: u.label,
          sublabel: u.sublabel,
          accentColor: u.accentColor,
        });
      } else {
        this.onHoverChange(null);
      }
    }

    if (this.hoveredInteractable) {
      this.floorHoverPoint = null;
      this.floorMarker.visible = false;
      if (!this.isPointerLocked) this.domElement.style.cursor = 'pointer';
      return;
    }

    if (!this.isPointerLocked && !this.isInspecting) {
      const floorHits = this.raycaster.intersectObjects(this.museum.floorMeshes, false);
      if (floorHits.length > 0 && floorHits[0].distance < 15 && floorHits[0].distance > 0.65) {
        const pt = floorHits[0].point;
        if (!this._collides(pt.x, pt.z)) {
          this.floorHoverPoint = pt;
          this.floorMarker.visible = true;
          this.floorMarker.position.set(pt.x, 0.016, pt.z);
          const pulse = 1 + Math.sin(elapsedTime * 4.5) * 0.07;
          this.floorMarker.scale.set(pulse, 1, pulse);
          this.domElement.style.cursor = 'pointer';
          return;
        }
      }
    }

    this.floorHoverPoint = null;
    this.floorMarker.visible = false;
    if (!this.isPointerLocked) this.domElement.style.cursor = 'grab';
  }

  _updateHover(dt, elapsedTime) {
    if (!this.enabled || this.isDragging) {
      this.floorMarker.visible = false;
      return;
    }

    // Raycast léger à ~20 Hz (ou dès que le curseur bouge) pour garder 60–120 FPS constants
    this.hoverAccum += dt;
    if (this.hoverAccum >= 0.05 && (this.pointerDirty || this.isPointerLocked || this.velocity.lengthSq() > 0.05)) {
      this.hoverAccum = 0;
      this.pointerDirty = false;
      this._performHoverRaycast(elapsedTime);
    }

    // Animation douce des contours au survol
    const list = this.museum.interactables;
    const activeHl = this.hoveredInteractable?.userData?.highlightMesh || null;
    for (let i = 0; i < list.length; i++) {
      const hl = list[i].userData.highlightMesh;
      if (!hl || !hl.material) continue;
      const targetOp = hl === activeHl ? 0.78 : 0.0;
      if (Math.abs(targetOp - hl.material.opacity) > 0.005) {
        hl.material.opacity += (targetOp - hl.material.opacity) * 0.22;
      }
    }
  }

  update(dt, elapsedTime) {
    const safeDt = Math.min(dt, 0.05);

    if (this.rippleProgress < 1) {
      this.rippleProgress = Math.min(1, this.rippleProgress + safeDt * 2.4);
      const ease = 1 - Math.pow(1 - this.rippleProgress, 3);
      const scale = 0.65 + ease * 1.9;
      this.clickRipple.scale.set(scale, 1, scale);
      this.clickRipple.material.opacity = (1 - this.rippleProgress) * 0.75;
      if (this.rippleProgress >= 1) this.clickRipple.visible = false;
    }

    if (this.transition) {
      this.transition.elapsed += safeDt;
      const rawT = Math.min(this.transition.elapsed / this.transition.duration, 1);
      const t = easeSnappy(rawT);

      const pos = this.transition.curve.getPoint(t);
      this.camera.position.copy(pos);

      this.yaw = lerpAngle(this.transition.startYaw, this.transition.endYaw, t);
      this.pitch = THREE.MathUtils.lerp(this.transition.startPitch, this.transition.endPitch, t);
      this.targetYaw = this.yaw;
      this.targetPitch = this.pitch;
      this.camera.rotation.set(this.pitch, this.yaw, 0);

      if (rawT >= 1) {
        const cb = this.transition.onComplete;
        this.transition = null;
        if (cb) cb();
      }
    } else if (this.enabled) {
      // Orientation ultra-réactive sans latence perceptible
      const rotDamp = 1 - Math.exp(-28 * safeDt);
      this.yaw = lerpAngle(this.yaw, this.targetYaw, rotDamp);
      this.pitch = THREE.MathUtils.lerp(this.pitch, this.targetPitch, rotDamp);

      let pYaw = 0;
      let pPitch = 0;
      if (this.isInspecting && !this.isDragging && Math.abs(this.pointerNDC.x) <= 1) {
        const targetPx = -this.pointerNDC.x * 0.022;
        const targetPy = this.pointerNDC.y * 0.014;
        this.parallaxOffset.x += (targetPx - this.parallaxOffset.x) * 0.1;
        this.parallaxOffset.y += (targetPy - this.parallaxOffset.y) * 0.1;
        pYaw = this.parallaxOffset.x;
        pPitch = this.parallaxOffset.y;
      } else {
        this.parallaxOffset.x *= 0.85;
        this.parallaxOffset.y *= 0.85;
      }

      this.camera.rotation.set(this.pitch + pPitch, this.yaw + pYaw, 0);

      // Calcul direction clavier + inertie fluide molette/trackpad
      const moveForward =
        (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
        (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
      const moveRight =
        (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) -
        (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0);

      const speed =
        this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') ? SPRINT_SPEED : WALK_SPEED;

      this._fwd.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      this._right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      this._desiredVel.set(0, 0, 0);

      if (moveForward !== 0 || moveRight !== 0) {
        this._desiredVel
          .addScaledVector(this._fwd, moveForward)
          .addScaledVector(this._right, moveRight)
          .normalize()
          .multiplyScalar(speed);
      }

      // Ajout fluide de l'impulsion trackpad/molette
      if (Math.abs(this.wheelForwardVel) > 0.04) {
        this._desiredVel.addScaledVector(this._fwd, this.wheelForwardVel);
        this.wheelForwardVel *= Math.exp(-10.5 * safeDt);
      } else {
        this.wheelForwardVel = 0;
      }

      const isAccelerating = this._desiredVel.lengthSq() > 0.01;
      const velDamp = 1 - Math.exp(-(isAccelerating ? 18 : 20) * safeDt);
      this.velocity.lerp(this._desiredVel, velDamp);

      if (this.velocity.lengthSq() > 0.0004) {
        const nextX = this.camera.position.x + this.velocity.x * safeDt;
        const nextZ = this.camera.position.z + this.velocity.z * safeDt;

        if (!this._collides(nextX, this.camera.position.z)) {
          this.camera.position.x = nextX;
        }
        if (!this._collides(this.camera.position.x, nextZ)) {
          this.camera.position.z = nextZ;
        }

        this.walkPhase += safeDt * 8.5;
        this.camera.position.y = MUSEUM_LAYOUT.eyeHeight + Math.sin(this.walkPhase) * 0.012;
      } else {
        this.camera.position.y += (MUSEUM_LAYOUT.eyeHeight - this.camera.position.y) * 0.2;
      }
    }

    const detected = this.detectRoomAt(this.camera.position.x, this.camera.position.z);
    if (detected !== this.currentRoomId) {
      this.currentRoomId = detected;
      this.onRoomChange(detected);
    }

    this._updateHover(safeDt, elapsedTime);
  }

  getPlayerPose() {
    return {
      x: this.camera.position.x,
      z: this.camera.position.z,
      yaw: this.yaw,
      roomId: this.currentRoomId,
    };
  }
}
