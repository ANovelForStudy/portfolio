<script setup lang="ts">
// biome-ignore lint/correctness/noUnusedImports: Used by the Vue template below.
import {
  credentials,
  expertise,
  flagshipCases,
  navigation,
  spokenLanguages,
  stack,
  technologies,
} from "~/data/expertise";
import { resume } from "~/data/resume";
import { english } from "~/data/translations";

const colorMode = useColorMode();
const { copy, copied } = useClipboard();
const mobileMenuOpen = ref(false);
const heroScene = ref<HTMLElement | null>(null);
const locale = ref<"ru" | "en">("ru");
const t = (text?: string) => {
  if (!text) return "";
  return locale.value === "en" ? english[text] ?? text : text;
};

useSeoMeta({
  title: () => t("Роман Лихачев — Lead Python Backend Engineer"),
  description: () => `Lead Python Backend Engineer. ${t("Архитектура данных, high-load backend, ClickHouse и platform engineering.")}`,
  ogTitle: () => t("Роман Лихачев — Lead Python Backend Engineer"),
  ogDescription: () => t("Архитектура данных, high-load backend, ClickHouse и platform engineering."),
  ogType: "profile",
});
useHead({ htmlAttrs: { lang: computed(() => locale.value) } });

const toggleTheme = () => {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
};
const toggleLanguage = () => {
  locale.value = locale.value === "ru" ? "en" : "ru";
  mobileMenuOpen.value = false;
};

const copyEmail = async () => {
  await copy(resume.email);
};

const updateTechnologyGlow = (event: PointerEvent) => {
  const card = event.currentTarget as HTMLElement;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--tilt-x", `${((event.clientY - box.top) / box.height - 0.5) * -6}deg`);
  card.style.setProperty("--tilt-y", `${((event.clientX - box.left) / box.width - 0.5) * 9}deg`);
};
const updateCardTilt = (event: PointerEvent) => {
  const card = event.currentTarget as HTMLElement;
  const box = card.getBoundingClientRect();
  card.style.setProperty(
    "--card-tilt-x",
    `${((event.clientY - box.top) / box.height - 0.5) * -2.5}deg`,
  );
  card.style.setProperty(
    "--card-tilt-y",
    `${((event.clientX - box.left) / box.width - 0.5) * 3.5}deg`,
  );
};
const resetCardTilt = (event: PointerEvent) => {
  const card = event.currentTarget as HTMLElement;
  card.style.removeProperty("--tilt-x");
  card.style.removeProperty("--tilt-y");
  card.style.removeProperty("--card-tilt-x");
  card.style.removeProperty("--card-tilt-y");
};
const closeMenu = () => {
  mobileMenuOpen.value = false;
};

