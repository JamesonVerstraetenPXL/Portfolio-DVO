<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

defineProps({
  projects: {
    type: Array,
    required: true,
  },
});

const selectedProject = ref(null);

function openProject(project) {
  selectedProject.value = project;
  document.body.classList.add('is-modal-open');
}

function closeProject() {
  selectedProject.value = null;
  document.body.classList.remove('is-modal-open');
}

function handleKeydown(event) {
  if (event.key === 'Escape' && selectedProject.value) {
    closeProject();
  }
}

function seekToMiddle(event) {
  const video = event.target;

  if (Number.isFinite(video.duration) && video.duration > 0) {
    video.currentTime = video.duration / 2;
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  document.body.classList.remove('is-modal-open');
});
</script>

<template>
  <section id="projects" class="section section-muted" aria-labelledby="projects-title">
    <div class="section-inner">
      <div class="section-heading">
        <p class="eyebrow">Werk</p>
        <h2 id="projects-title">Projecten</h2>
      </div>

      <div class="project-grid">
        <button
          v-for="project in projects"
          :key="project.title"
          class="project-card"
          type="button"
          :aria-label="`Meer informatie over ${project.title}`"
          @click="openProject(project)"
        >
          <div class="project-image">
            <video
              v-if="project.video"
              :src="project.video"
              muted
              playsinline
              preload="metadata"
              :aria-label="`Preview van ${project.title}`"
              @loadedmetadata="seekToMiddle"
            ></video>
            <img v-else-if="project.image" :src="project.image" :alt="`Screenshot van ${project.title}`" />
            <span v-else aria-hidden="true">{{ project.type }}</span>
          </div>
          <div class="project-content">
            <p class="project-type">{{ project.type }}</p>
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <ul class="tag-list compact">
              <li v-for="technology in project.technologies.slice(0, 4)" :key="technology">{{ technology }}</li>
            </ul>
            <span class="project-more">Bekijk details</span>
          </div>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="selectedProject" class="modal-backdrop" role="presentation" @click.self="closeProject">
        <article
          class="project-modal"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`modal-title-${selectedProject.title}`"
        >
          <button class="modal-close" type="button" aria-label="Projectdetails sluiten" @click="closeProject">
            X
          </button>

          <div class="modal-image">
            <video
              v-if="selectedProject.video"
              :src="selectedProject.video"
              controls
              autoplay
              playsinline
              :aria-label="`Video van ${selectedProject.title}`"
            ></video>
            <img
              v-else-if="selectedProject.image"
              :src="selectedProject.image"
              :alt="`Grotere screenshot van ${selectedProject.title}`"
            />
            <span v-else aria-hidden="true">{{ selectedProject.type }}</span>
          </div>

          <div class="modal-content">
            <p class="project-type">{{ selectedProject.type }}</p>
            <h3 :id="`modal-title-${selectedProject.title}`">{{ selectedProject.title }}</h3>
            <p>{{ selectedProject.longDescription || selectedProject.description }}</p>

            <div class="modal-meta">
              <div v-if="selectedProject.role">
                <strong>Mijn rol</strong>
                <p>{{ selectedProject.role }}</p>
              </div>
              <div v-if="selectedProject.result">
                <strong>Resultaat</strong>
                <p>{{ selectedProject.result }}</p>
              </div>
            </div>

            <ul class="tag-list compact">
              <li v-for="technology in selectedProject.technologies" :key="technology">{{ technology }}</li>
            </ul>

            <a
              v-if="selectedProject.link"
              class="button button-secondary modal-link"
              :href="selectedProject.link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open project
            </a>
          </div>
        </article>
      </div>
    </Teleport>
  </section>
</template>
