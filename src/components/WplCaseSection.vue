<script setup>
defineProps({
  caseStudy: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <section id="wpl2-case" class="section" aria-labelledby="wpl2-title">
    <div class="section-inner">
      <div class="section-heading">
        <p class="eyebrow">Case study</p>
        <h2 id="wpl2-title">WPL2 case</h2>
      </div>

      <div class="case-grid">
        <article class="info-block">
          <h3>Beschrijving van de case</h3>
          <p>{{ caseStudy.description }}</p>
        </article>
        <article class="info-block">
          <h3>Mijn aandeel</h3>
          <p>{{ caseStudy.contribution }}</p>
        </article>
        <article class="info-block wide">
          <h3>Wat ik geleerd heb</h3>
          <p>{{ caseStudy.learned }}</p>
        </article>
      </div>

      <div class="resource-row" aria-label="WPL2 deliverables">
        <a
          v-for="item in caseStudy.deliverables"
          :key="item.label"
          class="resource-link"
          :href="item.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ item.label }}
        </a>
      </div>
    </div>
  </section>
</template>
