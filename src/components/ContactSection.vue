<script setup>
defineProps({
  contact: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <section id="contact" class="section" aria-labelledby="contact-title">
    <div class="section-inner contact-grid">
      <div>
        <p class="eyebrow">Contact</p>
        <h2 id="contact-title">Neem contact op</h2>
        <p>Hier vind je mijn contactgegevens voor stage, samenwerking of feedback.</p>
      </div>

      <address class="contact-list">
        <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
        <a v-if="contact.linkedIn" :href="contact.linkedIn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a v-if="contact.github" :href="contact.github" target="_blank" rel="noopener noreferrer">GitHub</a>
        <span>{{ contact.location }}</span>
      </address>
    </div>
  </section>
</template>
