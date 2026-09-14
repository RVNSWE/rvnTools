<script setup lang="ts">
import { ref } from 'vue'
import { useValidator } from '../composables/useValidator'
import { useState } from '../composables/useState'
import { useTubeFeedCalculator } from '../composables/useTubeFeedCalculator'

let calculatedVolumes = new Array()
const {
    calculating,
    calculated,
    error,
    addressErrorsMessage,
    shakeText,
    blankMessage,
    warnError
} = useState()

const valid = useValidator()

const userInput = {
    days: ref(3),
    species: ref(''),
    bodyWeight: ref(''),
    dietName: ref(''),
    kcalPerG: ref(''),
    dietNetWeight: ref(''),
    waterPercentage: ref(''),
    dilutedDropdown: ref('')
}

const message = {
    days: ref(blankMessage),
    species: ref(blankMessage),
    bodyWeight: ref(blankMessage),
    dietName: ref(blankMessage),
    kcalPerG: ref(blankMessage),
    dietNetWeight: ref(blankMessage),
    waterPercentage: ref(blankMessage),
    dilutedDropdown: ref(blankMessage)
}

const errorMessage = {
    days: ref('Please enter a number (eg. 3) from 1 to 5'),
    species: ref('Please select from the dropdown menu'),
    bodyWeight: ref('Please enter a number (eg. 10.5) between 0 and 100'),
    dietName: ref('Name cannot exceed 60 characters in length'),
    kcalPerG: ref('Please enter a number (eg. 1.124) between 0 and 5'),
    dietNetWeight: ref('Please enter a number (eg. 140.5) between 0 and 2000'),
    waterPercentage: ref('Please enter a number (eg. 85.5) between 0 and 100'),
    dilutedDropdown: ref('Please select from the dropdown menu')
}

function processData() {
    calculating.value = true;
    error.value = false;
    message.days.value = blankMessage;
    message.species.value = blankMessage;
    message.bodyWeight.value = blankMessage;
    message.dietName.value = blankMessage;
    message.kcalPerG.value = blankMessage;
    message.dietNetWeight.value = blankMessage;
    message.waterPercentage.value = blankMessage;
    message.dilutedDropdown.value = blankMessage;

    if (!valid.validateNumber(userInput.days.value, 1, 5)) {
        message.days.value = errorMessage.days.value;
        error.value = true;
    }
    if (userInput.species.value !== 'cat' && userInput.species.value !== 'dog') {
        message.species.value = errorMessage.species.value;
        error.value = true;
    }
    if (!valid.validateNumber(userInput.bodyWeight.value, 0.01, 99.99)) {
        message.bodyWeight.value = errorMessage.bodyWeight.value;
        error.value = true;
    }
    if (!valid.validateText(userInput.dietName.value, 60)) {
        message.dietName.value = errorMessage.dietName.value;
        error.value = true;
    }
    if (!valid.validateNumber(userInput.kcalPerG.value, 0.01, 4.99)) {
        message.kcalPerG.value = errorMessage.kcalPerG.value;
        error.value = true;
    }
    if (!valid.validateNumber(userInput.dietNetWeight.value, 0.01, 1999.99)) {
        message.dietNetWeight.value = errorMessage.dietNetWeight.value;
        error.value = true;
    }
    if (!valid.validateNumber(userInput.waterPercentage.value, 0.01, 99.99)) {
        message.waterPercentage.value = errorMessage.waterPercentage.value;
        error.value = true;
    }
    if (userInput.dilutedDropdown.value !== 'diluted' && userInput.dilutedDropdown.value !== 'separate') {
        message.dilutedDropdown.value = errorMessage.dilutedDropdown.value;
        error.value = true;
    }
    addressErrorsMessage.value = 'Please address the red error text above before proceeding';

    if (error.value == false) {
        addressErrorsMessage.value = blankMessage;
        for (let thisDay = 1; thisDay < Number(userInput.days.value) + 1; thisDay++) {
            const data = useTubeFeedCalculator() // create a new instance of the tube feed calculator for each day
            data.day.value = Number(thisDay); // set the day for the current iteration
            data.days.value = Number(userInput.days.value);
            data.species.value = userInput.species.value;
            data.bodyWeight.value = Number(userInput.bodyWeight.value);
            data.dietName.value = userInput.dietName.value;
            data.kcalPerG.value = Number(userInput.kcalPerG.value);
            data.dietNetWeight.value = Number(userInput.dietNetWeight.value);
            data.waterPercentage.value = Number(userInput.waterPercentage.value);
            data.dilutedDropdown.value = userInput.dilutedDropdown.value;

            data.calculate(); // perform the calculations for the current day
            calculatedVolumes.push(data); // store the calculated data for the current day in the array
        }
        calculated.value = true;
    }
    else {
        warnError();
    }

    calculating.value = false;
}

