import { ref } from 'vue'

export function useValidator() {
    // Check the input is a number within the required range
    function validateNumber(value: any, min: number, max: number) {
        let valid = false;
        let number = Number(value);
        if (value != null && !isNaN(number) && number >= min && number <= max) {
            valid = true;
        }
        return valid;
    }

    // Remove any illegal characters, trim whitespace and check the character limit is met
    function validateText(value: any, maxLength: number) {
        let valid = false;
        let text = "";
        const legalCharacters = /^[a-zA-Z0-9 ]+$/gv;
        text = value.trim().match(legalCharacters);
        if (text == null) {
            text = "";
        }
        if (text !== null && text.length >= 0 && text.length <= maxLength) {
            valid = true;
        }
        return valid;
    }

    function sanitiseText(value: any) {
        let text = "" + value;
        const legalCharacters = /[^a-zA-Z0-9 ]/gv;
        text = text.replace(legalCharacters, "").trim();

        return text;
    }

    return {
        validateNumber,
        validateText,
        sanitiseText
    }
}