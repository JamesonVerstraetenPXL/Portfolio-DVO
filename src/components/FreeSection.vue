<script setup>
defineProps({
  freeSection: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <section id="free" class="section free-section" aria-labelledby="free-title">
    <div class="section-inner">
      <div class="section-heading">
        <p class="eyebrow">Vrije sectie</p>
        <h2 id="free-title">{{ freeSection.title }}</h2>
        <p>{{ freeSection.intro }}</p>
      </div>

      <div class="crochet-gallery" aria-label="Crochet projecten">
        <article v-for="item in freeSection.gallery" :key="item.title" class="crochet-photo">
          <img :src="item.image" :alt="item.alt" />
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
