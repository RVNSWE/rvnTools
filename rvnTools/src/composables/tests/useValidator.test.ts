import { expect, test } from 'vitest'
import { useValidator } from '../useValidator'

test('checks number validation works correctly', () => {
    const validator = useValidator();
    const min = 0;
    const max = 2;
    const symbols = "./*";
    const letters = "abc";
    const numberTooLow = -0.999;
    const numberTooHigh = 2.001;
    const numberLowValid = 0;
    const numberHighValid = 2;
    const numberMidValid = 1;

    expect(validator.validateNumber(symbols, min, max)).toBe(false);
    expect(validator.validateNumber(letters, min, max)).toBe(false);
    expect(validator.validateNumber(numberTooLow, min, max)).toBe(false);
    expect(validator.validateNumber(numberTooHigh, min, max)).toBe(false);
    expect(validator.validateNumber(numberLowValid, min, max)).toBe(true);
    expect(validator.validateNumber(numberHighValid, min, max)).toBe(true);
    expect(validator.validateNumber(numberMidValid, min, max)).toBe(true);
})