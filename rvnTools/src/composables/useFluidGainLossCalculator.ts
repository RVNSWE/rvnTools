import { ref } from 'vue'

export function useFluidGainLossCalculator() {
    const bodyWeight = ref(5)
    const monitoringDuration = ref(6)
    const ivFluidIntake = ref(10)
    const oralFluidIntake = ref(0)
    const otherFluidIntake = ref(2)
    const foodWaterPercentage = ref(77)
    const volFoodEaten = ref(20)
    const urineOutput = ref(10)
    const volBloodLoss = ref(0)
    const volVomitus = ref(0)
    const volDiarrhoea = ref(2)
    const otherFluidLoss = ref(0)

    const totalIntake = ref(0)
    const totalOutput = ref(0)
    const differenceMl = ref(0)
    const differencePercent = ref(0)
    const waterFromFood = ref(0)
    const inOutRatio = ref(0)

    function calculate() {
        getWaterFromFood();
        getTotalIntake();
        getTotalOutput();
        getDifferenceMl();
        getDifferencePercent();
        getInOutRatio();
    }

    function getWaterFromFood() {
        waterFromFood.value = foodWaterPercentage.value / 100 * volFoodEaten.value;
        waterFromFood.value = Math.round(waterFromFood.value * 100) / 100;
    }

    function getTotalIntake() {
        totalIntake.value = (ivFluidIntake.value + oralFluidIntake.value + otherFluidIntake.value + waterFromFood.value) / monitoringDuration.value;
        totalIntake.value = Math.round(totalIntake.value * 100) / 100;
    }

    function getTotalOutput() {
        totalOutput.value = (urineOutput.value + volBloodLoss.value + volVomitus.value + volDiarrhoea.value + otherFluidLoss.value) / monitoringDuration.value;
        totalOutput.value = Math.round(totalOutput.value * 100) / 100;
    }

    function getDifferenceMl() {
        differenceMl.value = totalIntake.value - totalOutput.value;
    }

    function getDifferencePercent() {
        differencePercent.value = (differenceMl.value / totalIntake.value) * 100;
        differencePercent.value = Math.round(differencePercent.value * 10) / 10;
    }

    function getInOutRatio() {
        inOutRatio.value = totalIntake.value / totalOutput.value;
        inOutRatio.value = Math.round(inOutRatio.value * 10) / 10;
    }

    return {
        bodyWeight,
        monitoringDuration,
        ivFluidIntake,
        oralFluidIntake,
        otherFluidIntake,
        foodWaterPercentage,
        volFoodEaten,
        urineOutput,
        volBloodLoss,
        volVomitus,
        volDiarrhoea,
        otherFluidLoss,
        waterFromFood,
        totalIntake,
        totalOutput,
        differenceMl,
        differencePercent,
        inOutRatio,
        calculate,
        getWaterFromFood,
        getTotalIntake,
        getTotalOutput,
        getDifferenceMl,
        getDifferencePercent,
        getInOutRatio
    }
}