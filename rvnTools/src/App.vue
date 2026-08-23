<script setup lang="ts">
import { ref, computed } from 'vue'
import Home from './components/Home.vue'
import TubeFeeding from './components/TubeFeeding.vue'
import NotFound from './components/NotFound.vue'
import WeightClinics from './components/WeightClinics.vue'
import Fluids from './components/Fluids.vue'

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
        <ul>
            <li class="nav-link"><a href="#/">Home</a></li>
            <li class="nav-link"><a href="#/tube-feeding">TubeFeeding</a></li>
            <li class="nav-link"><a href="#/weight-clinics">WeightClinics</a></li>
            <li class="nav-link"><a href="#/fluids">Fluids</a></li>
        </ul>
    </nav>

    <main>
        <component :is="currentView" />
    </main>

    <footer>
        <p>&copy; RVNTools 2026</p>
    </footer>
</template>