import * as THREE from 'three';

export function createScene(canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
  camera.position.z = 6;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);

  // --- Signature element: wireframe orb built from icosahedron + point cloud
  const group = new THREE.Group();
  scene.add(group);

  const coreGeo = new THREE.IcosahedronGeometry(1.6, 2);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0xff8a3d, wireframe: true, transparent: true, opacity: 0.35,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  const innerGeo = new THREE.IcosahedronGeometry(1.15, 1);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0xece7df, wireframe: true, transparent: true, opacity: 0.18,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  group.add(innerMesh);

  // Orbiting point cloud
  const starCount = 600;
  const positions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 2.4 + Math.random() * 1.4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xff8a3d, size: 0.025, transparent: true, opacity: 0.7 });
  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  // Distant ambient background dust
  const dustCount = 300;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 20;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({ color: 0x8a8a93, size: 0.015, transparent: true, opacity: 0.4 });
  scene.add(new THREE.Points(dustGeo, dustMat));

  // --- Interaction state
  const mouse = { x: 0, y: 0 };
  let scrollT = 0; // 0..1 across whole page

  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / innerHeight) * 2 + 1;
  });

  window.addEventListener('scroll', () => {
    const max = document.body.scrollHeight - innerHeight;
    scrollT = max > 0 ? window.scrollY / max : 0;
  });

  window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    const t = clock.getElapsedTime();

    group.rotation.y = t * 0.08 + scrollT * Math.PI * 1.5;
    group.rotation.x = scrollT * Math.PI * 0.4;
    core.rotation.y -= 0.0015;
    innerMesh.rotation.x += 0.001;
    stars.rotation.y += 0.0006;

    // parallax toward mouse
    camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (mouse.y * 0.4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    // move orb back as user scrolls into content sections
    group.position.x = THREE.MathUtils.lerp(0, 1.8, Math.min(scrollT * 2, 1));
    group.position.z = -scrollT * 3;
    const fade = 1 - Math.min(scrollT * 1.4, 1) * 0.6;
    coreMat.opacity = 0.35 * fade;
    innerMat.opacity = 0.18 * fade;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  return { scene, camera, renderer };
}
