import { ref } from 'vue'

export function useFluidGainLossCalculator() {
    const bodyWeight = ref(0)
    const monitoringDuration = ref(0)
    const ivFluidIntake = ref(0)
    const oralFluidIntake = ref(0)
    const otherFluidIntake = ref(0)
    const foodWaterPercentage = ref(0)
    const volFoodEaten = ref(0)
    const urineOutput = ref(0)
    const volVomitus = ref(0)
    const volDiarrhoea = ref(0)
    const otherFluidLoss = ref(0)

    const totalIntake = ref(0)
    const totalOutput = ref(0)
    const differenceMl = ref(0)
    const differencePercent = ref(0)
    const waterFromFood = ref(0)
    const inOutRatio = ref(0)
    const commentAdvice = ref('')

    function calculate() {
        getWaterFromFood();
        getTotalIntake();
        getTotalOutput();
        getDifferenceMl();
        getDifferencePercent();
        getInOutRatio();
        generateComments();
    }

    function getWaterFromFood() {
        waterFromFood.value = Math.round(Number(foodWaterPercentage.value) / 100 * Number(volFoodEaten.value) * 100) / 100;
    }

    function getTotalIntake() {
        totalIntake.value = Math.round((Number(ivFluidIntake.value) + Number(oralFluidIntake.value) + Number(otherFluidIntake.value) + Number(waterFromFood.value)) / Number(monitoringDuration.value) * 100) / 100;
    }

    function getTotalOutput() {
        totalOutput.value = Math.round((Number(urineOutput.value) + Number(volVomitus.value) + Number(volDiarrhoea.value) + Number(otherFluidLoss.value)) / Number(monitoringDuration.value) * 100) / 100;
    }

    function getDifferenceMl() {
        differenceMl.value = Math.round((totalIntake.value - totalOutput.value) * 100) / 100;
    }

    function getDifferencePercent() {
        differencePercent.value = Math.round((differenceMl.value / Number(totalIntake.value)) * 1000) / 10;
    }

    function getInOutRatio() {
        inOutRatio.value = Math.round((totalIntake.value / totalOutput.value) * 10) / 10;
    }

    function generateComments() {
        if (differencePercent.value < -10) {
            commentAdvice.value = 'possible deficit - consider increasing intake or investigating causes of fluid loss.';
        } else if (differencePercent.value > 10) {
            commentAdvice.value = 'possible surplus - consider reducing intake or investigating causes of fluid retention.';
        } else {
            commentAdvice.value = 'fluid balance is within acceptable limits.';
        }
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
        volVomitus,
        volDiarrhoea,
        otherFluidLoss,
        waterFromFood,
        totalIntake,
        totalOutput,
        differenceMl,
        differencePercent,
        inOutRatio,
        commentAdvice,
        calculate,
        getWaterFromFood,
        getTotalIntake,
        getTotalOutput,
        getDifferenceMl,
        getDifferencePercent,
        getInOutRatio
    }
}