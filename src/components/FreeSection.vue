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
        <p class="eyebrow">Extra</p>
        <h2 id="free-title">{{ freeSection.title }}</h2>
        <p>{{ freeSection.intro }}</p>
      </div>

      <div class="free-grid">
        <article v-for="item in freeSection.items" :key="item.title" class="info-block">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
