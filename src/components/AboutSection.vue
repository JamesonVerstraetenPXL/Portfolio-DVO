<script setup>
defineProps({
  about: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <section id="about" class="section" aria-labelledby="about-title">
    <div class="section-inner two-column">
      <div>
        <p class="eyebrow">Achtergrond</p>
        <h2 id="about-title">{{ about.title }}</h2>
        <p>{{ about.body }}</p>
      </div>

      <div class="stack">
        <div class="info-block">
          <h3>Skills</h3>
          <ul class="tag-list">
            <li v-for="skill in about.skills" :key="skill">{{ skill }}</li>
          </ul>
        </div>
        <div class="info-block">
          <h3>Vaardigheden</h3>
          <ul class="tag-list">
            <li v-for="strength in about.strengths" :key="strength">{{ strength }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