onMounted(async () => {
  const container = heroScene.value;
  if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const THREE = await import("three");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 16);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#4263eb";
  const orbitGroup = new THREE.Group();
  scene.add(orbitGroup);

  const dotTexture = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const context = canvas.getContext("2d");
    if (!context) return null;
    const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.2, "rgba(255,255,255,0.98)");
    gradient.addColorStop(0.48, "rgba(120,150,255,0.52)");
    gradient.addColorStop(1, "rgba(66,99,235,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(canvas);
  })();

  const orbitSpecs = [
    { a: 3.75, b: 1.28, tilt: new THREE.Euler(0.72, 0.22, -0.34), speed: 0.32, phase: 0.12, size: 0.19 },
    { a: 2.75, b: 1.82, tilt: new THREE.Euler(-0.48, -0.58, 0.52), speed: -0.44, phase: 2.3, size: 0.15 },
    { a: 3.2, b: 0.88, tilt: new THREE.Euler(1.04, -0.15, 0.31), speed: 0.22, phase: 4.25, size: 0.12 },
  ];

  const orbiters = orbitSpecs.map((spec, index) => {
    const points = Array.from({ length: 129 }, (_, step) => {
      const angle = (step / 128) * Math.PI * 2;
      return new THREE.Vector3(spec.a * Math.cos(angle), spec.b * Math.sin(angle), 0).applyEuler(spec.tilt);
    });
    const orbit = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: index === 0 ? 0.36 : 0.25 }),
    );
    orbitGroup.add(orbit);

    const planet = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(spec.size, 16, 16),
      new THREE.MeshBasicMaterial({ color: accent }),
    );
    planet.add(body);
    if (dotTexture) {
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture, color: accent, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.scale.set(spec.size * 6.5, spec.size * 6.5, 1);
      planet.add(glow);
    }
    orbitGroup.add(planet);
    return { ...spec, planet };
  });

  const pulse = new THREE.Mesh(
    new THREE.RingGeometry(0.62, 0.635, 64),
    new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.35, side: THREE.DoubleSide }),
  );
  scene.add(pulse);

  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  const interactionTarget = container.closest<HTMLElement>(".hero");
  let pointerX = 0;
  let pointerY = 0;
  const trackPointer = (event: PointerEvent) => {
    const bounds = interactionTarget?.getBoundingClientRect();
    if (!bounds) return;
    pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
  };
  const resetPointer = () => {
    pointerX = 0;
    pointerY = 0;
  };
  interactionTarget?.addEventListener("pointermove", trackPointer, { passive: true });
  interactionTarget?.addEventListener("pointerleave", resetPointer);

  const clock = new THREE.Clock();
  let frame = 0;
  const render = () => {
    const elapsed = clock.getElapsedTime();
    orbiters.forEach((orbiter) => {
      const angle = elapsed * orbiter.speed + orbiter.phase;
      orbiter.planet.position.set(orbiter.a * Math.cos(angle), orbiter.b * Math.sin(angle), 0).applyEuler(orbiter.tilt);
    });
    const targetRotationY = pointerX * 0.34 + Math.sin(elapsed * 0.18) * 0.08;
    const targetRotationX = -pointerY * 0.22 + Math.cos(elapsed * 0.15) * 0.035;
    orbitGroup.rotation.y += (targetRotationY - orbitGroup.rotation.y) * 0.055;
    orbitGroup.rotation.x += (targetRotationX - orbitGroup.rotation.x) * 0.055;
    const scale = 1 + Math.sin(elapsed * 1.25) * 0.1;
    pulse.scale.setScalar(scale);
    pulse.material.opacity = 0.18 + Math.sin(elapsed * 1.25) * 0.08;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  };
  render();

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    interactionTarget?.removeEventListener("pointermove", trackPointer);
    interactionTarget?.removeEventListener("pointerleave", resetPointer);
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Sprite) {
        object.geometry?.dispose();
        const material = object.material;
        if (Array.isArray(material)) material.forEach((item) => item.dispose());
        else material?.dispose();
      }
    });
    dotTexture?.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  });
});
</script>

