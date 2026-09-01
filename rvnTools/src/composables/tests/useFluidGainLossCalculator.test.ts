import { expect, test } from 'vitest'
import { useFluidGainLossCalculator } from '../useFluidGainLossCalculator'

test('calculates water from food correctly', () => {
    const calculator = useFluidGainLossCalculator()

    // Test case 1: foodWaterPercentage = 77, volFoodEaten = 0
    calculator.foodWaterPercentage.value = 77
    calculator.volFoodEaten.value = 0
    calculator.getWaterFromFood()
    expect(calculator.waterFromFood.value).toBe(0)


    // Test case 2: foodWaterPercentage = 77, volFoodEaten = 10
    calculator.foodWaterPercentage.value = 77
    calculator.volFoodEaten.value = 10
    calculator.getWaterFromFood()
    expect(calculator.waterFromFood.value).toBeCloseTo(7.7, 2)


    // Test case 3: foodWaterPercentage = 88, volFoodEaten = 33
    calculator.foodWaterPercentage.value = 88
    calculator.volFoodEaten.value = 33
    calculator.getWaterFromFood()
    expect(calculator.waterFromFood.value).toBeCloseTo(29.04, 2)

    // Test case 4: foodWaterPercentage = 77, volFoodEaten = 200
    calculator.foodWaterPercentage.value = 77
    calculator.volFoodEaten.value = 200
    calculator.getWaterFromFood()
    expect(calculator.waterFromFood.value).toBeCloseTo(154, 2)
})

test('calculates total intake correctly', () => {
    const calculator = useFluidGainLossCalculator()

    // Test case 1:
    // bodyWeight = 5
    // ivFluidIntake = 60
    // oralFluidIntake = 0
    // otherFluidIntake = 0
    // waterFromFood = 0
    // monitoringDuration = 6
    calculator.bodyWeight.value = 5
    calculator.monitoringDuration.value = 6
    calculator.ivFluidIntake.value = 60
    calculator.oralFluidIntake.value = 0
    calculator.otherFluidIntake.value = 0
    calculator.waterFromFood.value = 0
    calculator.getTotalIntake()
    expect(calculator.totalIntake.value).toBeCloseTo(10, 2)

    // Test case 2:
    // bodyWeight = 5
    // ivFluidIntake = 60
    // oralFluidIntake = 1
    // otherFluidIntake = 1
    // waterFromFood = 7.7
    // monitoringDuration = 6
    calculator.bodyWeight.value = 5
    calculator.monitoringDuration.value = 6
    calculator.ivFluidIntake.value = 60
    calculator.oralFluidIntake.value = 1
    calculator.otherFluidIntake.value = 1
    calculator.waterFromFood.value = 7.7
    calculator.getTotalIntake()
    expect(calculator.totalIntake.value).toBeCloseTo(11.62, 2)

    // Test case 3:
    // bodyWeight = 10
    // monitoringDuration = 10
    // ivFluidIntake = 250
    // oralFluidIntake = 0
    // otherFluidIntake = 0
    // waterFromFood = 154
    calculator.bodyWeight.value = 10
    calculator.monitoringDuration.value = 10
    calculator.ivFluidIntake.value = 250
    calculator.oralFluidIntake.value = 0
    calculator.otherFluidIntake.value = 0
    calculator.waterFromFood.value = 154
    calculator.getTotalIntake()
    expect(calculator.totalIntake.value).toBeCloseTo(40.4, 2)
})

