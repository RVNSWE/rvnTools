import { expect, test } from 'vitest'
import { useTubeFeedCalculator } from '../useTubeFeedCalculator'

test('checks the flush volume is being set correctly according to bodyweight', () => {
    const comp = useTubeFeedCalculator();

    // Test case 1: bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(1.5);

    // Test case 2: bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(1.5);

    // Test case 3: bodyWeight = 0.99
    comp.bodyWeight.value = 0.99;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(1.5);
    
    // Test case 4: bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(2);
    
    // Test case 5: bodyWeight = 1.49
    comp.bodyWeight.value = 1.49;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(2);
    
    // Test case 6: bodyWeight = 1.5
    comp.bodyWeight.value = 1.5;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(2.5);
    
    // Test case 7: bodyWeight = 1.99
    comp.bodyWeight.value = 1.99;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(2.5);
    
    // Test case 8: bodyWeight = 2
    comp.bodyWeight.value = 2;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(3);
    
    // Test case 9: bodyWeight = 2.99
    comp.bodyWeight.value = 2.99;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(3);
    
    // Test case 10: bodyWeight = 3
    comp.bodyWeight.value = 3;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(4);
    
    // Test case 11: bodyWeight = 4.99
    comp.bodyWeight.value = 4.99;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(4);
    
    // Test case 12: bodyWeight = 5
    comp.bodyWeight.value = 5;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(5);
    
    // Test case 13: bodyWeight = 9.99
    comp.bodyWeight.value = 9.99;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(5);
    
    // Test case 14: bodyWeight = 10
    comp.bodyWeight.value = 10;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(10);
    
    // Test case 15: bodyWeight = 100
    comp.bodyWeight.value = 100;
    comp.getFlushVol();
    expect(comp.flushVol.value).toBe(10);
})

test('checks the max volume per meal calculation', () => {
    const comp = useTubeFeedCalculator();
    
    // Test case 1: bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.getMaxVolPerMeal();
    expect(Math.round(comp.maxVolPerMeal.value)).toBe(-10);
    
    // Test case 2: bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.getMaxVolPerMeal();
    expect(Math.round(comp.maxVolPerMeal.value)).toBe(0);
    
    // Test case 3: bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.getMaxVolPerMeal();
    expect(Math.round(comp.maxVolPerMeal.value)).toBe(10);

    // Test case 4: bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.getMaxVolPerMeal();
    expect(Math.round(comp.maxVolPerMeal.value)).toBe(333);
    
    // Test case 5: bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.getMaxVolPerMeal();
    expect(Math.round(comp.maxVolPerMeal.value)).toBe(10000);
})

test('checks the RER calculation', () => {
    const comp = useTubeFeedCalculator();

    comp.days.value = 1;
    comp.day.value = 1;
    comp.species.value = 'cat';

    // Test case 1: species = cat, day = 1 / 1, bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.getRer();
    expect(Math.round(comp.rer.value)).toBe(NaN);

    // Test case 2: species = cat, day = 1 / 1, bodyWeight = 0    
    comp.bodyWeight.value = 0;
    comp.getRer();
    expect(Math.round(comp.rer.value)).toBe(0);
    
    // Test case 3: species = cat, day = 1 / 1, bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.getRer();
    expect(Math.round(comp.rer.value)).toBe(70);

    // Test case 4: species = cat, day = 1 / 1, bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.getRer();
    expect(Math.round(comp.rer.value)).toBe(971);
    
    // Test case 5: species = cat, day = 1 / 1, bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.getRer();
    expect(Math.round(comp.rer.value)).toBe(12448);
})

test('checks the food per day calculation', () => {
    const comp = useTubeFeedCalculator();

    comp.kcalPerG.value = 1;
    
    // Test case 1: bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.rer.value = NaN;
    comp.getFoodVolPerDay();
    expect(Math.round(comp.foodVolPerDay.value)).toBe(NaN);
    
    // Test case 2: bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.rer.value = 0;
    comp.getFoodVolPerDay();
    expect(Math.round(comp.foodVolPerDay.value)).toBe(0);
    
    // Test case 3: bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.rer.value = 70;
    comp.getFoodVolPerDay();
    expect(Math.round(comp.foodVolPerDay.value)).toBe(70);

    // Test case 4: bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.rer.value = 971;
    comp.getFoodVolPerDay();
    expect(Math.round(comp.foodVolPerDay.value)).toBe(971);
    
    // Test case 5: bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.rer.value = 12448;
    comp.getFoodVolPerDay();
    expect(Math.round(comp.foodVolPerDay.value)).toBe(12448);
})