<template>
  <UApp>
    <div class="site-shell">
      <div class="ambient ambient-one" />
      <div class="ambient ambient-two" />

      <header class="site-header">
        <a class="brand" href="#top" :aria-label="t('На главную')" @click="closeMenu">
          <span class="brand-mark">RL</span>
          <span>{{ t('Роман Лихачев') }}</span>
        </a>

        <nav class="desktop-nav" :aria-label="t('Основная навигация')">
          <a v-for="[id, label] in navigation" :key="id" :href="`#${id}`">{{ t(label) }}</a>
        </nav>

        <div class="header-actions">
          <button class="language-placeholder" :class="{ 'is-english': locale === 'en' }" type="button" :title="locale === 'ru' ? 'Switch to English' : 'Switch to Russian'" :aria-label="locale === 'ru' ? 'Switch to English' : 'Switch to Russian'" @click="toggleLanguage">{{ locale === 'ru' ? 'EN' : 'RU' }}</button>
          <button class="icon-button" type="button" :aria-label="t('Сменить тему')" @click="toggleTheme">
            <ClientOnly>
              <Icon :name="colorMode.value === 'dark' ? 'lucide:sun' : 'lucide:moon'" />
              <template #fallback><Icon name="lucide:sun" /></template>
            </ClientOnly>
          </button>
          <a class="header-contact" :href="`mailto:${resume.email}`">{{ t('Связаться') }}</a>
          <button
            class="icon-button menu-button"
            type="button"
            :aria-expanded="mobileMenuOpen"
            :aria-label="mobileMenuOpen ? t('Закрыть меню') : t('Открыть меню')"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <Icon :name="mobileMenuOpen ? 'lucide:x' : 'lucide:menu'" />
          </button>
        </div>
      </header>

      <nav v-if="mobileMenuOpen" class="mobile-nav" :aria-label="t('Основная навигация')">
        <a v-for="[id, label] in navigation" :key="id" :href="`#${id}`" @click="closeMenu">{{ t(label) }}</a>
      </nav>

      <main id="top">
        <section class="hero section-frame hero-solo">
          <div class="hero-copy">
            <p class="eyebrow"><span class="status-dot" /> {{ t('РАБОТАЮ В НИИ «СПЕЦВУЗАВТОМАТИКА»') }}</p>
            <h1>{{ t('Строю системы,') }}<br /><span>{{ t('которые выдерживают рост.') }}</span></h1>
            <p class="hero-role">{{ resume.role }}</p>
            <p class="hero-summary">{{ t(resume.summary) }}</p>

            <div class="hero-actions">
              <a class="button button-primary" :href="`mailto:${resume.email}`">
                {{ t('Написать мне') }} <Icon name="lucide:arrow-up-right" />
              </a>
              <a class="button button-quiet" href="#expertise">{{ t('Мой инженерный подход ↓') }}</a>
            </div>

            <div class="location-line">
              <Icon name="lucide:map-pin" /> {{ t(resume.location) }}
            </div>
          </div>
          <div class="hero-core" aria-hidden="true">
            <div ref="heroScene" class="hero-scene" />
            <div class="hero-orbit-system">
              <div class="core-card">
                <span class="core-top">SYSTEMS</span>
                <strong>RL</strong>
                <span class="core-bottom">DESIGN / SCALE</span>
              </div>
            </div>
          </div>
        </section>

        <section id="cases" class="section-frame flagship-section">
          <div class="section-heading"><p class="eyebrow">{{ t('01 / Флагманские кейсы') }}</p><h2>{{ t('Работа, которую') }}<br />{{ t('можно измерить.') }}</h2><p class="section-intro">{{ t('Без названий продуктов и закрытых деталей. Только масштаб задач, инженерный путь и результат.') }}</p></div>
          <div class="flagship-list">
            <article v-for="caseItem in flagshipCases" :key="caseItem.number" class="flagship-case interactive-card" @pointermove="updateCardTilt" @pointerleave="resetCardTilt">
              <div class="case-index"><span>{{ caseItem.number }}</span><small>{{ caseItem.label }}</small></div>
              <div class="case-body"><h3>{{ t(caseItem.title) }}</h3><p>{{ t(caseItem.context) }}</p><p class="case-approach"><strong>{{ t('Подход.') }}</strong> {{ t(caseItem.approach) }}</p><div class="case-outcomes"><div v-for="outcome in caseItem.outcomes" :key="outcome.label"><strong>{{ t(outcome.value) }}</strong><span>{{ t(outcome.label) }}</span></div></div><div class="tag-list"><span v-for="tool in caseItem.tools" :key="tool">{{ t(tool) }}</span></div></div>
            </article>
          </div>
        </section>

        <section id="expertise" class="section-frame content-section expertise-section">
          <div class="section-heading">
            <p class="eyebrow">{{ t('02 / Экспертиза') }}</p>
            <h2>{{ t('Решения с измеримым') }}<br />{{ t('инженерным эффектом.') }}</h2>
            <p class="section-intro">{{ t('От архитектуры данных до эксплуатации. Отвечаю за технический выбор и довожу решения до работающих систем.') }}</p>
          </div>
          <div class="focus-grid">
            <article v-for="item in expertise" :key="item.title" class="focus-card interactive-card" @pointermove="updateCardTilt" @pointerleave="resetCardTilt">
              <span class="card-code">{{ item.code }}</span>
              <h3>{{ t(item.title) }}</h3>
              <p>{{ t(item.text) }}</p>
              <p class="case-result">{{ t(item.result) }}</p>
              <div class="tag-list"><span v-for="tag in item.tags" :key="tag">{{ t(tag) }}</span></div>
            </article>
          </div>
        </section>

        <section id="technologies" class="section-frame technology-section">
          <div class="section-heading"><p class="eyebrow">{{ t('03 / Технологии') }}</p><h2>{{ t('Основа инженерных систем.') }}</h2><p class="section-intro">{{ t('Платформы, с которыми работаю: данные, сообщения, контейнеры и наблюдаемость.') }}</p></div>
          <div class="technology-grid">
            <a v-for="tech in technologies" :key="tech.name" class="technology-card" :href="tech.url" target="_blank" rel="noopener noreferrer" :aria-label="`${tech.name} — ${t('официальный сайт (новая вкладка)')}`" @pointermove="updateTechnologyGlow" @pointerleave="resetCardTilt">
              <span class="card-code">{{ tech.group }}</span>
              <div class="technology-logos"><Icon :name="`simple-icons:${tech.icon}`" class="technology-logo" /></div>
              <h3>{{ tech.name }}</h3><p>{{ t(tech.note) }}</p><span class="tech-link" aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section id="experience" class="section-frame content-section experience-section">
          <div class="section-heading">
            <p class="eyebrow">{{ t('04 / Опыт') }}</p>
            <h2>{{ t('Там, где сложность') }}<br />{{ t('становится системой.') }}</h2>
          </div>

          <div class="timeline">
            <article v-for="(job, index) in resume.experience" :key="job.company" class="job-card">
              <div class="timeline-marker">0{{ index + 1 }}</div>
              <div class="job-meta">
                <p>{{ t(job.period) }}</p>
                <span>{{ t(job.duration) }}</span>
              </div>
              <div class="job-content">
                <div class="job-title-row">
                  <div>
                    <h3>{{ t(job.role) }}</h3>
                    <p class="company">{{ t(job.company) }}<span v-if="job.location"> · {{ t(job.location) }}</span></p>
                  </div>
                </div>
                <p class="job-description">{{ t(job.description) }}</p>
                <ul>
                  <li v-for="achievement in job.achievements" :key="achievement">{{ t(achievement) }}</li>
                </ul>
                <div class="tag-list">
                  <span v-for="tag in job.tags" :key="tag">{{ t(tag) }}</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="team" class="section-frame content-section team-section">
          <div class="section-heading"><p class="eyebrow">{{ t('05 / Управление командой') }}</p><h2>{{ t('Сильные системы.') }}<br />{{ t('Самостоятельные инженеры.') }}</h2></div>
          <div class="team-panel">
            <span class="card-code">TECHNICAL LEADERSHIP</span>
            <h3>{{ t('Два инженера — до самостоятельного Middle') }}</h3>
            <p>{{ t('Менторство с фокусом на самостоятельное решение задач и развитие инженерного мышления.') }}</p>
            <div class="team-row"><strong>{{ t('Технические интервью') }}</strong><p>{{ t('Провожу технические секции собеседований и участвую в оценке кандидатов.') }}</p></div>
            <div class="team-row"><strong>{{ t('Качество решений') }}</strong><p>{{ t('Архитектурные решения, code review, подготовка релизов и техническое развитие нескольких проектов.') }}</p></div>
            <div class="team-row"><strong>{{ t('Инженерная платформа') }}</strong><p>{{ t('Разрабатываю внутренние инструменты, шаблоны сервисов и инфраструктурные заготовки; стандартизирую процессы, чтобы команды быстрее и предсказуемее поставляли изменения.') }}</p></div>
          </div>
        </section>

        <section id="stack" class="section-frame content-section skills-section">
          <div class="section-heading">
            <p class="eyebrow">{{ t('06 / Стек и компетенции') }}</p>
            <h2>{{ t('Глубина в backend.') }}<br />{{ t('Широта в системах.') }}</h2>
            <p class="section-intro">{{ t('Технологии, инженерные практики и прикладные задачи. Изучаемые направления выделены отдельно.') }}</p>
          </div>
          <div class="skills-grid">
            <article v-for="skill in stack" :key="skill.title" class="skill-group">
              <h3>{{ t(skill.title) }}</h3>
              <div class="tag-list">
                <span v-for="item in skill.items" :key="item">{{ t(item) }}</span>
              </div>
            </article>
          </div>
        </section>

        <section id="education" class="section-frame content-section education-section">
          <div class="section-heading">
            <p class="eyebrow">{{ t('07 / Образование и развитие') }}</p>
            <h2>{{ t('Непрерывно') }}<br />{{ t('расширяю оптику.') }}</h2>
          </div>
          <div class="education-list">
            <article v-for="item in resume.education" :key="item.year" class="education-card">
              <time>{{ item.year }}</time>
              <div>
                <h3>{{ t(item.degree) }}</h3>
                <p>{{ t(item.school) }}</p>
                <span>{{ t(item.detail) }}</span>
              </div>
            </article>
            <article class="education-card"><time>2024</time><div><h3>{{ t('Профессиональная переподготовка') }}</h3><p>{{ t('Донской государственный технический университет') }}</p><span>{{ t('Системное администрирование операционных систем с ядром Linux') }}</span></div></article>
            <div class="credentials-grid"><article v-for="credential in credentials" :key="credential.title" class="credential-placeholder interactive-card" @pointermove="updateCardTilt" @pointerleave="resetCardTilt"><span class="card-code">{{ t(credential.kind) }} · {{ t(credential.year) }}</span><h3>{{ t(credential.title) }}</h3><p>{{ t(credential.description) }}</p><span class="pending-label">{{ t(credential.issuer) }}</span></article></div>
          </div>
        </section>

        <section id="languages" class="section-frame content-section">
          <div class="section-heading"><p class="eyebrow">{{ t('08 / Языки') }}</p><h2>{{ t('За пределами') }}<br />{{ t('языков программирования.') }}</h2></div>
          <div class="spoken-grid"><article v-for="language in spokenLanguages" :key="language.name" class="spoken-card"><Icon :name="language.icon" /><div><span class="language-level">{{ t(language.level) }}</span><h3>{{ t(language.name) }}</h3><p>{{ t(language.detail) }}</p></div></article></div>
        </section>

        <section id="contact" class="contact-section section-frame">
          <p class="eyebrow">{{ t('09 / Контакты') }}</p>
          <h2>{{ t('Обмен идеями.') }}<br /><span>{{ t('Инженерный диалог.') }}</span></h2>
          <div class="contact-actions">
            <a class="button button-primary" :href="`mailto:${resume.email}`">{{ resume.email }} <Icon name="lucide:arrow-up-right" /></a>
            <button class="button button-quiet" type="button" @click="copyEmail">
              <Icon :name="copied ? 'lucide:check' : 'lucide:copy'" />
              {{ copied ? t('Скопировано') : t('Скопировать email') }}
            </button>
          </div>
        </section>
      </main>

      <footer class="site-footer section-frame">
        <p>© {{ new Date().getFullYear() }} {{ t('Роман Лихачев') }}</p>
        <div>
          <a :href="resume.telegram" target="_blank" rel="noreferrer">Telegram</a>
          <a :href="resume.github" target="_blank" rel="noreferrer">GitHub</a>
          <a :href="resume.leetcode" target="_blank" rel="noreferrer">LeetCode</a>
          <a :href="resume.codewars" target="_blank" rel="noreferrer">Codewars</a>
        </div>
      </footer>
    </div>
  </UApp>
</template>
