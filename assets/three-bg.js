// Shared Reading Progress Bar + Three.js Warm Sunlit Ambient Motion
(function () {
  const progressEl = document.getElementById('readProgress');
  if (progressEl) {
    window.addEventListener('scroll', () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressEl.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    }, { passive: true });
  }

  const canvas = document.getElementById('three-bg');
  const motionBtn = document.getElementById('motionBtn');
  if (typeof THREE === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (motionBtn) motionBtn.style.display = 'none'; // nothing to toggle
    return;
  }
  if (!canvas) return;

  let motionEnabled = true;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    if (motionBtn) motionBtn.style.display = 'none';
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.5, 9);
  renderer.setPixelRatio(window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  scene.add(new THREE.AmbientLight(0xfff8ee, 1.0));
  const sunLight = new THREE.DirectionalLight(0xfb7185, 1.0);
  sunLight.position.set(5, 8, 6);
  scene.add(sunLight);

  const vesselGroup = new THREE.Group();
  vesselGroup.position.set(3.6, -0.2, -2.5);
  vesselGroup.add(new THREE.Mesh(
    new THREE.CylinderGeometry(0.9, 0.98, 1.8, 32),
    new THREE.MeshPhysicalMaterial({ color: 0xec4899, roughness: 0.25, transparent: true, opacity: 0.2 })
  ));
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.4, 0.28, 24),
    new THREE.MeshStandardMaterial({ color: 0x7c3aed, roughness: 0.4, transparent: true, opacity: 0.55 })
  );
  collar.position.y = 1.04;
  vesselGroup.add(collar);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.85, 0.01, 16, 80),
    new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.45 })
  );
  ring.rotation.x = Math.PI / 2.5;
  vesselGroup.add(ring);
  scene.add(vesselGroup);

  const count = 170;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0xf59e0b, size: 0.09, transparent: true, opacity: 0.7 })
  );
  scene.add(particles);

  let mouseX = 0, mouseY = 0, scrollRatio = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.8;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
  });
  window.addEventListener('scroll', () => {
    scrollRatio = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }, { passive: true });
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  if (motionBtn) {
    motionBtn.addEventListener('click', () => {
      motionEnabled = !motionEnabled;
      motionBtn.textContent = motionEnabled ? '3D Motion: ON' : '3D Motion: OFF';
      motionBtn.setAttribute('aria-pressed', String(motionEnabled));
      canvas.style.opacity = motionEnabled ? '1' : '0';
      if (motionEnabled) start(); else stop();
    });
  }

  const clock = new THREE.Clock();
  let rafId = null;
  function start() { if (rafId === null && motionEnabled && !document.hidden) rafId = requestAnimationFrame(animate); }
  function stop() { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; } }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  function animate() {
    rafId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    vesselGroup.position.x += (3.6 * Math.cos(scrollRatio * Math.PI * 1.1) - vesselGroup.position.x) * 0.04;
    vesselGroup.position.y = -0.2 + Math.sin(t * 0.8) * 0.14;
    vesselGroup.rotation.y = t * 0.18 + scrollRatio * 1.6 + mouseX * 0.35;
    ring.rotation.z = t * 0.22;
    const posArr = pGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      posArr[i * 3 + 1] += 0.004;
      if (posArr[i * 3 + 1] > 5.5) posArr[i * 3 + 1] = -5.5;
    }
    pGeo.attributes.position.needsUpdate = true;
    particles.rotation.y = t * 0.018;
    camera.position.x += (mouseX - camera.position.x) * 0.04;
    camera.position.y += (0.5 - mouseY - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  start();
})();
