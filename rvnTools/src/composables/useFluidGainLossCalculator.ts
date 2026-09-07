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
        bodyWeight.value = Number(bodyWeight.value);
        monitoringDuration.value = Number(monitoringDuration.value);
        ivFluidIntake.value = Number(ivFluidIntake.value);
        oralFluidIntake.value = Number(oralFluidIntake.value);
        otherFluidIntake.value = Number(otherFluidIntake.value);
        foodWaterPercentage.value = Number(foodWaterPercentage.value);
        volFoodEaten.value = Number(volFoodEaten.value);
        urineOutput.value = Number(urineOutput.value);
        volVomitus.value = Number(volVomitus.value);
        volDiarrhoea.value = Number(volDiarrhoea.value);
        otherFluidLoss.value = Number(otherFluidLoss.value);

        getWaterFromFood();
        getTotalIntake();
        getTotalOutput();
        getDifferenceMl();
        getDifferencePercent();
        getInOutRatio();
        generateComment();
    }

    function getWaterFromFood() {
        waterFromFood.value = Math.round(foodWaterPercentage.value / 100 * volFoodEaten.value * 100) / 100;
    }

    function getTotalIntake() {
        totalIntake.value = Math.round((ivFluidIntake.value + oralFluidIntake.value + otherFluidIntake.value + waterFromFood.value) / monitoringDuration.value * 10) / 10;
    }

    function getTotalOutput() {
        totalOutput.value = Math.round((urineOutput.value + volVomitus.value + volDiarrhoea.value + otherFluidLoss.value) / monitoringDuration.value * 10) / 10;
    }

    function getDifferenceMl() {
        differenceMl.value = Math.round((totalIntake.value - totalOutput.value) * 100) / 100;
    }

    function getDifferencePercent() {
        differencePercent.value = Math.round((differenceMl.value / totalIntake.value) * 1000) / 10;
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