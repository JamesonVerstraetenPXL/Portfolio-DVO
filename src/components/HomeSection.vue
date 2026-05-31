<script setup>
defineProps({
  portfolio: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <section id="home" class="section hero-section" aria-labelledby="home-title">
    <div class="section-inner hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">{{ portfolio.role }}</p>
        <h1 id="home-title">{{ portfolio.name }}</h1>
        <p class="lead">{{ portfolio.intro }}</p>
        <div class="hero-actions" aria-label="Belangrijke links">
          <a class="button button-primary" href="#projects">Bekijk projecten</a>
          <a class="button button-secondary" href="#contact">Contacteer mij</a>
        </div>
        <ul class="highlight-list" aria-label="Portfolio highlights">
          <li v-for="highlight in portfolio.highlights" :key="highlight">{{ highlight }}</li>
        </ul>
      </div>

    </div>
  </section>
</template>
