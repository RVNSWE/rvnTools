<script setup lang="ts">
import { ref } from 'vue'
import { useFluidGainLossCalculator } from '../composables/useFluidGainLossCalculator'
import { useValidator } from '../composables/useValidator'
import { useState } from '../composables/useState'

const {
    calculating,
    calculated,
    error,
    addressErrorsMessage,
    shakeText,
    blankMessage,
    warnError
} = useState()

const data = useFluidGainLossCalculator()
const valid = useValidator()

const userInput = {
    bodyWeight: ref(''),
    monitoringDuration: ref(''),
    ivFluidIntake: ref(''),
    oralFluidIntake: ref(''),
    otherFluidIntake: ref(''),
    foodWaterPercentage: ref(''),
    volFoodEaten: ref(''),
    urineOutput: ref(''),
    volVomitus: ref(''),
    volDiarrhoea: ref(''),
    otherFluidLoss: ref('')
}

const message = {
    bodyWeight: ref(blankMessage),
    monitoringDuration: ref(blankMessage),
    ivFluidIntake: ref(blankMessage),
    oralFluidIntake: ref(blankMessage),
    otherFluidIntake: ref(blankMessage),
    foodWaterPercentage: ref(blankMessage),
    volFoodEaten: ref(blankMessage),
    urineOutput: ref(blankMessage),
    volVomitus: ref(blankMessage),
    volDiarrhoea: ref(blankMessage),
    otherFluidLoss: ref(blankMessage)
}

const errorMessage = {
    bodyWeight: ref('Please enter a number between 0 and 100'),
    monitoringDuration: ref('Please enter a number (maximum 24)'),
    ivFluidIntake: ref('Please enter a number (maximum 10000)'),
    oralFluidIntake: ref('Please enter a number (maximum 10000)'),
    otherFluidIntake: ref('Please enter a number (maximum 10000)'),
    foodWaterPercentage: ref('Please enter a number between 0 and 100'),
    volFoodEaten: ref('Please enter a number (maximum 10000)'),
    urineOutput: ref('Please enter a number (maximum 10000)'),
    volVomitus: ref('Please enter a number (maximum 10000)'),
    volDiarrhoea: ref('Please enter a number (maximum 10000)'),
    otherFluidLoss: ref('Please enter a number (maximum 10000)')
}

function processData() {
    calculating.value = true;
    error.value = false;
    message.bodyWeight.value = blankMessage;
    message.monitoringDuration.value = blankMessage;
    message.ivFluidIntake.value = blankMessage;
    message.oralFluidIntake.value = blankMessage;
    message.otherFluidIntake.value = blankMessage;
    message.foodWaterPercentage.value = blankMessage;
    message.volFoodEaten.value = blankMessage;
    message.urineOutput.value = blankMessage;
    message.volVomitus.value = blankMessage;
    message.volDiarrhoea.value = blankMessage;
    message.otherFluidLoss.value = blankMessage;

    if (!valid.validateNumber(userInput.bodyWeight.value, 0.01, 99.99)) {
        message.bodyWeight.value = errorMessage.bodyWeight.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.monitoringDuration.value, 0.01, 10000)) {
        message.monitoringDuration.value = errorMessage.monitoringDuration.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.foodWaterPercentage.value, 0, 99.99)) {
        message.foodWaterPercentage.value = errorMessage.foodWaterPercentage.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.ivFluidIntake.value, 0, 10000)) {
        message.ivFluidIntake.value = errorMessage.ivFluidIntake.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.oralFluidIntake.value, 0, 10000)) {
        message.oralFluidIntake.value = errorMessage.oralFluidIntake.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.otherFluidIntake.value, 0, 10000)) {
        message.otherFluidIntake.value = errorMessage.otherFluidIntake.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.foodWaterPercentage.value, 0, 99.99)) {
        message.foodWaterPercentage.value = errorMessage.foodWaterPercentage.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.volFoodEaten.value, 0, 10000)) {
        message.volFoodEaten.value = errorMessage.volFoodEaten.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.urineOutput.value, 0, 10000)) {
        message.urineOutput.value = errorMessage.urineOutput.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.volVomitus.value, 0, 10000)) {
        message.volVomitus.value = errorMessage.volVomitus.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.volDiarrhoea.value, 0, 10000)) {
        message.volDiarrhoea.value = errorMessage.volDiarrhoea.value;
        error.value = true;
    }

    if (!valid.validateNumber(userInput.otherFluidLoss.value, 0, 10000)) {
        message.otherFluidLoss.value = errorMessage.otherFluidLoss.value;
        error.value = true;
    }
    addressErrorsMessage.value = 'Please address the red error text above before proceeding';

    if (error.value == false) {
        addressErrorsMessage.value = blankMessage;
        data.bodyWeight.value = Number(userInput.bodyWeight.value);
        data.monitoringDuration.value = Number(userInput.monitoringDuration.value);
        data.ivFluidIntake.value = Number(userInput.ivFluidIntake.value);
        data.oralFluidIntake.value = Number(userInput.oralFluidIntake.value);
        data.otherFluidIntake.value = Number(userInput.otherFluidIntake.value);
        data.foodWaterPercentage.value = Number(userInput.foodWaterPercentage.value);
        data.volFoodEaten.value = Number(userInput.volFoodEaten.value);
        data.urineOutput.value = Number(userInput.urineOutput.value);
        data.volVomitus.value = Number(userInput.volVomitus.value);
        data.volDiarrhoea.value = Number(userInput.volDiarrhoea.value);
        data.otherFluidLoss.value = Number(userInput.otherFluidLoss.value);
        data.calculate(); // perform the calculations
        calculated.value = true;
    }
    else {
        warnError();
    }

    calculating.value = false;
}

