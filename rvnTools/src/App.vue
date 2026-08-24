<script setup lang="ts">
import { ref, computed } from 'vue'
import Home from './components/Home.vue'
import TubeFeeding from './components/TubeFeeding.vue'
import NotFound from './components/NotFound.vue'
import WeightClinics from './components/WeightClinics.vue'
import Fluids from './components/Fluids.vue'
import About from './components/About.vue'

const routes = {
    '/': Home,
    '/tube-feeding': TubeFeeding,
    '/weight-clinics': WeightClinics,
    '/fluids': Fluids,
    '/about': About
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
            <li><a href="#/"><img id="nav-img" src="./assets/50.png" alt="RVNTools logo" width="50" height="35" /></a></li>
            <li><a href="#/tube-feeding">TubeFeeding</a></li>
            <li><a href="#/weight-clinics">WeightClinics</a></li>
            <li><a href="#/fluids">Fluids</a></li>
            <li><a href="#/about">About</a></li>
        </ul>
    </nav>

    <main>
        <component :is="currentView" />
    </main>

    <footer>
        <p>&copy; RVNTools 2026</p>
    </footer>
</template>