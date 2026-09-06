import { expect, test } from 'vitest'
import { useWeightClinicCalculator } from '../useWeightClinicCalculator'

test('check the correct BCS modifier is used', () => {
    const calculator = useWeightClinicCalculator();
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
    const calculator = useWeightClinicCalculator();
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

test('check overall percentage weight lost is calculated correctly', () => {
    const calculator = useWeightClinicCalculator();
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

test('check the weekly percentage weight loss is calculated correctly', () => {
    const calculator = useWeightClinicCalculator();

    // Test case 1: percentWeightLost = 0, weeksSinceLastWeighed = 2
    calculator.percentWeightLost.value = 0;
    calculator.weeksSinceLastWeighed.value = 2;
    calculator.setWeeklyPercentWeightLost();
    expect(calculator.weeklyPercentWeightLost.value).toBe(0);

    // Test case 2: percentWeightLost = 1, weeksSinceLastWeighed = 2
    calculator.percentWeightLost.value = 1;
    calculator.setWeeklyPercentWeightLost();
    expect(calculator.weeklyPercentWeightLost.value).toBe(0.5);

    // Test case 3: percentWeightLost = 2, weeksSinceLastWeighed = 2
    calculator.percentWeightLost.value = 2;
    calculator.setWeeklyPercentWeightLost();
    expect(calculator.weeklyPercentWeightLost.value).toBe(1);

    // Test case 4: percentWeightLost = 1, weeksSinceLastWeighed = 2.5
    calculator.percentWeightLost.value = 1;
    calculator.weeksSinceLastWeighed.value = 2.5;
    calculator.setWeeklyPercentWeightLost();
    expect(calculator.weeklyPercentWeightLost.value).toBeCloseTo(0.4, 1);

    // Test case 5: percentWeightLost = 1.5, weeksSinceLastWeighed = 2.5
    calculator.percentWeightLost.value = 10;
    calculator.weeksSinceLastWeighed.value = 52;
    calculator.setWeeklyPercentWeightLost();
    expect(calculator.weeklyPercentWeightLost.value).toBeCloseTo(0.2, 1);
})

test('check the ideal body weight (end target) is calculated correctly', () => {
    const calculator = useWeightClinicCalculator();
    calculator.currentBodyWeight.value = 10;

    // Test case 1: currentBodyWeight = 10, bcsModifier = 1
    calculator.bcsModifier.value = 1;
    calculator.setEndTarget();
    expect(calculator.endTarget.value).toBe(10);

    // Test case 2: currentBodyWeight = 10, bcsModifier = 1.1
    calculator.bcsModifier.value = 1.1;
    calculator.setEndTarget();
    expect(calculator.endTarget.value).toBe(9.1);

    // Test case 3: currentBodyWeight = 10, bcsModifier = 1.2
    calculator.bcsModifier.value = 1.2;
    calculator.setEndTarget();
    expect(calculator.endTarget.value).toBe(8.3);

    // Test case 4: currentBodyWeight = 10, bcsModifier = 1.3
    calculator.bcsModifier.value = 1.3;
    calculator.setEndTarget();
    expect(calculator.endTarget.value).toBe(7.7);

    // Test case 5: currentBodyWeight = 10, bcsModifier = 1.4
    calculator.bcsModifier.value = 1.4;
    calculator.setEndTarget();
    expect(calculator.endTarget.value).toBe(7.1);
})

test('check the next target weight is calculated correctly', () => {
    const calculator = useWeightClinicCalculator();
    
    // Test case 1: weight = 10, weeks = 1
    let weight = 10;
    let weeks = 1;
    expect(calculator.getTarget(weight, weeks)).toBe(9.9);
    
    // Test case 2: weight = 10, weeks = 0.5
    weeks = 0.5;
    expect(calculator.getTarget(weight, weeks)).toBe(9.95);
    
    // Test case 3: weight = 5, weeks = 0.5
    weight = 5;
    expect(calculator.getTarget(weight, weeks)).toBe(4.975);
})

test('check the target for the next patient weighing is calculated correctly', () => {
    const calculator = useWeightClinicCalculator();
    calculator.endTarget.value = 5;

    // Test case 1: currentBodyWeight = 10, weeksUntilNextWeighed = 4
    calculator.currentBodyWeight.value = 10;
    calculator.weeksUntilNextWeighed.value = 4;
    calculator.setNextTarget();
    expect(calculator.nextTarget.value).toBe(9.6);

    // Test case 2: currentBodyWeight = 10, weeksUntilNextWeighed = 8.5
    calculator.weeksUntilNextWeighed.value = 8.5;
    calculator.setNextTarget();
    expect(calculator.nextTarget.value).toBe(9.2);

    // Test case 3: currentBodyWeight = 10, weeksUntilNextWeighed = 15.5
    calculator.weeksUntilNextWeighed.value = 15.5;
    calculator.setNextTarget();
    expect(calculator.nextTarget.value).toBe(8.6);

    // Test case 4: currentBodyWeight = 50, weeksUntilNextWeighed = 4
    calculator.currentBodyWeight.value = 50;
    calculator.weeksUntilNextWeighed.value = 4;
    calculator.setNextTarget();
    expect(calculator.nextTarget.value).toBe(48);

    // Test case 5: currentBodyWeight = 50, weeksUntilNextWeighed = 15.5
    calculator.currentBodyWeight.value = 50;
    calculator.weeksUntilNextWeighed.value = 15.5;
    calculator.setNextTarget();
    expect(calculator.nextTarget.value).toBe(42.8);

    // Test case 6: currentBodyWeight = 5.2, weeksUntilNextWeighed = 4
    calculator.currentBodyWeight.value = 5.2;
    calculator.weeksUntilNextWeighed.value = 4;
    calculator.setNextTarget();
    expect(calculator.nextTarget.value).toBe(5);
})