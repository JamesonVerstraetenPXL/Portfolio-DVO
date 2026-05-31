<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  archive: {
    type: Object,
    required: true,
  },
});

const activeSlide = ref(0);

const currentSlide = computed(() => {
  return props.archive.wpl1.carousel[activeSlide.value];
});

function previousSlide(total) {
  activeSlide.value = activeSlide.value === 0 ? total - 1 : activeSlide.value - 1;
}

function nextSlide(total) {
  activeSlide.value = activeSlide.value === total - 1 ? 0 : activeSlide.value + 1;
}
</script>

<template>
  <section id="wpl-archive" class="section archive-page" aria-labelledby="archive-title">
    <div class="section-inner archive-stack">
      <div class="archive-layout">
      <div>
        <p class="eyebrow">Documenten</p>
        <h2 id="archive-title">WPL1 & WPL2</h2>
        <p>{{ archive.description }}</p>
        <a class="button button-secondary" href="#/">Terug naar portfolio</a>
      </div>
      <div class="resource-list">
        <a
          v-for="file in archive.files"
          :key="file.label"
          class="resource-card"
          :href="file.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{{ file.type }}</span>
          <strong>{{ file.label }}</strong>
        </a>
      </div>
      </div>

      <article class="wpl-detail info-block">
        <div>
          <p class="eyebrow">WPL1</p>
          <h3>{{ archive.wpl1.title }}</h3>
          <p>{{ archive.wpl1.description }}</p>
          <p>{{ archive.wpl1.reflection }}</p>
        </div>

        <div class="carousel" aria-label="Screenshots van het WPL1 CV dashboard">
          <div class="carousel-image">
            <img
              :src="currentSlide.image"
              :alt="currentSlide.alt"
            />
          </div>
          <div class="carousel-controls">
            <button class="carousel-arrow" type="button" aria-label="Vorige screenshot" @click="previousSlide(archive.wpl1.carousel.length)">
              ←
            </button>
            <span>{{ activeSlide + 1 }} / {{ archive.wpl1.carousel.length }}</span>
            <button class="carousel-arrow" type="button" aria-label="Volgende screenshot" @click="nextSlide(archive.wpl1.carousel.length)">
              →
            </button>
          </div>
          <p class="carousel-caption">{{ currentSlide.caption }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
