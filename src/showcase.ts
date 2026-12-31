import * as THREE from "three";
import { hologram, rounded, text, type Keep, type Shade } from "@/hologram";

const CENTER = 155;
const LOGO = 96;
const SWING = THREE.MathUtils.degToRad(32);
const SPARKS = 10;

export const showcase = (slug: string, title: string, lines: string[], tint: string, light: string) => (shade: Shade, keep: Keep) => {
  const { group, content, translucent, mesh, sparks, tick } = hologram(keep, shade, new THREE.Color(tint), new THREE.Color(light));

  const map = keep(new THREE.TextureLoader().load(`/projects/${slug}/logo.svg`));
  map.colorSpace = THREE.SRGBColorSpace;
  const logo = new THREE.Group();
  logo.position.set(0, CENTER, 20);
  content.add(logo);
  mesh(new THREE.PlaneGeometry(LOGO, LOGO), keep(new THREE.MeshBasicMaterial({ map, transparent: true })), logo);
  mesh(new THREE.ShapeGeometry(rounded(LOGO + 14, LOGO + 14, 28)), translucent(0.25), logo, 0, 0, -6);

  const rings = [0, 1].map((i) => {
    const ring = mesh(new THREE.TorusGeometry(92 + i * 16, 0.9, 6, 128), translucent(0.8 - i * 0.3), content, 0, CENTER, 0);
    ring.rotation.x = Math.PI / 2 + (i ? 0.35 : -0.25);
    return ring;
  });
  const orbiting = sparks(SPARKS, light);
  orbiting.forEach((spark) => spark.scale.setScalar(12));

  const name = text([{ text: title, font: '600 64px "IBM Plex Sans", sans-serif', color: light }], 640, 110, keep);
  name.scale.set(150, 25.8, 1);
  name.position.set(0, 252, 10);
  content.add(name);
  const captions = lines.map((line, i) => {
    const caption = text([{ text: line, font: '500 34px "IBM Plex Mono", monospace', color: light }], 640, 90, keep, [tint, "rgba(8, 12, 22, 0.88)"]);
    caption.scale.set(118, 16.6, 1);
    caption.position.set(i % 2 ? 160 : -160, 205 - Math.floor(i / 2) * 60, 10);
    content.add(caption);
    return caption;
  });

  return {
    group,
    update: (seconds: number) => {
      tick(seconds);
      logo.rotation.y = Math.sin(seconds * 0.7) * SWING;
      rings.forEach((ring, i) => (ring.rotation.y = Math.sin(seconds * 0.5 + i * 2) * 0.3));
      captions.forEach((caption, i) => (caption.position.x = (i % 2 ? 1 : -1) * (160 + Math.sin(seconds * 0.9 + i) * 5)));
      orbiting.forEach((spark, i) => {
        const angle = seconds * 0.6 + (i / SPARKS) * Math.PI * 2;
        spark.position.set(Math.cos(angle) * 104, CENTER + Math.sin(angle * 2) * 16, Math.sin(angle) * 104);
      });
    },
  };
};