test('calculates total output correctly', () => {
    const calculator = useFluidGainLossCalculator()

    // Test case 1:
    // bodyWeight = 5
    // urineOutput = 0
    // volVomitus = 0
    // volDiarrhoea = 0
    // otherFluidLoss = 0
    // monitoringDuration = 6
    calculator.bodyWeight.value = 5
    calculator.urineOutput.value = 0
    calculator.volVomitus.value = 0
    calculator.volDiarrhoea.value = 0
    calculator.otherFluidLoss.value = 0
    calculator.monitoringDuration.value = 6
    calculator.getTotalOutput()
    expect(calculator.totalOutput.value).toBe(0)

    // Test case 2:
    // bodyWeight = 5
    // urineOutput = 2
    // volVomitus = 1
    // volDiarrhoea = 1
    // otherFluidLoss = 1
    // monitoringDuration = 6
    calculator.bodyWeight.value = 5
    calculator.urineOutput.value = 2
    calculator.volVomitus.value = 1
    calculator.volDiarrhoea.value = 1
    calculator.otherFluidLoss.value = 1
    calculator.monitoringDuration.value = 6
    calculator.getTotalOutput()
    expect(calculator.totalOutput.value).toBeCloseTo(0.83, 2)

    // Test case 3:
    // bodyWeight = 10
    // monitoringDuration = 10
    // urineOutput = 250
    // volVomitus = 0
    // volDiarrhoea = 0
    // otherFluidLoss = 0
    calculator.bodyWeight.value = 10
    calculator.monitoringDuration.value = 10
    calculator.urineOutput.value = 250
    calculator.volVomitus.value = 0
    calculator.volDiarrhoea.value = 0
    calculator.otherFluidLoss.value = 0
    calculator.getTotalOutput()
    expect(calculator.totalOutput.value).toBeCloseTo(25, 2)
})

test('calculates difference in ml and percent correctly', () => {
    const calculator = useFluidGainLossCalculator()

    // Test case 1:
    // totalIntake = 0.83
    // totalOutput = 1
    // monitoringDuration = 6
    calculator.totalIntake.value = 0.83
    calculator.totalOutput.value = 1
    calculator.getDifferenceMl()
    calculator.getDifferencePercent()
    expect(calculator.differenceMl.value).toBeCloseTo(-0.17, 2)
    expect(calculator.differencePercent.value).toBeCloseTo(-20.5, 2)

    // Test case 2:
    // totalIntake = 1
    // totalOutput = 0.83
    // monitoringDuration = 6
    calculator.totalIntake.value = 1
    calculator.totalOutput.value = 0.83
    calculator.getDifferenceMl()
    calculator.getDifferencePercent()
    expect(calculator.differenceMl.value).toBeCloseTo(0.17, 2)
    expect(calculator.differencePercent.value).toBeCloseTo(17, 2)
})

test('calculates in/out ratio correctly', () => {
    const calculator = useFluidGainLossCalculator()

    // Test case 1: totalIntake = 1, totalOutput = 0.5
    calculator.totalIntake.value = 1
    calculator.totalOutput.value = 0.5
    calculator.getInOutRatio()
    expect(calculator.inOutRatio.value).toBeCloseTo(2, 2)

    // Test case 2: totalIntake = 0.5, totalOutput = 1
    calculator.totalIntake.value = 0.5
    calculator.totalOutput.value = 1
    calculator.getInOutRatio()
    expect(calculator.inOutRatio.value).toBeCloseTo(0.5, 2)
})

test('calculate function works correctly', () => {
    const calculator = useFluidGainLossCalculator()

    // Test case 1:
    // bodyWeight = 10
    // monitoringDuration = 10
    // foodWaterPercentage = 77
    // vollFoodEaten = 200
    // ivFluidIntake = 250
    // urineOutput = 250
    calculator.bodyWeight.value = 10
    calculator.monitoringDuration.value = 10
    calculator.foodWaterPercentage.value = 77
    calculator.volFoodEaten.value = 200
    calculator.ivFluidIntake.value = 250
    calculator.oralFluidIntake.value = 0
    calculator.otherFluidIntake.value = 0
    calculator.urineOutput.value = 250
    calculator.volVomitus.value = 0
    calculator.volDiarrhoea.value = 0
    calculator.otherFluidLoss.value = 0
    calculator.calculate()
    expect(calculator.totalIntake.value).toBeCloseTo(40.4, 2)
    expect(calculator.totalOutput.value).toBeCloseTo(25, 2)
    expect(calculator.differenceMl.value).toBeCloseTo(15.4, 2)
    expect(calculator.differencePercent.value).toBeCloseTo(38.1, 2)
    expect(calculator.inOutRatio.value).toBeCloseTo(1.6, 2)
})