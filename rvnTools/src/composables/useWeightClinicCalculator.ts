import { ref } from 'vue'

export function useWeightClinicCalculator() {
    const currentBodyWeight = ref(0)
    const lastBodyWeight = ref(0)
    const bcs = ref(0)
    const weeksSinceLastWeighed = ref(0)
    const weeksUntilNextWeighed = ref(0)

    const weightLost = ref(0)
    const percentWeightLost = ref(0)
    const weeklyPercentWeightLost = ref(0)
    const nextTarget = ref(0)
    const endTarget = ref(0)
    const bcsModifier = ref(1)
    const comment = ref('')

    function calculate() {
        currentBodyWeight.value = Number(currentBodyWeight.value);
        lastBodyWeight.value = Number(lastBodyWeight.value);
        bcs.value = Number(bcs.value);
        weeksSinceLastWeighed.value = Number(weeksSinceLastWeighed.value);
        weeksUntilNextWeighed.value = Number(weeksUntilNextWeighed.value);

        setBcsModifier();
        setWeightLost();
        setPercentWeightLost()
        setWeeklyPercentWeightLost();
        setEndTarget();
        setNextTarget();
        generateComment();
    }

    // Set the weight modifier depending on the patient's BCS
    function setBcsModifier() {
        switch (Number(bcs.value)) {
            case 6:
                bcsModifier.value = 1.1;
                break;
            case 7:
                bcsModifier.value = 1.2;
                break;
            case 8:
                bcsModifier.value = 1.3;
                break;
            case 9:
                bcsModifier.value = 1.4;
                break;
            default:
                bcsModifier.value = 1;
                break;
        }
    }

    // Calculate how much weight in kg the patient has lost since the last visit
    function setWeightLost() {
        weightLost.value = lastBodyWeight.value - currentBodyWeight.value;
    }

    // Calculate the percentage of body weight lost since the last visit
    function setPercentWeightLost() {
        percentWeightLost.value = (weightLost.value / lastBodyWeight.value) * 100;
    }

    // Estimate the percentage body weight loss per week since the last visit
    function setWeeklyPercentWeightLost() {
        weeklyPercentWeightLost.value = Math.round(percentWeightLost.value / weeksSinceLastWeighed.value * 10) / 10;
    }

    // Calculate the ideal body weight
    function setEndTarget() {
        endTarget.value = Math.round(currentBodyWeight.value / bcsModifier.value * 10) / 10;
    }

    // Subtract 1% body weight per week from current weight
    function getTarget(weight: number, weeks: number) {
        let nextTarget = weight - (weight * 0.01 * weeks);
        return nextTarget;
    }

    // Calculate the target for the next time the patient is weighed
    function setNextTarget() {
        let weight = currentBodyWeight.value;
        let weeks = weeksUntilNextWeighed.value;
        while (weeks > 0) {
            if (weeks < 1) {
                weight = getTarget(weight, weeks);
            }
            else {
                weight = getTarget(weight, 1);
            }
            weeks -= 1;
            if (weeks <= 0) {
                break;
            }
        }
        weight = Math.round(weight * 10) / 10;
        if (weight < endTarget.value) {
            nextTarget.value = endTarget.value;
        }
        else {
            nextTarget.value = weight;
        }
    }

    function generateComment() {
        if (weeklyPercentWeightLost.value < 0) {
            comment.value = "The patient's body weight has increased. Check whether the current and previous body weights were entered correctly.";
        } else if (weeklyPercentWeightLost.value < 0.5) {
            comment.value = "Weight loss below a rate of 0.5 - 2% per week may indicate the current diet plan is not effective enough.";
        } else if (weeklyPercentWeightLost.value > 2) {
            comment.value = "Weight loss greater than 0.5 - 2% per week may indicate nutritional needs are not being adequately met.";
        } else {
            comment.value = "Weight loss is within a reasonable target range of 0.5 - 2% per week.";
        }
    }

    return {
        currentBodyWeight,
        lastBodyWeight,
        bcs,
        weeksSinceLastWeighed,
        weeksUntilNextWeighed,
        weeklyPercentWeightLost,
        nextTarget,
        endTarget,
        bcsModifier,
        weightLost,
        percentWeightLost,
        comment,
        calculate,
        setBcsModifier,
        setWeightLost,
        setPercentWeightLost,
        setWeeklyPercentWeightLost,
        getTarget,
        setNextTarget,
        setEndTarget
    }
}