function reset() {
    userInput.bodyWeight.value = '';
    userInput.monitoringDuration.value = '';
    userInput.ivFluidIntake.value = '';
    userInput.oralFluidIntake.value = '';
    userInput.otherFluidIntake.value = '';
    userInput.foodWaterPercentage.value = '';
    userInput.volFoodEaten.value = '';
    userInput.urineOutput.value = '';
    userInput.volVomitus.value = '';
    userInput.volDiarrhoea.value = '';
    userInput.otherFluidLoss.value = '';
    calculated.value = false;
}
</script>

<template>
    <title>Fluid Ins and Outs Calculator</title>

    <div v-if="!calculated">
        <h1>Estimate Fluid Balance</h1>
        <form>
            <fieldset class="tool-container">
                <legend>General Information</legend>

                <div class="flex-item">
                    <label for="bodyWeight">Patient body weight (kg):</label>
                    <input type="decimal" id="bodyWeight" v-model.decimal="userInput.bodyWeight.value" />
                    <p class="error">{{ message.bodyWeight.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="monitoringDuration">Monitoring duration (hours):</label>
                    <input type="decimal" id="monitoringDuration"
                        v-model.decimal="userInput.monitoringDuration.value" />
                    <p class="error">{{ message.monitoringDuration.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="foodWaterPercentage">Diet water content (%):</label>
                    <input type="decimal" id="foodWaterPercentage"
                        v-model.decimal="userInput.foodWaterPercentage.value" />
                    <p class="error">{{ message.foodWaterPercentage.value }}</p>
                </div>
            </fieldset>

            <fieldset class="tool-container">
                <legend>Fluid Intake</legend>
                <p>
                    Please enter the total volume of fluids administered over the monitoring
                    period. This includes IV fluids, oral fluids, and any other sources of
                    fluid intake (eg. flushes, CRIs etc.). Please also enter the total volume
                    of food eaten over the monitoring period.
                </p>

                <div class="flex-item">
                    <label for="ivFluidIntake">Total intake from IVFT (ml):</label>
                    <input type="decimal" id="ivFluidIntake" v-model.decimal="userInput.ivFluidIntake.value" />
                    <p class="error">{{ message.ivFluidIntake.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="oralFluidIntake">Oral water (ml):</label>
                    <input type="decimal" id="oralFluidIntake" v-model.decimal="userInput.oralFluidIntake.value" />
                    <p class="error">{{ message.oralFluidIntake.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="volFoodEaten">Volume of food eaten (g):</label>
                    <input type="decimal" id="volFoodEaten" v-model.decimal="userInput.volFoodEaten.value" />
                    <p class="error">{{ message.volFoodEaten.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="otherFluidIntake">Fluid intake from other sources (eg. flush, CRIs etc.):</label>
                    <input type="decimal" id="otherFluidIntake" v-model.decimal="userInput.otherFluidIntake.value" />
                    <p class="error">{{ message.otherFluidIntake.value }}</p>
                </div>
            </fieldset>

            <fieldset class="tool-container">
                <legend>Fluid Output</legend>
                <p>
                    Please enter the total volume of fluids lost over the monitoring period.
                    This includes urine output, vomitus, diarrhoea, and any other sources of
                    fluid loss (eg. bleeding, hypersalivation etc.).
                </p>

                <div class="flex-item">
                    <label for="urineOutput">Urine (ml):</label>
                    <input type="decimal" id="urineOutput" v-model.decimal="userInput.urineOutput.value" />
                    <p class="error">{{ message.urineOutput.value }}</p>
                </div>
                <div class="flex-item">
                    <label for="volVomitus">Vomit (ml):</label>
                    <input type="decimal" id="volVomitus" v-model.decimal="userInput.volVomitus.value" />
                    <p class="error">{{ message.volVomitus.value }}</p>
                </div>
                <div class="flex-item">
                    <label for="volDiarrhoea">Diarrhoea (ml):</label>
                    <input type="decimal" id="volDiarrhoea" v-model.decimal="userInput.volDiarrhoea.value" />
                    <p class="error">{{ message.volDiarrhoea.value }}</p>
                </div>
                <div class="flex-item">
                    <label for="otherFluidLoss">Other losses (ml) (eg. bleeding, hypersalivation etc.):</label>
                    <input type="decimal" id="otherFluidLoss" v-model.decimal="userInput.otherFluidLoss.value" />
                    <p class="error">{{ message.otherFluidLoss.value }}</p>
                </div>
            </fieldset>

            <div class="shake-container" :class="{ shake: shakeText }">
                <p class="error">{{ addressErrorsMessage }}</p>
            </div>
            <br />
            <button @click="processData()">Calculate</button>
        </form>
    </div>

    <div v-else>
        <h1>Fluid Balance Analysis</h1>

        <p>Based on data collected over a <strong>{{ data.monitoringDuration }} hour</strong>
            period for a <strong>{{ data.bodyWeight }} kg</strong> patient fed a diet
            containing <strong>{{ data.foodWaterPercentage }}%</strong> water, with an overall
            fluid intake of <strong>{{ data.totalIntake }}</strong> ml per hour and an output of
            <strong>{{ data.totalOutput }}</strong> ml per hour.
        </p>

        <div class="text-container">
            <ul>
                <li>Intake to output ratio: <strong>{{ data.inOutRatio }} : 1</strong></li>
                <li>Difference: <strong>{{ data.differencePercent }}%</strong> ({{ data.differenceMl }} ml)</li>
            </ul>
            <p>Comment: <strong>{{ data.comment }}</strong></p>
        </div>

        <button @click="reset()">Reset</button>
    </div>
</template>