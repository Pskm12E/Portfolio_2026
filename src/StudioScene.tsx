import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { ArrowClockwise, ArrowCounterClockwise } from "@phosphor-icons/react";

class RoundedLoop extends THREE.Curve<THREE.Vector3> {
  constructor() {
    super();
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const angle = t * Math.PI * 2;
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return target.set(
      Math.sign(c) * Math.pow(Math.abs(c), 0.52) * 1.58,
      Math.sign(s) * Math.pow(Math.abs(s), 0.52) * 1.18,
      0,
    );
  }
}

export default function StudioScene({
  quiet,
  apart,
}: {
  quiet: boolean;
  apart: boolean;
}) {
  const container = useRef<HTMLDivElement>(null);
  const splitRef = useRef(apart);
  const rotateRef = useRef<(direction: number) => void>(() => {});
  const renderRef = useRef<() => void>(() => {});
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    splitRef.current = apart;
    renderRef.current();
  }, [apart]);

  useEffect(() => {
    const host = container.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.3, 11.5);
    const environment = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(environment, 0.04);
    scene.environment = env.texture;
    environment.dispose();
    const hemi = new THREE.HemisphereLight("#dcefff", "#7a99b8", 1.8);
    scene.add(hemi);
    const key = new THREE.DirectionalLight("#ffffff", 4);
    key.position.set(-3, 5, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight("#92caff", 4);
    rim.position.set(5, 2, -3);
    scene.add(rim);
    const group = new THREE.Group();
    const geometry = new THREE.TubeGeometry(
      new RoundedLoop(),
      256,
      0.35,
      48,
      true,
    );
    const blue = new THREE.MeshPhysicalMaterial({
      color: "#75afe9",
      metalness: 0.78,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.13,
      envMapIntensity: 1.3,
    });
    const chrome = new THREE.MeshPhysicalMaterial({
      color: "#e5edf4",
      metalness: 1,
      roughness: 0.21,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.5,
    });
    const linkA = new THREE.Mesh(geometry, blue);
    const linkB = new THREE.Mesh(geometry, chrome);
    linkA.rotation.set(0.67, -0.35, -0.42);
    linkB.rotation.set(0.1, 1.1, 0.4);
    linkA.position.set(-0.55, -0.35, 0.35);
    linkB.position.set(0.68, 0.35, -0.25);
    group.add(linkB, linkA);
    group.rotation.set(-0.1, -0.22, -0.14);
    scene.add(group);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !quiet;
    controls.dampingFactor = 0.07;
    controls.enabled = !quiet;
    controls.target.set(0, 0, 0);
    controls.update();
    let frame = 0;
    let visible = true;
    let start = performance.now();
    let lastFrame = 0;
    let spread = splitRef.current ? 1 : 0;
    let running = false;
    const render = () => {
      if (quiet) spread = splitRef.current ? 1 : 0;
      else spread += ((splitRef.current ? 1 : 0) - spread) * 0.065;
      linkA.position.x = -0.55 - spread * 1.05;
      linkB.position.x = 0.68 + spread * 1.05;
      if (!quiet)
        group.position.y =
          Math.sin((performance.now() - start) * 0.0007) * 0.08;
      controls.update();
      renderer.render(scene, camera);
    };
    renderRef.current = render;
    rotateRef.current = (direction) => {
      group.rotation.y += direction * 0.35;
      render();
    };
    const tick = (now: number) => {
      if (!running) return;
      if (now - lastFrame > 1000 / 40) {
        render();
        lastFrame = now;
      }
      frame = requestAnimationFrame(tick);
    };
    const updateLoop = () => {
      const shouldRun = !quiet && visible && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        start = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!shouldRun) {
        running = false;
        cancelAnimationFrame(frame);
        render();
      }
    };
    const resize = new ResizeObserver(() => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.z = camera.aspect < 1.1 ? 14 : 11.5;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      render();
    });
    resize.observe(host);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        updateLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(host);
    document.addEventListener("visibilitychange", updateLoop);
    const lost = (event: Event) => {
      event.preventDefault();
      setFailed(true);
      running = false;
      cancelAnimationFrame(frame);
    };
    renderer.domElement.addEventListener("webglcontextlost", lost);
    updateLoop();
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateLoop);
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      renderRef.current = () => {};
      rotateRef.current = () => {};
      controls.dispose();
      geometry.dispose();
      blue.dispose();
      chrome.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [quiet]);

  return (
    <>
      <div
        className="studio-canvas"
        ref={container}
        role="img"
        aria-label="Interactive 3D blue and silver links. Use the rotate buttons or drag to explore."
        style={failed ? { display: "none" } : undefined}
      />
      {failed ? (
        <>
          <img
            className="hero-sculpture"
            src="/assets/hero-links.webp"
            alt="Blue and silver interlocked links"
          />
          <span className="scene-error">
            This browser is showing the studio artwork.
          </span>
        </>
      ) : (
        <div className="scene-rotate-controls">
          <button
            className="icon-button"
            aria-label="Rotate sculpture left"
            onClick={() => rotateRef.current(-1)}
          >
            <ArrowCounterClockwise size={18} />
          </button>
          <button
            className="icon-button"
            aria-label="Rotate sculpture right"
            onClick={() => rotateRef.current(1)}
          >
            <ArrowClockwise size={18} />
          </button>
        </div>
      )}
    </>
  );
}
