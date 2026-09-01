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
    volBloodLoss: ref(blankMessage),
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
    volBloodLoss: ref('Please enter a number (maximum 10000)'),
    volVomitus: ref('Please enter a number (maximum 10000)'),
    volDiarrhoea: ref('Please enter a number (maximum 10000)'),
    otherFluidLoss: ref('Please enter a number (maximum 10000)')
}

function processData() {
    calculating.value = true;
    error.value = false;
    message.bodyWeight.value = blankMessage
    message.monitoringDuration.value = blankMessage
    message.ivFluidIntake.value = blankMessage
    message.oralFluidIntake.value = blankMessage
    message.otherFluidIntake.value = blankMessage
    message.foodWaterPercentage.value = blankMessage
    message.volFoodEaten.value = blankMessage
    message.urineOutput.value = blankMessage
    message.volBloodLoss.value = blankMessage
    message.volVomitus.value = blankMessage
    message.volDiarrhoea.value = blankMessage
    message.otherFluidLoss.value = blankMessage

    if (!valid.validateNumber(data.bodyWeight.value, 0.01, 99.99)) {
        message.bodyWeight.value = errorMessage.bodyWeight.value;
        error.value = true;
    }
    if (!valid.validateNumber(data.monitoringDuration.value, 0.01, 24)) {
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
    if (!valid.validateNumber(data.foodWaterPercentage.value, 0.01, 99.99)) {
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
    if (!valid.validateNumber(data.volBloodLoss.value, 0, 10000)) {
        message.volBloodLoss.value = errorMessage.volBloodLoss.value;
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
        data.calculate();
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
    data.volBloodLoss.value = 0;
    data.volVomitus.value = 0;
    data.volDiarrhoea.value = 0;
    data.otherFluidLoss.value = 0;
    calculated.value = false;
}
</script>

<template>
    <title>Fluid Ins and Outs Calculator</title>

    <div v-if="!calculated">
        <h1>Calculate Gains and Losses</h1>

        <form>
            <h2>Monitoring Information</h2>
            <div class="tool-container">
                <div class="flex-item">
                    <label for="bodyWeight">Patient body weight (kg):</label>
                    <input type="decimal" id="bodyWeight" v-model="data.bodyWeight.value" />
                    <p class="error">{{ message.bodyWeight.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="monitoringDuration">Monitoring duration (hours):</label>
                    <input type="decimal" id="monitoringDuration" v-model="data.monitoringDuration.value" />
                    <p class="error">{{ message.monitoringDuration.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="foodWaterPercentage">Moisture content of diet being fed (%):</label>
                    <input type="decimal" id="foodWaterPercentage" v-model="data.foodWaterPercentage.value" />
                    <p class="error">{{ message.foodWaterPercentage.value }}</p>
                </div>
            </div>

            <h2>Fluid Intake</h2>
            <div class="tool-container">
                <div class="flex-item">
                    <label for="ivFluidIntake">IV fluid intake (ml):</label>
                    <input type="decimal" id="ivFluidIntake" v-model="data.ivFluidIntake.value" />
                    <p class="error">{{ message.ivFluidIntake.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="oralFluidIntake">Water intake (ml) from drinking:</label>
                    <input type="decimal" id="oralFluidIntake" v-model="data.oralFluidIntake.value" />
                    <p class="error">{{ message.oralFluidIntake.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="otherFluidIntake">Water intake (ml) from other sources (eg. flush, CRIs etc.):</label>
                    <input type="decimal" id="otherFluidIntake" v-model="data.otherFluidIntake.value" />
                    <p class="error">{{ message.otherFluidIntake.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="volFoodEaten">Volume of food eaten (g):</label>
                    <input type="decimal" id="volFoodEaten" v-model="data.volFoodEaten.value" />
                    <p class="error">{{ message.volFoodEaten.value }}</p>
                </div>
            </div>

            <h2>Fluid Output</h2>
            <div class="tool-container">

                <div class="flex-item">
                    <label for="urineOutput">Urine output (ml):</label>
                    <input type="decimal" id="urineOutput" v-model="data.urineOutput.value" />
                    <p class="error">{{ message.urineOutput.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="volVomitus">Vomitus (ml):</label>
                    <input type="decimal" id="volVomitus" v-model="data.volVomitus.value" />
                    <p class="error">{{ message.volVomitus.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="volDiarrhoea">Diarrhoea (ml):</label>
                    <input type="decimal" id="volDiarrhoea" v-model="data.volDiarrhoea.value" />
                    <p class="error">{{ message.volDiarrhoea.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="volBloodLoss">Other fluid losses (ml) (eg. bleeding, hypersalivation etc.):</label>
                    <input type="decimal" id="volBloodLoss" v-model="data.volBloodLoss.value" />
                    <p class="error">{{ message.volBloodLoss.value }}</p>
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

        <h2>Input Data</h2>
        <p>Patient body weight: <strong>{{ data.bodyWeight.value }} kg</strong></p>
        <p>Monitoring duration: <strong>{{ data.monitoringDuration.value }} hours</strong></p>
        <p>Moisture content of diet being fed: <strong>{{ data.foodWaterPercentage.value }} %</strong></p>
        <p>Total fluid intake per hour: <strong>{{ data.totalIntake.value }} ml per hour</strong></p>
        <p>Total fluid output per hour: <strong>{{ data.totalOutput.value }} ml per hour</strong></p>

        <h2>Results</h2>
        <p>Fluid intake to output ratio: <strong>{{ data.inOutRatio.value }} : 1</strong></p>
        <p>Difference (ml): <strong>{{ data.differenceMl.value }} ml</strong></p>
        <p>Difference (%): <strong>{{ data.differencePercent.value }} %</strong></p>
    </div>
</template>