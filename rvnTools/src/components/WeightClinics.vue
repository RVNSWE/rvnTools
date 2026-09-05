<script setup lang="ts">
import { ref } from 'vue'
import { useValidator } from '../composables/useValidator'
import { useState } from '../composables/useState'
import { useWeightClinicCalculator } from '../composables/useWeightClinicCalculator'

const {
    calculating,
    calculated,
    error,
    addressErrorsMessage,
    shakeText,
    blankMessage,
    warnError
} = useState()

const valid = useValidator()
const data = useWeightClinicCalculator();

const message = {
    currentBodyWeight: ref(blankMessage),
    lastBodyWeight: ref(blankMessage),
    bcs: ref(blankMessage),
    weeksSinceLastWeighed: ref(blankMessage),
    weeksUntilNextWeighed: ref(blankMessage)
}

const errorMessage = {
    currentBodyWeight: ref('Please enter a number between 0 and 100'),
    lastBodyWeight: ref('Please enter a number between 0 and 100'),
    bcs: ref('Please enter a number from 1 to 9'),
    weeksSinceLastWeighed: ref('please enter a number between 0 and 52'),
    weeksUntilNextWeighed: ref('please enter a number between 0 and 52')
}

function processData() {
    calculating.value = true;
    error.value = false;
    message.currentBodyWeight.value = blankMessage;
    message.lastBodyWeight.value = blankMessage;
    message.bcs.value = blankMessage;
    message.weeksSinceLastWeighed.value = blankMessage;
    message.weeksUntilNextWeighed.value = blankMessage;

    if (!valid.validateNumber(data.currentBodyWeight.value, 0.01, 99.99)) {
        message.currentBodyWeight.value = errorMessage.currentBodyWeight.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.lastBodyWeight.value, 0.01, 99.99)) {
        message.lastBodyWeight.value = errorMessage.lastBodyWeight.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.bcs.value, 1, 9)) {
        message.bcs.value = errorMessage.bcs.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.weeksSinceLastWeighed.value, 0.01, 52)) {
        message.weeksSinceLastWeighed.value = errorMessage.weeksSinceLastWeighed.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.weeksUntilNextWeighed.value, 0.01, 52)) {
        message.weeksUntilNextWeighed.value = errorMessage.weeksUntilNextWeighed.value;
        error.value = true;
    }
    addressErrorsMessage.value = 'Please address the red error text above before proceeding';

    if (error.value == false) {
        addressErrorsMessage.value = blankMessage;
        data.calculate(); // perform the calculations
        calculated.value = true;
    }
    else {
        warnError();
    }

    calculating.value = false;
}

function reset() {
    data.currentBodyWeight.value = 0;
    data.lastBodyWeight.value = 0;
    data.bcs.value = 0;
    data.weeksSinceLastWeighed.value = 0;
    data.weeksUntilNextWeighed.value = 0;
    calculated.value = false;
}
</script>

<template>
    <title>Weight Clinic Calculator</title>

    <div v-if="!calculated">
        <h1>Calculate Progress and Targets</h1>

        <form>
            <div class="tool-container">

                <div class="flex-item">
                    <label for="currentBodyWeight">Current body weight (kg):</label>
                    <input type="decimal" id="currentBodyWeight" v-model.decimal="data.currentBodyWeight.value" />
                    <p class="error">{{ message.currentBodyWeight.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="lastBodyWeight">Last body weight (kg):</label>
                    <input type="decimal" id="lastBodyWeight" v-model.decimal="data.lastBodyWeight.value" />
                    <p class="error">{{ message.lastBodyWeight.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="bcs">Body Condition Score (1-9):</label>
                    <input type="decimal" id="bcs" v-model.decimal="data.bcs.value" />
                    <p class="error">{{ message.bcs.value }}</p>
                </div>
                
                <div class="flex-item">
                    <label for="weeksSinceLastWeighed">Number of weeks since last weighed:</label>
                    <input type="decimal" id="weeksSinceLastWeighed" v-model.decimal="data.weeksSinceLastWeighed.value" />
                    <p class="error">{{ message.weeksSinceLastWeighed.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="weeksUntilNextWeighed">Number of weeks until next weighed:</label>
                    <input type="decimal" id="weeksUntilNextWeighed" v-model.decimal="data.weeksUntilNextWeighed.value" />
                    <p class="error">{{ message.weeksUntilNextWeighed.value }}</p>
                </div>
            </div>
        </form>

        <div class="shake-container" :class="{ shake: shakeText }">
            <p class="error">{{ addressErrorsMessage }}</p>
        </div>
        <br />
        <button @click="processData()">Calculate</button>
    </div>

    <div v-else>
        <h1>Weight Management Analysis</h1>

        <p>Based on data collected over a <strong>{{ data.monitoringDuration }} hour</strong>
            period for a <strong>{{ data.bodyWeight }} kg</strong> patient fed a diet
            containing <strong>{{ data.foodWaterPercentage }}%</strong> water.
        </p>

        <div class="text-container">
            <ul>
                <li>Total intake: <strong>{{ data.totalIntake }} ml per hour</strong></li>
                <li>Total output: <strong>{{ data.totalOutput }} ml per hour</strong></li>
                <li>Difference: <strong>{{ data.differenceMl }} ml</strong> ({{ data.differencePercent }}%)</li>
                <li>Intake to output ratio: <strong>{{ data.inOutRatio }} : 1</strong></li>
            </ul>
            <p>Comment: <strong>{{ data.commentAdvice }}</strong></p>
        </div>
            
        <button @click="reset()">Reset</button>
    </div>

</template>