function reset() {
    userInput.days.value = 3;
    userInput.species.value = '';
    userInput.bodyWeight.value = '';
    userInput.dietName.value = '';
    userInput.kcalPerG.value = '';
    userInput.dietNetWeight.value = '';
    userInput.waterPercentage.value = '';
    userInput.dilutedDropdown.value = '';
    calculatedVolumes = [];
    calculated.value = false;
}

function foodContainerText(containersPerDay: number) {
    let text = '';

    if (containersPerDay > 1) {
        text = 'containers';
    }
    else if (containersPerDay === 1) {
        text = 'container';
    }
    else {
        text = 'of a container';
    }

    return text;
}
</script>

<template>
    <title>Tube Feeding Calculator</title>

    <div v-if="!calculated">
        <h1>Generate Tube Feeding Plan</h1>

        <form>
            <fieldset class="tool-container">
                <legend>Patient</legend>

                <div class="flex-item">
                    <label for="species">Species:</label>
                    <select id="species" v-model="userInput.species.value">
                        <option disabled value="">Please select one</option>
                        <option value="cat">Cat</option>
                        <option value="dog">Dog</option>
                    </select>
                    <p class="error">{{ message.species.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="bodyWeight">Body weight (kg):</label>
                    <input type="decimal" id="bodyWeight" v-model="userInput.bodyWeight.value" />
                    <p class="error">{{ message.bodyWeight.value }}</p>
                </div>
            </fieldset>

            <fieldset class="tool-container">
                <legend>Diet</legend>

                <div class="flex-item">
                    <label for="dietName">Name:</label>
                    <input type="text" minlength="0" maxlength="30" id="dietName"
                        v-model.trim="userInput.dietName.value" />
                    <p class="error">{{ message.dietName.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="kcalPerG">kcal/g or kcal/ml:</label>
                    <input type="decimal" id="kcalPerG" v-model="userInput.kcalPerG.value" />
                    <p class="error">{{ message.kcalPerG.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="dietNetWeight">Net weight or volume (g or ml):</label>
                    <input type="decimal" id="dietNetWeight" v-model="userInput.dietNetWeight.value" />
                    <p class="error">{{ message.dietNetWeight.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="waterPercentage">Percentage moisture content:</label>
                    <input type="decimal" id="waterPercentage" v-model="userInput.waterPercentage.value" />
                    <p class="error">{{ message.waterPercentage.value }}</p>
                </div>
            </fieldset>

            <fieldset class="tool-container">
                <legend>Feeding Plan</legend>

                <div class="flex-item">
                    <label for="days">Number of days to increase food intake over (enter '1' if starting at full
                        RER):</label>
                    <input type="decimal" id="days" v-model="userInput.days.value" />
                    <p class="error">{{ message.days.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="diluted">Dilute food, or administer water separately?:</label>
                    <select id="diluted" v-model="userInput.dilutedDropdown.value">
                        <option disabled value="">Please select one</option>
                        <option value="separate">Separate</option>
                        <option value="diluted">Diluted</option>
                    </select>
                    <p class="error">{{ message.dilutedDropdown.value }}</p>
                </div>
            </fieldset>

            <div class="shake-container" :class="{ shake: shakeText }">
                <p class="error">{{ addressErrorsMessage }}</p>
            </div>
            <br />
            <button @click="processData()">Calculate</button>
        </form>
    </div>

    <div v-else>
        <h1>Patient and Diet Information</h1>

        <div>
            <p>
                Patient: {{ calculatedVolumes[0].bodyWeight }} kg {{ calculatedVolumes[0].species }}.
            </p>
            <p>
                Diet: {{ calculatedVolumes[0].dietName }},
                {{ calculatedVolumes[0].kcalPerG }} kcal/g,
                {{ calculatedVolumes[0].waterPercentage }}% moisture content,
                {{ calculatedVolumes[0].dietNetWeight }} g per container.
            </p>
            <p v-if="calculatedVolumes[0].days.value > 1">
                Increase from 1/{{ calculatedVolumes[0].days }} to full RER over {{ calculatedVolumes[0].days }} days.
            </p>
            <p v-else>
                Start at full RER.
            </p>
            <p v-if="calculatedVolumes[0].diluted.value">
                Dilute the food with the volume of water specified for each day before drawing it up to administer.
            </p>
            <p v-else>
                Leave food undiluted, administer additional water separately.
            </p>
        </div>

        <button @click="reset()">Reset</button>

        <hr />

        <h1>Client Information Handout</h1>
        <div class="text-container">
            <h2>Tube Feeding Instructions</h2>
            <ul>
                <li>Diet name: <strong>{{ calculatedVolumes[0].dietName }}</strong></li>
                <li>Flush volume: <strong>{{ calculatedVolumes[0].flushVol }} ml</strong></li>
                <br />
            </ul>
            <ul v-for="meal in calculatedVolumes">
                <li><strong><u>Day {{ meal.day }}:</u></strong></li>
                <div v-if="meal.diluted.value">
                    <li>Diluted volume to administer per meal: <strong>{{ meal.foodVolPerMeal }} ml</strong></li>
                    <li v-if="meal.dilutionRate.value > 0">Food dilution rate: <strong>{{ meal.dilutionRate }} ml of
                            water
                            per 1 gram of food</strong></li>
                </div>
                <div v-else>
                    <li>Food per meal: <strong>{{ meal.foodVolPerMeal }} ml</strong></li>
                    <li v-if="meal.waterVolPerMeal.value > 0">Additional water per meal: <strong>{{ meal.waterVolPerMeal
                            }}
                            ml</strong></li>
                </div>
                <li>Meals per day: <strong>{{ meal.mealsPerDay }}</strong></li>
                <li>Suggested feeding schedule: <strong>|| <span v-for="time in meal.formattedPlan.value">{{ time }} ||
                        </span></strong></li>
                <li>Estimated containers of food used per day: <strong>{{ meal.containersPerDay }}
                        {{ foodContainerText(meal.containersPerDay.value) }}</strong></li>
                <br />
            </ul>
            <p>
                <strong>It is vital you follow the above feeding plan in order to prevent refeeding syndrome.</strong>
                Refeeding syndrome is a life-threatening condition caused by reintroducing food too rapidly after
                prolonged periods of not eating, which is why it must be done gradually over the first three days.
            </p>
            <p>
                You are free to adjust the times at which you feed your pet to suit you, but please spread them out
                as much as possible and allow a minimum of one hour between feeds to avoid overloading the stomach
                and causing regurgitation.
            </p>
            <p>
                Unless advised otherwise by your clinic, fresh water should remain available at all times and you
                should leave the calculated volume of food in your pet's normal bowl between feeds to allow the
                opportunity to eat unassisted. If it has all been eaten by the time of their next scheduled feed,
                offer a fresh bowl of food instead of tube feeding.
            </p>
            <br />

            <h2>Preparing the syringes</h2>

            <p>
                Prepare two syringes of tap water to flush the tube with before and after feeding. If your pet has
                been offered food and eaten some but not all of it, draw the rest of it up into a syringe (or
                around the same volume of fresh food if it's looking dry or stale). This is all the food you will
                need to administer for this meal. If your pet has not eaten on their own, prepare the volume
                listed above.
            </p>
            <p v-if="calculatedVolumes[0].diluted.value">
                If a dilution rate is provided in the instructions above, prepare a portion of food mixed with
                water at the dilution rate specified. From this, draw up the volume to be administered into a
                separate syringe.
            </p>
            <p v-else>
                If the instructions above specify a volume of water to administer in addition to food, either
                draw this up in its own syringe to administer separately or add it to one of the syringes of
                water to be used for flush. Draw up the specified volume of food into a syringe on its own.
            </p>
            <p>
                Place the filled syringes into a jug of <strong>warm</strong> (not hot!) water until they
                reach body temperature. <strong>DO NOT MICROWAVE</strong>, as this can create pockets of
                hot liquid that may scald your pet.
            </p>
            <br />

            <h2>Administering feeds</h2>

            <ol>
                <li>
                    <p>Pinch the feeding tube to prevent food from leaking out or air from being sucked in
                        when you remove the cap. Attach an empty syringe to the feeding tube port, stop
                        pinching, and gently draw back on the plunger. You should feel some resistance,
                        and the plunger should return to its starting position when you let go of it.
                        <strong>If this does not happen, it may mean the tube has become displaced. STOP
                            immediately, and contact the clinic for advice.</strong>
                    </p>
                </li>
                <li>
                    <p><strong>Slowly</strong> flush the feeding tube with water before administering any
                        food. <strong>If your pet starts coughing, gagging, retching, or appearing
                            uncomfortable while flushing, STOP immediately and contact the clinic for
                            advice.</strong>
                    </p>
                </li>
                <li>
                    <p>Slowly administer the prepared volume of food through the tube. You may notice your pet
                        swallowing as you do this. This is normal, as the food is being administered into the
                        oesophagus rather than directly into the stomach. If they regurgitate, slow down even
                        more. <strong>If regurgitation continues, stop feeding and contact the clinic for
                            advice.</strong>
                    </p>
                </li>
                <li>
                    <p>Slowly flush the tube with water again to clear any residual food.</p>
                </li>
                <li>
                    <p>Place the cap back on the feeding tube and wipe away any food from the outside of the tube
                        with a clean cloth. Ensure the outside of the tube is dry before tucking it away again.
                        Rinse the used syringes with water to clean them ready for the next feed.</p>
                </li>
            </ol>
        </div>
    </div>

</template>