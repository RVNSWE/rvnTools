import { ref } from 'vue'

export function useValidator() {
    function validateNumber (value: any, min: number, max: number) {
        let number = Number(value);
        let result = false;
        if (!isNaN(number) && number >= min && number <= max)
        {
            result = true;
        }
        return result;
    }

    return {
        validateNumber
    }
}