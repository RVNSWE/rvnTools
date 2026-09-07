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
    const comment = ref('')

    function calculate() {
        getWaterFromFood();
        getTotalIntake();
        getTotalOutput();
        getDifferenceMl();
        getDifferencePercent();
        getInOutRatio();

        totalIntake.value = Math.round(totalIntake.value * 10) / 10;
        totalOutput.value = Math.round(totalOutput.value * 10) / 10;
        differenceMl.value = Math.round((differenceMl.value) * 100) / 100;

        if (differencePercent.value > 10 && differencePercent.value < 10.1) {
            differencePercent.value = Math.round((differencePercent.value) * 100) / 100;
        } else {
            differencePercent.value = Math.round((differencePercent.value) * 10) / 10;
        }

        generateComment();
    }

    function getWaterFromFood() {
        waterFromFood.value = foodWaterPercentage.value / 100 * volFoodEaten.value;
    }

    function getTotalIntake() {
        totalIntake.value = (ivFluidIntake.value + oralFluidIntake.value + otherFluidIntake.value + waterFromFood.value) / monitoringDuration.value;
    }

    function getTotalOutput() {
        totalOutput.value = (urineOutput.value + volVomitus.value + volDiarrhoea.value + otherFluidLoss.value) / monitoringDuration.value;
    }

    function getDifferenceMl() {
        differenceMl.value = totalIntake.value - totalOutput.value;
    }

    function getDifferencePercent() {
        differencePercent.value = differenceMl.value / totalIntake.value * 100;
    }

    function getInOutRatio() {
        inOutRatio.value = Math.round((totalIntake.value / totalOutput.value) * 10) / 10;
    }

    function generateComment() {
        if (differencePercent.value < -10) {
            comment.value = 'Possible deficit - consider increasing intake or investigating causes of fluid loss.';
        } else if (differencePercent.value > 10) {
            comment.value = 'Possible surplus - consider reducing intake or investigating causes of fluid retention.';
        } else {
            comment.value = 'Fluid balance is within acceptable limits.';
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
        comment,
        calculate,
        getWaterFromFood,
        getTotalIntake,
        getTotalOutput,
        getDifferenceMl,
        getDifferencePercent,
        getInOutRatio
    }
}