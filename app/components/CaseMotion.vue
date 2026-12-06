<script setup lang="ts">
defineProps<{ kind: "geo" | "architecture" | "contracts" }>();

const artwork = ref<SVGSVGElement | null>(null);
const inView = ref(false);
const visibility = useDocumentVisibility();
useIntersectionObserver(artwork, ([entry]) => {
  inView.value = entry?.isIntersecting ?? false;
});

const radius = 23;
const cells = Array.from({ length: 23 }, (_, index) => {
  const column = index % 8;
  const row = Math.floor(index / 8);
  const x = 98 + column * radius * 1.5;
  const y = 29 + (row + (column % 2) * 0.5) * Math.sqrt(3) * radius;
  const points = Array.from({ length: 6 }, (_, side) => {
    const angle = side * Math.PI / 3;
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  }).join(" ");
  const north = Math.hypot(column - 2, row - 0.5);
  const south = Math.hypot(column - 5.7, row - 1.8);
  return {
    points,
    north: north < 2.4,
    south: south < 2.5,
    style: {
      "--sweep": `${column * 155 + row * 85}ms`,
      "--north": `${north * 210}ms`,
      "--south": `${south * 240}ms`,
    },
  };
});

const layers = ["Infrastructure", "Domain", "Application", "API"].map((name, index) => ({
  name,
  y: 114 - index * 31,
  offset: -index * 18,
  delay: index * 85,
}));

const contractRoutes = [
  "M129 79H189",
  "M290 79H312Q321 79 321 70V47Q321 39 329 39H352",
  "M290 79H312Q321 79 321 88V111Q321 119 329 119H352",
];
const contractNodes = [
  { label: "Backend", x: 45, y: 60, width: 84 },
  { label: "Contract", x: 189, y: 60, width: 101 },
  { label: "Service A", x: 352, y: 20, width: 80 },
  { label: "Service B", x: 352, y: 100, width: 80 },
];
</script>

<template>
  <svg
    ref="artwork"
    class="case-motion"
    :class="{ 'case-motion-active': inView && visibility === 'visible' }"
    viewBox="24 0 430 158"
    aria-hidden="true"
    focusable="false"
  >
    <g v-if="kind === 'geo'">
      <g v-for="cell in cells" :key="cell.points" :style="cell.style">
        <polygon class="hex" :points="cell.points" />
        <polygon class="hex-wave hex-sweep" :points="cell.points" />
        <polygon v-if="cell.north" class="hex-wave hex-north" :points="cell.points" />
        <polygon v-if="cell.south" class="hex-wave hex-south" :points="cell.points" />
      </g>
    </g>
    <g v-else-if="kind === 'architecture'">
      <g v-for="layer in layers" :key="layer.name" :transform="'translate(0 ' + layer.y + ')'">
        <g class="architecture-plane" :style="{ '--offset': layer.offset + 'px', '--delay': layer.delay + 'ms' }">
          <path class="plane-side" d="M83 0 232 0 254 0V6L194 25 83 6Z" />
          <path class="plane-face" d="M83 0 143 -19 254 0 194 19Z" />
          <path class="plane-leader" d="M246 4H287" />
          <text x="296" y="5" class="plane-label">{{ layer.name }}</text>
        </g>
      </g>
    </g>
    <g v-else>
      <g v-for="(route, index) in contractRoutes" :key="route">
        <path class="contract-route" :d="route" />
        <path class="contract-packet" pathLength="100" :d="route" :style="{ '--delay': index === 0 ? '0ms' : index === 1 ? '1250ms' : '1500ms' }" />
      </g>
      <g v-for="(node, index) in contractNodes" :key="node.label" :class="{ 'contract-hub': index === 1 }">
        <rect class="contract-node" :x="node.x" :y="node.y" :width="node.width" height="38" rx="7" />
        <text class="contract-label" :x="node.x + node.width / 2" :y="node.y + 20">{{ node.label }}</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.case-motion {
  display: block;
  width: 100%;
  height: auto;
  max-height: 158px;
  margin: 0 0 18px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--case-motion-background, color-mix(in srgb, var(--surface) 52%, transparent));
}
.hex {
  fill: color-mix(in srgb, var(--accent) 4%, transparent);
  stroke: color-mix(in srgb, var(--accent) 34%, transparent);
}
.hex-wave {
  fill: color-mix(in srgb, var(--hex-light) 43%, transparent);
  stroke: color-mix(in srgb, var(--hex-light) 82%, transparent);
  opacity: 0;
}
.hex-sweep { --hex-light: var(--accent); }
.hex-north {
  --hex-light: #61bfff;
  opacity: .45;
}
.hex-south { --hex-light: #a289f4; }
.plane-face {
  fill: color-mix(in srgb, var(--accent) 20%, var(--surface));
  stroke: color-mix(in srgb, var(--accent) 60%, var(--line));
}
.plane-side {
  fill: var(--accent-soft);
  stroke: var(--line);
}
.plane-leader {
  fill: none;
  stroke: var(--accent);
  stroke-opacity: .4;
}
.plane-label {
  fill: var(--ink);
  font-family: var(--font-mono);
  font-size: 14px;
}
.contract-route,
.contract-packet {
  fill: none;
  stroke: var(--accent);
}
.contract-route { opacity: .36; }
.contract-packet {
  opacity: 0;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 14 110;
}
.contract-node {
  fill: color-mix(in srgb, var(--accent) 7%, var(--surface));
  stroke: color-mix(in srgb, var(--accent) 38%, var(--line));
}
.contract-hub .contract-node {
  fill: color-mix(in srgb, var(--accent) 20%, var(--surface));
  stroke: var(--accent);
}
.contract-label {
  fill: var(--ink);
  font: 13px var(--font-mono);
  text-anchor: middle;
  dominant-baseline: middle;
}
@media (prefers-reduced-motion: no-preference) {
  .case-motion-active .hex-sweep {
    animation: hex-pulse 9s ease-in-out var(--sweep) infinite both;
  }
  .case-motion-active .hex-north {
    animation: hex-pulse 9s ease-in-out calc(2.5s + var(--north)) infinite both;
  }
  .case-motion-active .hex-south {
    animation: hex-pulse 9s ease-in-out calc(5s + var(--south)) infinite both;
  }
  .case-motion-active .architecture-plane {
    animation: separate-plane 6s cubic-bezier(.2,.7,.2,1) var(--delay) infinite both;
  }
  .case-motion-active .plane-label,
  .case-motion-active .plane-leader {
    animation: appear 6s ease-in-out var(--delay) infinite both;
  }
  .case-motion-active .contract-packet {
    animation: contract-packet 4.4s linear var(--delay) infinite;
  }
}
@keyframes hex-pulse {
  0%, 25%, 100% { opacity: 0; }
  7%, 13% { opacity: .95; }
}
@keyframes separate-plane {
  0%, 7%, 94%, 100% { transform: translateY(calc(-1 * var(--offset))); }
  25%, 75% { transform: translateY(0); }
}
@keyframes appear {
  0%, 18%, 86%, 100% { opacity: 0; }
  27%, 74% { opacity: 1; }
}
@keyframes contract-packet {
  0% { opacity: 0; stroke-dashoffset: 14; }
  5%, 22% { opacity: 1; }
  29%, 100% { opacity: 0; stroke-dashoffset: -100; }
}
</style>
