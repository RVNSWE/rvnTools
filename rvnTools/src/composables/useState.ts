import { ref } from 'vue'

export function useState() {
    const calculating = ref(false)
    const calculated = ref(false)
    const error = ref(false)
    const addressErrorsMessage = ref('');
    const shakeText = ref(false);
    const blankMessage = '';

    function warnError() {
        shakeText.value = true
        setTimeout(() => {
            shakeText.value = false
        }, 1000)
    }

    return {
        calculating,
        calculated,
        error,
        addressErrorsMessage,
        shakeText,
        blankMessage,
        warnError
    }
}