test('checks the containers per day calculation', () => {
    const comp = useTubeFeedCalculator();

    comp.dietNetWeight.value = 200;
    
    // Test case 1: bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.foodVolPerDay.value = NaN;
    comp.getContainersPerDay();
    expect(Math.round(comp.containersPerDay.value * 100) / 100).toBe(NaN);
    
    // Test case 2: bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.foodVolPerDay.value = 0;
    comp.getContainersPerDay();
    expect(Math.round(comp.containersPerDay.value * 100) / 100).toBe(0);
    
    // Test case 3: bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.foodVolPerDay.value = 70;
    comp.getContainersPerDay();
    expect(Math.round(comp.containersPerDay.value * 100) / 100).toBe(0.4);

    // Test case 4: bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.foodVolPerDay.value = 971;
    comp.getContainersPerDay();
    expect(Math.round(comp.containersPerDay.value * 100) / 100).toBe(4.9);
    
    // Test case 5: bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.foodVolPerDay.value = 12448;
    comp.getContainersPerDay();
    expect(Math.round(comp.containersPerDay.value * 100) / 100).toBe(62.2);
})

test('checks the diet water volume calculation', () => {
    const comp = useTubeFeedCalculator();

    comp.waterPercentage.value = 88;
    
    // Test case 1: bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.foodVolPerDay.value = NaN;
    comp.getDietWaterVol();
    expect(Math.round(comp.dietWaterVol.value * 100) / 100).toBe(NaN);
    
    // Test case 2: bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.foodVolPerDay.value = 0;
    comp.getDietWaterVol();
    expect(Math.round(comp.dietWaterVol.value * 100) / 100).toBe(0);
    
    // Test case 3: bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.foodVolPerDay.value = 70;
    comp.getDietWaterVol();
    expect(Math.round(comp.dietWaterVol.value * 100) / 100).toBe(61.6);

    // Test case 4: bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.foodVolPerDay.value = 971;
    comp.getDietWaterVol();
    expect(Math.round(comp.dietWaterVol.value * 100) / 100).toBe(854.48);
    
    // Test case 5: bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.foodVolPerDay.value = 12448;
    comp.getDietWaterVol();
    expect(Math.round(comp.dietWaterVol.value * 100) / 100).toBe(10954.24);
})

test('checks the additional water requirement calculation', () => {
    const comp = useTubeFeedCalculator();
    
    comp.species.value = 'cat';
    
    // Test case 1: species = cat, bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.dietWaterVol.value = NaN;
    comp.getAdditionalWaterVol();
    expect(Math.round(comp.additionalWaterVol.value * 100) / 100).toBe(NaN);
    
    // Test case 2: species = cat, bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.dietWaterVol.value = 0;
    comp.getAdditionalWaterVol();
    expect(Math.round(comp.additionalWaterVol.value * 100) / 100).toBe(0);
    
    // Test case 3: species = cat, bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.dietWaterVol.value = 61.6;
    comp.getAdditionalWaterVol();
    expect(Math.round(comp.additionalWaterVol.value * 100) / 100).toBe(18.4);

    // Test case 4: species = cat, bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.dietWaterVol.value = 854.48;
    comp.getAdditionalWaterVol();
    expect(Math.round(comp.additionalWaterVol.value * 100) / 100).toBe(255.25);
    
    // Test case 5: species = cat, bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.dietWaterVol.value = 10954.24;
    comp.getAdditionalWaterVol();
    expect(Math.round(comp.additionalWaterVol.value * 100) / 100).toBe(3272);
})

test('checks the total volume per day calculation', () => {
    const comp = useTubeFeedCalculator();
    
    comp.species.value = 'cat';
    
    // Test case 1: species = cat, bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.foodVolPerDay.value = NaN;
    comp.additionalWaterVol.value = NaN;
    comp.getTotalVolPerDay();
    expect(Math.round(comp.totalVolPerDay.value * 100) / 100).toBe(NaN);
    
    // Test case 2: species = cat, bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.foodVolPerDay.value = 0;
    comp.additionalWaterVol.value = 0;
    comp.getTotalVolPerDay();
    expect(Math.round(comp.totalVolPerDay.value * 100) / 100).toBe(0);
    
    // Test case 3: species = cat, bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.foodVolPerDay.value = 70;
    comp.additionalWaterVol.value = 18.4;
    comp.getTotalVolPerDay();
    expect(Math.round(comp.totalVolPerDay.value * 100) / 100).toBe(88.4);

    // Test case 4: species = cat, bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.foodVolPerDay.value = 971;
    comp.additionalWaterVol.value = 255.25;
    comp.getTotalVolPerDay();
    expect(Math.round(comp.totalVolPerDay.value * 100) / 100).toBe(1226.25);
    
    // Test case 5: species = cat, bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.foodVolPerDay.value = 12448;
    comp.additionalWaterVol.value = 3272;
    comp.getTotalVolPerDay();
    expect(Math.round(comp.totalVolPerDay.value * 100) / 100).toBe(15720);
})

