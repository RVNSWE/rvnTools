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

const data = useWeightClinicCalculator();
const valid = useValidator()

const userInput = {
    currentBodyWeight: ref(''),
    lastBodyWeight: ref(''),
    bcs: ref(''),
    weeksSinceLastWeighed: ref(''),
    weeksUntilNextWeighed: ref('')
}

const message = {
    currentBodyWeight: ref(blankMessage),
    lastBodyWeight: ref(blankMessage),
    lastBodyWeightInvalid: ref(blankMessage),
    bcs: ref(blankMessage),
    weeksSinceLastWeighed: ref(blankMessage),
    weeksUntilNextWeighed: ref(blankMessage)
}

const errorMessage = {
    currentBodyWeight: ref('Please enter a number (eg. 10.5) between 0 and 100'),
    lastBodyWeight: ref('Please enter a number (eg. 11.5) between 0 and 100'),
    lastBodyWeightInvalid: ref('Last body weight must be less than current body weight'),
    bcs: ref('Please enter a number from 6 to 9'),
    weeksSinceLastWeighed: ref('Please enter a number between 0 and 52'),
    weeksUntilNextWeighed: ref('Please enter a number between 0 and 52')
}

function processData() {
    calculating.value = true;
    error.value = false;
    message.currentBodyWeight.value = blankMessage;
    message.lastBodyWeight.value = blankMessage;
    message.lastBodyWeightInvalid.value = blankMessage;
    message.bcs.value = blankMessage;
    message.weeksSinceLastWeighed.value = blankMessage;
    message.weeksUntilNextWeighed.value = blankMessage;

    if (!valid.validateNumber(userInput.currentBodyWeight.value, 0.01, 99.99)) {
        message.currentBodyWeight.value = errorMessage.currentBodyWeight.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.lastBodyWeight.value, 0.01, 99.99)) {
        message.lastBodyWeight.value = errorMessage.lastBodyWeight.value;
        error.value = true;
    } else if (userInput.lastBodyWeight.value <= userInput.currentBodyWeight.value) {
        message.lastBodyWeightInvalid.value = errorMessage.lastBodyWeightInvalid.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.bcs.value, 6, 9)) {
        message.bcs.value = errorMessage.bcs.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.weeksSinceLastWeighed.value, 0.01, 52)) {
        message.weeksSinceLastWeighed.value = errorMessage.weeksSinceLastWeighed.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.weeksUntilNextWeighed.value, 0.01, 52)) {
        message.weeksUntilNextWeighed.value = errorMessage.weeksUntilNextWeighed.value;
        error.value = true;
    }
    addressErrorsMessage.value = 'Please address the red error text above before proceeding';

    if (error.value == false) {
        addressErrorsMessage.value = blankMessage;
        data.currentBodyWeight.value = Number(userInput.currentBodyWeight.value);
        data.lastBodyWeight.value = Number(userInput.lastBodyWeight.value);
        data.bcs.value = Number(userInput.bcs.value);
        data.weeksSinceLastWeighed.value = Number(userInput.weeksSinceLastWeighed.value);
        data.weeksUntilNextWeighed.value = Number(userInput.weeksUntilNextWeighed.value);
        data.calculate(); // perform the calculations
        calculated.value = true;
    }
    else {
        warnError();
    }

    calculating.value = false;
}

function reset() {
    userInput.currentBodyWeight.value = '';
    userInput.lastBodyWeight.value = '';
    userInput.bcs.value = '';
    userInput.weeksSinceLastWeighed.value = '';
    userInput.weeksUntilNextWeighed.value = '';
    calculated.value = false;
}
</script>

<template>
    <title>Weight Clinic Calculator</title>

    <div v-if="!calculated">
        <h1>Calculate Progress and Targets</h1>
        <br />
        <p>
            Estimates an overweight patient's ideal body weight, a reasonable target for the next weight
            check, and the percentage weight loss per week since last time.
        </p>
        <p>
            <em><abbr title="Muscle Condition Score">MCS</abbr> isn't currently factored into the calculations, but
            I'm looking into changing this as I think it's an important consideration, especially for older pets.</em>
        </p>
        <form>
            <div class="tool-container">

                <div class="flex-item">
                    <label for="currentBodyWeight">Current body weight (kg):</label>
                    <input type="decimal" id="currentBodyWeight" v-model.decimal="userInput.currentBodyWeight.value" />
                    <p class="error">{{ message.currentBodyWeight.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="lastBodyWeight">Last body weight (kg):</label>
                    <input type="decimal" id="lastBodyWeight" v-model.decimal="userInput.lastBodyWeight.value" />
                    <p class="error">{{ message.lastBodyWeight.value }}</p>
                    <p class="error">{{ message.lastBodyWeightInvalid.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="bcs"><abbr title="Body Condition Score">BCS</abbr> (1 to 9):</label>
                    <input type="decimal" id="bcs" v-model.decimal="userInput.bcs.value" />
                    <p class="error">{{ message.bcs.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="weeksSinceLastWeighed">Number of weeks since last weighed:</label>
                    <input type="decimal" id="weeksSinceLastWeighed"
                        v-model.decimal="userInput.weeksSinceLastWeighed.value" />
                    <p class="error">{{ message.weeksSinceLastWeighed.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="weeksUntilNextWeighed">Number of weeks until next weighed:</label>
                    <input type="decimal" id="weeksUntilNextWeighed"
                        v-model.decimal="userInput.weeksUntilNextWeighed.value" />
                    <p class="error">{{ message.weeksUntilNextWeighed.value }}</p>
                </div>
            </div>

            <div class="shake-container" :class="{ shake: shakeText }">
                <p class="error">{{ addressErrorsMessage }}</p>
            </div>
            <br />
            <button @click="processData()">Calculate</button>
        </form>
    </div>

    <div v-else>
        <h1>Weight Management Analysis</h1>

        <p>
            Patient is <strong>{{ data.currentBodyWeight }}</strong> kg today,
            with <abbr title="Body Condition Score">BCS</abbr> <strong>{{ data.bcs }}</strong> out of 9.
            Weighed <strong>{{ data.lastBodyWeight }}</strong>
            kg <strong>{{ data.weeksSinceLastWeighed }}</strong> weeks ago.
            Next weight check due in
            <strong>{{ data.weeksUntilNextWeighed }}</strong> weeks.
        </p>
        <p>
            The below figures are estimates, and the 'ideal' body weight may not be
            realistic for extremely overweight patients.
        </p>

        <div class="text-container">
            <ul>
                <li>Ideal body weight: <strong>{{ data.endTarget }} kg</strong></li>
                <li>Target for next weight check: <strong>{{ data.nextTarget }} kg</strong></li>
                <br />
                <li>
                    Weekly % weight loss since last check:
                    <strong>{{ data.weeklyPercentWeightLost }}%</strong>
                </li>
            </ul>
        </div>

        <button @click="reset()">Reset</button>
    </div>

</template>