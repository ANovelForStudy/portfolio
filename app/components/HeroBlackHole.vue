<script setup lang="ts">
import disk from "~/assets/black-hole.webp";
import diskMap from "~/assets/black-hole-disk-map.png";
import { createBlackHoleRenderer } from "~/utils/blackHoleRenderer";

const scene = ref<HTMLElement | null>(null);
const image = ref<HTMLImageElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);
const inView = ref(false);
const hasFrame = ref(false);
const colorMode = useColorMode();
const visibility = useDocumentVisibility();
const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
const canAnimate = computed(() => inView.value && visibility.value === "visible" && !reducedMotion.value);

useIntersectionObserver(scene, ([entry]) => {
  inView.value = entry?.isIntersecting ?? false;
});

onMounted(() => {
  const surface = canvas.value;
  const texture = image.value;
  if (!surface || !texture) return;
  const intersections = new Image();

  let renderer: ReturnType<typeof createBlackHoleRenderer>;
  let cycle = 0;
  let lastDraw = 0;
  let elapsed = 0;

  const draw = (now: number) => {
    if (now - lastDraw >= 1000 / 32 && renderer) {
      elapsed += lastDraw ? (now - lastDraw) / 1000 : 0;
      lastDraw = now;
      hasFrame.value = renderer.draw(elapsed, colorMode.value === "light");
    }
    cycle = requestAnimationFrame(draw);
  };
  const stop = () => {
    cancelAnimationFrame(cycle);
    cycle = lastDraw = 0;
  };
  const sync = () => {
    if (!canAnimate.value) {
      stop();
      if (reducedMotion.value) hasFrame.value = false;
      return;
    }
    if (!intersections.src) intersections.src = diskMap;
    if (cycle || !texture.naturalWidth || !intersections.naturalWidth) return;
    renderer ??= createBlackHoleRenderer(surface, texture, intersections);
    if (renderer) cycle = requestAnimationFrame(draw);
  };
  const contextLost = (event: Event) => {
    event.preventDefault();
    stop();
    hasFrame.value = false;
    renderer = undefined;
  };

  intersections.addEventListener("load", sync);
  texture.addEventListener("load", sync);
  surface.addEventListener("webglcontextlost", contextLost);
  surface.addEventListener("webglcontextrestored", sync);
  const unwatch = watch(canAnimate, sync, { immediate: true });
  onBeforeUnmount(() => {
    unwatch();
    stop();
    renderer?.dispose();
    intersections.removeEventListener("load", sync);
    texture.removeEventListener("load", sync);
    surface.removeEventListener("webglcontextlost", contextLost);
    surface.removeEventListener("webglcontextrestored", sync);
  });
});
</script>

<template>
  <div ref="scene" class="black-hole" aria-hidden="true">
    <div class="black-hole-view">
      <img
        ref="image" class="disk" :class="{ 'disk-fallback-hidden': hasFrame }"
        :src="disk" alt="" width="1440" height="864" decoding="async"
      />
      <canvas ref="canvas" class="disk" :class="{ 'disk-live': hasFrame }" />
    </div>
  </div>
</template>

<style scoped>
.black-hole {
  isolation: isolate;
  pointer-events: none;
}
.black-hole-view {
  position: absolute;
  left: calc(-1 * var(--disk-left-bleed, 0px));
  right: calc(-1 * var(--disk-right-bleed, 0px));
  top: 46%;
  aspect-ratio: 5 / 3;
  transform: translateY(-50%);
}
.disk {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: var(--black-hole-filter, none);
}
.disk-fallback-hidden,
canvas.disk {
  visibility: hidden;
}
canvas.disk-live {
  visibility: visible;
}
</style>
