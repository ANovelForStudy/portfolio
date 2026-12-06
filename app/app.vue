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
          <HeroBlackHole class="hero-core" />
        </section>

        <section id="cases" class="section-frame flagship-section">
          <div class="section-heading"><p class="eyebrow">{{ t('01 / Флагманские кейсы') }}</p><h2>{{ t('Работа, которую') }}<br />{{ t('можно измерить.') }}</h2><p class="section-intro">{{ t('Без названий продуктов и закрытых деталей. Только масштаб задач, инженерный путь и результат.') }}</p></div>
          <div class="flagship-list">
            <article v-for="caseItem in flagshipCases" :key="caseItem.number" class="flagship-case interactive-card" @pointermove="updateCardTilt" @pointerleave="resetCardTilt">
              <div class="case-index"><span>{{ caseItem.number }}</span><small>{{ caseItem.label }}</small></div>
              <div class="case-body">
                <h3>{{ t(caseItem.title) }}</h3>
                <p>{{ t(caseItem.context) }}</p>
                <p class="case-approach"><strong>{{ t('Подход.') }}</strong> {{ t(caseItem.approach) }}</p>
                <div class="case-outcomes">
                  <div v-for="outcome in caseItem.outcomes" :key="outcome.label">
                    <strong>{{ t(outcome.value) }}</strong><span>{{ t(outcome.label) }}</span>
                  </div>
                </div>
                <CaseMotion v-if="caseItem.visual" :kind="caseItem.visual" />
                <div class="tag-list"><span v-for="tool in caseItem.tools" :key="tool">{{ t(tool) }}</span></div>
              </div>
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
            <article v-for="item in resume.education" :key="item.year" class="education-row">
              <time class="education-date">{{ item.year }}</time>
              <div>
                <h3>{{ t(item.degree) }}</h3>
                <p>{{ t(item.school) }}</p>
                <span>{{ t(item.detail) }}</span>
              </div>
            </article>
            <article class="education-row">
              <time class="education-date">2024</time>
              <div>
                <h3>{{ t('Профессиональная переподготовка') }}</h3>
                <p>{{ t('Донской государственный технический университет') }}</p>
                <span>{{ t('Системное администрирование операционных систем с ядром Linux') }}</span>
              </div>
            </article>
            <article v-for="credential in credentials" :key="credential.title" class="education-row">
              <span class="education-date">{{ t(credential.kind) }} · {{ t(credential.year) }}</span>
              <div>
                <h3>{{ t(credential.title) }}</h3>
                <p>{{ t(credential.description) }}</p>
                <span>{{ t(credential.issuer) }}</span>
              </div>
            </article>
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
