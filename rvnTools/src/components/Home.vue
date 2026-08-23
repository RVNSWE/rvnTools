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
    <hgroup>
        <h1>Veterinary Patient Care Tools</h1>
        <h2 id="tools-subheading">A digital toolkit for RVNs</h2>
    </hgroup>

    <div class="centred-container">
        <a href="/#tubefeeding">
            <section>
            <p id="tools-subheading">Tube Feeding</p>
            <p>Generates a nutrition and fluid plan, complete with feeding schedule and basic information handout.</p>
            </section>
        </a>
        <a href="/#weightclinics">
            <section>
                <p id="tools-subheading">Weight Clinics</p>
                <p>Estimates the ideal body weight, the next target weight, and % weight loss per week since the last appointment.</p>
            </section>
        </a>
        <a href="/#fluids">
            <section>
                <p id="tools-subheading">Fluid Ins and Outs</p>
                <p>Gives an overview of fluid intake vs output, taking into account metabolic needs and hydration status.</p>
            </section>
        </a>
    </div>

    <footer>
        <p></p>
    </footer>
</template>