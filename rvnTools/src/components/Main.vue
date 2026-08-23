<script setup lang="ts">
import { ref, computed } from 'vue'
import Home from './Home.vue'
import TubeFeeding from './TubeFeeding.vue'
import NotFound from './NotFound.vue'
import WeightClinics from './WeightClinics.vue'
import Fluids from './Fluids.vue'

const routes = {
    '/': Home,
    '/tube-feeding': TubeFeeding,
    '/weight-clinics': WeightClinics,
    '/fluids': Fluids
}

const currentPath = ref(window.location.hash)

window.addEventListener('hashchange', () => {
    currentPath.value = window.location.hash
})

// this does work, TypeScript just doesn't like it
const currentView = computed(() => {
    return routes[currentPath.value.slice(1) || '/'] || NotFound
})
</script>

<template>
    <nav>
        <a href="#/">Home</a> |
        <a href="#/tube-feeding">TubeFeeding</a> |
        <a href="#/weight-clinics">WeightClinics</a> |
        <a href="#/fluids">Fluids</a> |
        <a href="#/non-existent-path">Broken Link</a>
    </nav>
    <component :is="currentView" />
</template>