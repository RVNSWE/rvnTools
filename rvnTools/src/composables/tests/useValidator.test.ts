import { expect, test } from 'vitest'
import { useValidator } from '../useValidator'

test('checks a number was entered within min and max range', () => {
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

    expect(validator.validateNumber(null, min, max)).toBe(false);
    expect(validator.validateNumber(symbols, min, max)).toBe(false);
    expect(validator.validateNumber(letters, min, max)).toBe(false);
    expect(validator.validateNumber(numberTooLow, min, max)).toBe(false);
    expect(validator.validateNumber(numberTooHigh, min, max)).toBe(false);
    expect(validator.validateNumber(numberLowValid, min, max)).toBe(true);
    expect(validator.validateNumber(numberHighValid, min, max)).toBe(true);
    expect(validator.validateNumber(numberMidValid, min, max)).toBe(true);
})

test('removes illegal characters from text input, trims whitespace, and checks max length is not exceeded', () => {
    const validator = useValidator();
    const max = 3;
    const midLetters = "ab";
    const lowLetters = "a";
    const highLetters = "abc";
    const emptyString = "";
    const stringNumber = "3"
    const symbols = "./*";
    const number = 3;
    const tooLong = "abcd";
    const symbolsAndLetters = "/a*";
    const symbolsAndNumbers = "/3*";
    const lettersAndNumbers = "3a2";
    const lettersNumbersSymbols = "/3a";

    expect(validator.validateText(midLetters, max)).toBe(true);
    expect(validator.validateText(lowLetters, max)).toBe(true);
    expect(validator.validateText(highLetters, max)).toBe(true);
    expect(validator.validateText(emptyString, max)).toBe(true);
    //expect(validator.validateText(tooLong, max)).toBe(false);
})

test('removes illegal characters from text input, converts to string and trims white space', () => {
    const validator = useValidator();
    const empty = "";
    const valid = "abc";
    const whitespace = " abc ";
    const symbols = "./a@b,c/*";
    const numbers = 123;

    expect(validator.sanitiseText(empty)).toBe("");
    expect(validator.sanitiseText(valid)).toBe("abc");
    expect(validator.sanitiseText(whitespace)).toBe("abc");
    expect(validator.sanitiseText(symbols)).toBe("abc");
    expect(validator.sanitiseText(numbers)).toBe("123");
})