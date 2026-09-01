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

    if (!valid.validateNumber(data.bodyWeight.value, 0.01, 99.99)) {
        message.bodyWeight.value = errorMessage.bodyWeight.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.monitoringDuration.value, 0.01, 10000)) {
        message.monitoringDuration.value = errorMessage.monitoringDuration.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.ivFluidIntake.value, 0, 10000)) {
        message.ivFluidIntake.value = errorMessage.ivFluidIntake.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.oralFluidIntake.value, 0, 10000)) {
        message.oralFluidIntake.value = errorMessage.oralFluidIntake.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.otherFluidIntake.value, 0, 10000)) {
        message.otherFluidIntake.value = errorMessage.otherFluidIntake.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.foodWaterPercentage.value, 0, 99.99)) {
        message.foodWaterPercentage.value = errorMessage.foodWaterPercentage.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.volFoodEaten.value, 0, 10000)) {
        message.volFoodEaten.value = errorMessage.volFoodEaten.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.urineOutput.value, 0, 10000)) {
        message.urineOutput.value = errorMessage.urineOutput.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.volVomitus.value, 0, 10000)) {
        message.volVomitus.value = errorMessage.volVomitus.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.volDiarrhoea.value, 0, 10000)) {
        message.volDiarrhoea.value = errorMessage.volDiarrhoea.value;
        error.value = true;
    }

    if (!valid.validateNumber(data.otherFluidLoss.value, 0, 10000)) {
        message.otherFluidLoss.value = errorMessage.otherFluidLoss.value;
        error.value = true;
    }
    addressErrorsMessage.value = 'Please address the red error text above before proceeding';

    if (error.value == false) {
        addressErrorsMessage.value = blankMessage;
        data.calculate(); // perform the calculations for the current day
        calculated.value = true;
    }
    else {
        warnError();
    }

    calculating.value = false;
}

function reset() {
    data.bodyWeight.value = 0;
    data.monitoringDuration.value = 0;
    data.ivFluidIntake.value = 0;
    data.oralFluidIntake.value = 0;
    data.otherFluidIntake.value = 0;
    data.foodWaterPercentage.value = 0;
    data.volFoodEaten.value = 0;
    data.urineOutput.value = 0;
    data.volVomitus.value = 0;
    data.volDiarrhoea.value = 0;
    data.otherFluidLoss.value = 0;
    calculated.value = false;
}
</script>

<template>
    <title>Fluid Ins and Outs Calculator</title>

    <div v-if="!calculated">
        <h1>Generate Tube Feeding Plan</h1>

        <form>
            <h2>General Information</h2>
            <div class="tool-container">

                <div class="flex-item">
                    <label for="bodyWeight">Patient body weight (kg):</label>
                    <input type="decimal" id="bodyWeight" v-model.decimal="data.bodyWeight.value" />
                    <p class="error">{{ message.bodyWeight.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="monitoringDuration">Monitoring duration (hours):</label>
                    <input type="decimal" id="monitoringDuration" v-model.decimal="data.monitoringDuration.value" />
                    <p class="error">{{ message.monitoringDuration.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="foodWaterPercentage">Diet water content (%):</label>
                    <input type="decimal" id="foodWaterPercentage" v-model.decimal="data.foodWaterPercentage.value" />
                    <p class="error">{{ message.foodWaterPercentage.value }}</p>
                </div>
            </div>

            <h2>Intake</h2>
            <p>
                Please enter the total volume of fluids administered over the monitoring
                period. This includes IV fluids, oral fluids, and any other sources of
                fluid intake (eg. flushes, CRIs etc.). Please also enter the total volume
                of food eaten over the monitoring period.
            </p>
            <div class="tool-container">
                <div class="flex-item">
                    <label for="ivFluidIntake">Water intake from IVFT (ml):</label>
                    <input type="decimal" id="ivFluidIntake" v-model.decimal="data.ivFluidIntake.value" />
                    <p class="error">{{ message.ivFluidIntake.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="oralFluidIntake">Oral fluid intake (ml):</label>
                    <input type="decimal" id="oralFluidIntake" v-model.decimal="data.oralFluidIntake.value" />
                    <p class="error">{{ message.oralFluidIntake.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="volFoodEaten">Volume of food eaten (g):</label>
                    <input type="decimal" id="volFoodEaten" v-model.decimal="data.volFoodEaten.value" />
                    <p class="error">{{ message.volFoodEaten.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="otherFluidIntake">Fluid intake from other sources (eg. flush, CRIs etc.):</label>
                    <input type="decimal" id="otherFluidIntake" v-model.decimal="data.otherFluidIntake.value" />
                    <p class="error">{{ message.otherFluidIntake.value }}</p>
                </div>
            </div>

            <h2>Output</h2>
            <p>
                Please enter the total volume of fluids lost over the monitoring period.
                This includes urine output, vomitus, diarrhoea, and any other sources of
                fluid loss (eg. bleeding, hypersalivation etc.).
            </p>
            <div class="tool-container">
                <div class="flex-item">
                    <label for="urineOutput">Urine output (ml):</label>
                    <input type="decimal" id="urineOutput" v-model.decimal="data.urineOutput.value" />
                    <p class="error">{{ message.urineOutput.value }}</p>
                </div>
                <div class="flex-item">
                    <label for="volVomitus">Vomit (ml):</label>
                    <input type="decimal" id="volVomitus" v-model.decimal="data.volVomitus.value" />
                    <p class="error">{{ message.volVomitus.value }}</p>
                </div>
                <div class="flex-item">
                    <label for="volDiarrhoea">Diarrhoea (ml):</label>
                    <input type="decimal" id="volDiarrhoea" v-model.decimal="data.volDiarrhoea.value" />
                    <p class="error">{{ message.volDiarrhoea.value }}</p>
                </div>
                <div class="flex-item">
                    <label for="otherFluidLoss">Other losses (ml) (eg. bleeding, hypersalivation etc.):</label>
                    <input type="decimal" id="otherFluidLoss" v-model.decimal="data.otherFluidLoss.value" />
                    <p class="error">{{ message.otherFluidLoss.value }}</p>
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
        <h1>Fluid Balance Analysis</h1>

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