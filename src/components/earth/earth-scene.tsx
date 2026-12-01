"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function EarthScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;

    if (!canvas || !container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 4.65);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 1.15));

    const sunlight = new THREE.DirectionalLight(0xffffff, 2.5);
    sunlight.position.set(-3, 2, 4);
    scene.add(sunlight);

    const blueLight = new THREE.PointLight(0x258cff, 2.2, 8);
    blueLight.position.set(3, -1, -2);
    scene.add(blueLight);

    const textureLoader = new THREE.TextureLoader();

    const earthTexture = textureLoader.load("/images/3d/earth.jpg");
    earthTexture.colorSpace = THREE.SRGBColorSpace;

    const normalTexture = textureLoader.load("/images/3d/earth-normal.jpg");

    const cloudTexture = textureLoader.load("/images/3d/earth-clouds.png");
    cloudTexture.colorSpace = THREE.SRGBColorSpace;

    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1, 96, 96),
      new THREE.MeshPhongMaterial({
        map: earthTexture,
        normalMap: normalTexture,
        normalScale: new THREE.Vector2(0.65, 0.65),
        shininess: 12,
        specular: new THREE.Color(0x294d75),
      })
    );

    scene.add(earth);

    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(1.009, 96, 96),
      new THREE.MeshPhongMaterial({
        map: cloudTexture,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
        shininess: 4,
      })
    );

    scene.add(clouds);

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.055, 96, 96),
      new THREE.MeshBasicMaterial({
        color: 0x278bff,
        side: THREE.BackSide,
        transparent: true,
        opacity: 0.19,
      })
    );

    scene.add(atmosphere);

    const createOrbit = (
      color: number,
      tiltX: number,
      tiltZ: number,
      direction: number
    ) => {
      const group = new THREE.Group();

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.48, 0.012, 12, 180),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.88,
        })
      );

      group.add(ring);

      const highlight = new THREE.Mesh(
        new THREE.TorusGeometry(1.48, 0.003, 8, 180),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.55,
        })
      );

      highlight.position.z = 0.012;
      group.add(highlight);

      group.rotation.set(tiltX, 0, tiltZ);
      scene.add(group);

      return { group, direction };
    };

    const orbitOne = createOrbit(0xffc84a, 1.08, -0.28, 1);
    const orbitTwo = createOrbit(0x8bd5ff, 0.48, 0.52, -1);

    // Chaque anneau choisit indépendamment une nouvelle orientation.
    const directions = Array.from(
      { length: 8 },
      (_, index) => (index * Math.PI) / 4
    );

    const createOrbitMotion = (group: THREE.Group) => ({
      group,
      targetX: group.rotation.x,
      targetZ: group.rotation.z,
      nextChange: 0.5 + Math.random() * 3,
    });

    const orbitMotionOne = createOrbitMotion(orbitOne.group);
    const orbitMotionTwo = createOrbitMotion(orbitTwo.group);

    const updateOrbitMotion = (
      motion: ReturnType<typeof createOrbitMotion>,
      elapsed: number,
      delta: number
    ) => {
      if (elapsed >= motion.nextChange) {
        const angle = directions[
          Math.floor(Math.random() * directions.length)
        ];

        const inclination = 0.75 + Math.random() * 0.35;

        motion.targetX = Math.cos(angle) * inclination;
        motion.targetZ = Math.sin(angle) * inclination;

        motion.nextChange = elapsed + 2.5 + Math.random() * 3.5;
      }

      motion.group.rotation.x = THREE.MathUtils.damp(
        motion.group.rotation.x,
        motion.targetX,
        1.15,
        delta
      );

      motion.group.rotation.z = THREE.MathUtils.damp(
        motion.group.rotation.z,
        motion.targetZ,
        1.15,
        delta
      );
    };

    const resize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const clock = new THREE.Clock();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrame = 0;
    let elapsed = 0;

    const animate = () => {
      animationFrame = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);

      if (!reduceMotion) {
        elapsed += delta;

        earth.rotation.y -= delta * 0.13;
        clouds.rotation.y -= delta * 0.16;

        // Rotation simultanée en sens opposés.
        orbitOne.group.rotation.y += delta * 0.34;
        orbitTwo.group.rotation.y -= delta * 0.29;

        // Changements d'orientation aléatoires et indépendants.
        updateOrbitMotion(orbitMotionOne, elapsed, delta);
        updateOrbitMotion(orbitMotionTwo, elapsed, delta);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => {
            const meshMaterial = material as THREE.MeshPhongMaterial;
            meshMaterial.map?.dispose();
            meshMaterial.normalMap?.dispose();
            material.dispose();
          });
        }
      });

      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="tk-earth-canvas"
      aria-label="Terre en trois dimensions avec deux orbites en rotation"
    />
  );
}
