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
    <nav aria-labelledby="primary-navigation">
        <ul>
            <a href="#/"><li><img id="nav-img" src="./assets/50.png" alt="RVNTools logo" width="50" height="35" /></li></a>
            <div class="dropdown">
                <button class="dropdownbtn">Tools
                    <i class="fa fa-caret-down"></i>
                </button>
                <div class="dropdown-items">
                    <a href="#/tube-feeding"><li>Tube Feeding</li></a>
                    <a href="#/weight-clinics"><li>Weight Clinics</li></a>
                    <a href="#/fluids"><li>Fluids</li></a>
                </div>
            </div>
            <a href="#/about"><li>About</li></a>
        </ul>
    </nav>

    <main>
        <component :is="currentView" />
    </main>

    <footer>
        <p>&copy; RVNTools 2026</p>
    </footer>
</template>