test('checks the food per meal calculation', () => {
    const comp = useTubeFeedCalculator();
    
    comp.species.value = 'cat';
    
    // Test case 1: species = cat, bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.foodVolPerDay.value = NaN;
    comp.mealsPerDay.value = NaN;
    comp.getFoodVolPerMeal();
    expect(Math.round(comp.foodVolPerMeal.value * 100) / 100).toBe(NaN);
    
    // Test case 2: species = cat, bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.foodVolPerDay.value = 0;
    comp.mealsPerDay.value = NaN;
    comp.getFoodVolPerMeal();
    expect(Math.round(comp.foodVolPerMeal.value * 100) / 100).toBe(NaN);
    
    // Test case 3: species = cat, bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.foodVolPerDay.value = 70;
    comp.mealsPerDay.value = 9;
    comp.getFoodVolPerMeal();
    expect(Math.round(comp.foodVolPerMeal.value * 100) / 100).toBe(7.78);

    // Test case 4: species = cat, bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.foodVolPerDay.value = 971;
    comp.mealsPerDay.value = 4;
    comp.getFoodVolPerMeal();
    expect(Math.round(comp.foodVolPerMeal.value * 100) / 100).toBe(242.75);
    
    // Test case 5: species = cat, bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.foodVolPerDay.value = 12448;
    comp.mealsPerDay.value = 2;
    comp.getFoodVolPerMeal();
    expect(Math.round(comp.foodVolPerMeal.value * 100) / 100).toBe(6224);
})

test('checks the water per meal calculation', () => {
    const comp = useTubeFeedCalculator();
    
    comp.species.value = 'cat';
    
    // Test case 1: species = cat, bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.waterVolPerDay.value = NaN;
    comp.mealsPerDay.value = NaN;
    comp.getWaterVolPerMeal();
    expect(Math.round(comp.waterVolPerMeal.value * 100) / 100).toBe(NaN);
    
    // Test case 2: species = cat, bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.waterVolPerDay.value = NaN;
    comp.mealsPerDay.value = NaN;
    comp.getWaterVolPerMeal();
    expect(Math.round(comp.waterVolPerMeal.value * 100) / 100).toBe(NaN);
    
    // Test case 3: species = cat, bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.waterVolPerDay.value = 0;
    comp.mealsPerDay.value = 9;
    comp.getWaterVolPerMeal();
    expect(Math.round(comp.waterVolPerMeal.value * 100) / 100).toBe(0);

    // Test case 4: species = cat, bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.waterVolPerDay.value = 231.2;
    comp.mealsPerDay.value = 4;
    comp.getWaterVolPerMeal();
    expect(Math.round(comp.waterVolPerMeal.value * 100) / 100).toBe(57.8);
    
    // Test case 5: species = cat, bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.waterVolPerDay.value = 3256;
    comp.mealsPerDay.value = 2;
    comp.getWaterVolPerMeal();
    expect(Math.round(comp.waterVolPerMeal.value * 100) / 100).toBe(1628);
})

test('checks the dilution rate calculation', () => {
    const comp = useTubeFeedCalculator();
    
    comp.species.value = 'cat';
    
    // Test case 1: species = cat, bodyWeight = -1
    comp.bodyWeight.value = -1;
    comp.waterVolPerDay.value = NaN;
    comp.foodVolPerDay.value = NaN;
    comp.getRoundedDilutionRate();
    expect(Math.round(comp.dilutionRate.value * 100) / 100).toBe(NaN);
    
    // Test case 2: species = cat, bodyWeight = 0
    comp.bodyWeight.value = 0;
    comp.waterVolPerDay.value = NaN;
    comp.foodVolPerDay.value = 0;
    comp.getRoundedDilutionRate();
    expect(Math.round(comp.dilutionRate.value * 100) / 100).toBe(NaN);
    
    // Test case 3: species = cat, bodyWeight = 1
    comp.bodyWeight.value = 1;
    comp.waterVolPerDay.value = 0;
    comp.foodVolPerDay.value = 70;
    comp.getRoundedDilutionRate();
    expect(Math.round(comp.dilutionRate.value * 100) / 100).toBe(0);

    // Test case 4: species = cat, bodyWeight = 33.33
    comp.bodyWeight.value = 33.33;
    comp.waterVolPerDay.value = 231.2;
    comp.foodVolPerDay.value = 971;
    comp.getRoundedDilutionRate();
    expect(Math.round(comp.dilutionRate.value * 100) / 100).toBe(0.24);
    
    // Test case 5: species = cat, bodyWeight = 1000
    comp.bodyWeight.value = 1000;
    comp.waterVolPerDay.value = 3256;
    comp.foodVolPerDay.value = 12448;
    comp.getRoundedDilutionRate();
    expect(Math.round(comp.dilutionRate.value * 100) / 100).toBe(0.26);
})