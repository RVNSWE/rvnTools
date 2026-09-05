import { expect, test } from 'vitest'
import { useWeightClinicCalculator } from '../useWeightClinicCalculator'

test('check the correct BCS modifier is used', () => {
    const calculator = useWeightClinicCalculator()
    calculator.currentBodyWeight.value = 10;

    // Test case 1: BCS = 5
    calculator.bcs.value = 5;
    calculator.setBcsModifier();
    expect(calculator.bcsModifier.value).toBe(1);

    // Test case 2: BCS = 6
    calculator.bcs.value = 6;
    calculator.setBcsModifier();
    expect(calculator.bcsModifier.value).toBe(1.1);

    // Test case 3: BCS = 7
    calculator.bcs.value = 7;
    calculator.setBcsModifier();
    expect(calculator.bcsModifier.value).toBe(1.2);

    // Test case 4: BCS = 8
    calculator.bcs.value = 8;
    calculator.setBcsModifier();
    expect(calculator.bcsModifier.value).toBe(1.3);

    // Test case 5: BCS = 9
    calculator.bcs.value = 9;
    calculator.setBcsModifier();
    expect(calculator.bcsModifier.value).toBe(1.4);
})

test('check weight lost is calculated correctly', () => {
    const calculator = useWeightClinicCalculator()
    calculator.currentBodyWeight.value = 10;

    // Test case 1: lastBodyWeight = 11
    calculator.lastBodyWeight.value = 11;
    calculator.setWeightLost();
    expect(calculator.weightLost.value).toBe(1);

    // Test case 2: lastBodyWeight = 11.5
    calculator.lastBodyWeight.value = 11.5;
    calculator.setWeightLost();
    expect(calculator.weightLost.value).toBe(1.5);

    // Test case 2: lastBodyWeight = 15
    calculator.lastBodyWeight.value = 15;
    calculator.setWeightLost();
    expect(calculator.weightLost.value).toBe(5);
})

test('check percentage weight lost is calculated correctly', () => {
    const calculator = useWeightClinicCalculator()
    calculator.lastBodyWeight.value = 10;

    // Test case 1: weightLost = 1
    calculator.weightLost.value = 1;
    calculator.setPercentWeightLost();
    expect(calculator.percentWeightLost.value).toBe(10);

    // Test case 2: weightLost = 1.5
    calculator.weightLost.value = 1.5;
    calculator.setPercentWeightLost();
    expect(calculator.percentWeightLost.value).toBe(15);

    // Test case 2: weightLost = 5
    calculator.weightLost.value = 5;
    calculator.setPercentWeightLost();
    expect(calculator.percentWeightLost.value).toBe(50);
})

// 'check the weekly percentage weight loss is calculated correctly'

// 'check the next target weight is calculated correctly'

// 'check the target for the next weighing is calculated correctly'

// 'check the ideal body weight (end target) is calculated correctly'