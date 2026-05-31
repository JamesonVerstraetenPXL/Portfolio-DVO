<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';
import AboutSection from './components/AboutSection.vue';
import ContactSection from './components/ContactSection.vue';
import FreeSection from './components/FreeSection.vue';
import HomeSection from './components/HomeSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import WplArchiveSection from './components/WplArchiveSection.vue';
import WplCaseSection from './components/WplCaseSection.vue';
import { portfolio } from './data/portfolio';

const isMenuOpen = ref(false);
const route = ref(window.location.hash || '#/');

const mainSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Over mij' },
  { id: 'projects', label: 'Projecten' },
  { id: 'wpl2-case', label: 'WPL2 case' },
  { id: 'contact', label: 'Contact' },
  { id: 'free', label: 'Vrije sectie' },
];

const currentYear = computed(() => new Date().getFullYear());
const isWplPage = computed(() => route.value === '#/wpl');
const homeHref = computed(() => (isWplPage.value ? '#/' : '#home'));

function closeMenu() {
  isMenuOpen.value = false;
}

function updateRoute() {
  route.value = window.location.hash || '#/';
  closeMenu();

  nextTick(() => {
    if (isWplPage.value || route.value === '#/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(route.value);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

onMounted(() => {
  window.addEventListener('hashchange', updateRoute);
});

onUnmounted(() => {
  window.removeEventListener('hashchange', updateRoute);
});
</script>

<template>
  <header class="site-header">
    <a class="brand" :href="homeHref" @click="closeMenu">
      <span class="brand-mark" aria-hidden="true">{{ portfolio.initials }}</span>
      <span>{{ portfolio.name }}</span>
    </a>

    <button
      class="nav-toggle"
      type="button"
      :aria-expanded="isMenuOpen"
      aria-controls="site-navigation"
      aria-label="Navigatie openen"
      @click="isMenuOpen = !isMenuOpen"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>

    <nav id="site-navigation" class="site-nav" :class="{ 'is-open': isMenuOpen }" aria-label="Hoofdnavigatie">
      <a v-for="section in mainSections" :key="section.id" :href="`#${section.id}`" @click="closeMenu">
        {{ section.label }}
      </a>
      <a href="#/wpl" @click="closeMenu">WPL1 & WPL2</a>
    </nav>
  </header>

  <main v-if="!isWplPage">
    <HomeSection id="home" :portfolio="portfolio" />
    <AboutSection :about="portfolio.about" />
    <ProjectsSection :projects="portfolio.projects" />
    <WplCaseSection :case-study="portfolio.wpl2Case" />
    <ContactSection :contact="portfolio.contact" />
    <FreeSection :free-section="portfolio.freeSection" />
  </main>

  <main v-else>
    <WplArchiveSection :archive="portfolio.archive" />
  </main>

  <footer class="site-footer">
    <p>&copy; {{ currentYear }} {{ portfolio.name }}. Portfolio voor WPL2.</p>
  </footer>
</template>
