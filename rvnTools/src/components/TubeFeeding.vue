<script setup lang="ts">
import { ref } from 'vue'
import { useTubeFeedCalculator } from '../composables/useTubeFeedCalculator'
import { useValidator } from '../composables/useValidator'

let calculatedVolumes = new Array()
const calculating = ref(false)
const calculated = ref(false)
const error = ref(false)
const valid = useValidator();
const addressErrorsMessage = ref('');
const shakeText = ref(false);

function warnError() {
    shakeText.value = true
    setTimeout(() => {
        shakeText.value = false
    }, 1000)
}

const mealPlan = {
    days: ref(3),
    species: ref('cat'),
    bodyWeight: ref(5),
    dietName: ref('Convalescence'),
    kcalPerG: ref(1.128),
    dietNetWeight: ref(195),
    waterPercentage: ref(77),
    diluted: ref(false)
}

const blankMessage = '';

const message = {
    days: ref(blankMessage),
    species: ref(blankMessage),
    bodyWeight: ref(blankMessage),
    dietName: ref(blankMessage),
    kcalPerG: ref(blankMessage),
    dietNetWeight: ref(blankMessage),
    waterPercentage: ref(blankMessage),
    diluted: ref(blankMessage)
}

const errorMessage = {
    days: ref('Please enter a number from 1 to 5'),
    species: ref('Please select from the dropdown menu'),
    bodyWeight: ref('Please enter a number between 0 and 100'),
    dietName: ref('Name cannot exceed 60 characters in length'),
    kcalPerG: ref('Please enter a number between 0 and 5'),
    dietNetWeight: ref('Please enter a number between 0 and 2000'),
    waterPercentage: ref('Please enter a number between 0 and 100'),
    diluted: ref('Please select from the dropdown menu')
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
    message.diluted.value = blankMessage;

    if (!valid.validateNumber(mealPlan.days.value, 1, 5)) {
        message.days.value = errorMessage.days.value;
        error.value = true;
    }
    if (mealPlan.species.value == null) {
        message.species.value = errorMessage.species.value;
        error.value = true;
    }
    if (!valid.validateNumber(mealPlan.bodyWeight.value, 0.01, 99.99)) {
        message.bodyWeight.value = errorMessage.bodyWeight.value;
        error.value = true;
    }
    if (!valid.validateText(mealPlan.dietName.value, 60)) {
        message.dietName.value = errorMessage.dietName.value;
        error.value = true;
    }
    if (!valid.validateNumber(mealPlan.kcalPerG.value, 0.01, 4.99)) {
        message.kcalPerG.value = errorMessage.kcalPerG.value;
        error.value = true;
    }
    if (!valid.validateNumber(mealPlan.dietNetWeight.value, 0.01, 1999.99)) {
        message.dietNetWeight.value = errorMessage.dietNetWeight.value;
        error.value = true;
    }
    if (!valid.validateNumber(mealPlan.waterPercentage.value, 0.01, 99.99)) {
        message.waterPercentage.value = errorMessage.waterPercentage.value;
        error.value = true;
    }
    if (mealPlan.diluted.value == null) {
        message.diluted.value = errorMessage.diluted.value;
        error.value = true;
    }
    addressErrorsMessage.value = 'Please address the red error text above before proceeding';

    if (error.value == false) {
        addressErrorsMessage.value = blankMessage;
        for (let thisDay = 1; thisDay < mealPlan.days.value + 1; thisDay++) {
            const data = useTubeFeedCalculator()
            data.day.value = thisDay; // set the day for the current iteration
            data.days.value = mealPlan.days.value;
            data.species.value = mealPlan.species.value;
            data.bodyWeight.value = mealPlan.bodyWeight.value;
            data.dietName.value = mealPlan.dietName.value;
            data.kcalPerG.value = mealPlan.kcalPerG.value;
            data.dietNetWeight.value = mealPlan.dietNetWeight.value;
            data.waterPercentage.value = mealPlan.waterPercentage.value;
            data.diluted.value = mealPlan.diluted.value;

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
    mealPlan.days.value = 3;
    mealPlan.species.value = 'cat';
    mealPlan.bodyWeight.value = 5;
    mealPlan.dietName.value = 'Convalescence';
    mealPlan.kcalPerG.value = 1.128;
    mealPlan.dietNetWeight.value = 195;
    mealPlan.waterPercentage.value = 77;
    mealPlan.diluted.value = false;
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
            <h2>Patient Information</h2>
            <div class="tool-container">
                <div class="flex-item">
                    <label for="species">Select species:</label>
                    <select id="species" v-model="mealPlan.species.value">
                        <option disabled value="">Please select one</option>
                        <option value="cat">Cat</option>
                        <option value="dog">Dog</option>
                    </select>
                    <p class="error">{{ message.species.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="bodyWeight">Enter body weight (kg):</label>
                    <input type="decimal" id="bodyWeight" v-model="mealPlan.bodyWeight.value" />
                    <p class="error">{{ message.bodyWeight.value }}</p>
                </div>
            </div>

            <h2>Diet Information</h2>

            <p>
                If using a liquid diet, enter the kcal/ml and the volume in ml per container instead.
            </p>

            <div class="tool-container">
                <div class="flex-item">
                    <label for="dietName">Enter diet name:</label>
                    <input type="text" minlength="0" maxlength="30" id="dietName"
                        v-model.trim="mealPlan.dietName.value" />
                    <p class="error">{{ message.dietName.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="kcalPerG">Enter kcal per gram:</label>
                    <input type="decimal" id="kcalPerG" v-model="mealPlan.kcalPerG.value" />
                    <p class="error">{{ message.kcalPerG.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="dietNetWeight">Enter diet net weight (g):</label>
                    <input type="decimal" id="dietNetWeight" v-model="mealPlan.dietNetWeight.value" />
                    <p class="error">{{ message.dietNetWeight.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="waterPercentage">Enter diet water percentage:</label>
                    <input type="decimal" id="waterPercentage" v-model="mealPlan.waterPercentage.value" />
                    <p class="error">{{ message.waterPercentage.value }}</p>
                </div>
            </div>

            <h2>Feeding information</h2>

            <p>
                Choose "diluted" if you want to dilute the food with water before
                drawing it up, or "separate" if you want to administer food and
                water separately.
            </p>

            <div class="tool-container">
                <div class="flex-item">
                    <label for="days">Number of days to re-feed over:</label>
                    <input type="decimal" id="days" v-model="mealPlan.days.value" />
                    <p class="error">{{ message.days.value }}</p>
                </div>

                <div class="flex-item">
                    <label for="diluted">Dilute food with water or administer separately?:</label>
                    <select id="diluted" v-model="mealPlan.diluted.value">
                        <option disabled value="">Please select one</option>
                        <option value="false">Separate</option>
                        <option value="true">Diluted</option>
                        <p class="error">{{ message.diluted.value }}</p>
                    </select>
                </div>
            </div>
        </form>

        <div class="shake-container" :class="{ shake: shakeText }">
            <p class="error">{{ addressErrorsMessage }}</p>
        </div>
        <br />
        <button @click="processData()">Calculate</button>
    </div>

    <div v-else>
        <h1>Patient and Diet Information</h1>

        <div>
            <p>
                Patient: {{ mealPlan.bodyWeight }} kg {{ mealPlan.species }}.
            </p>
            <p>
                Diet: {{ mealPlan.dietName }},
                {{ mealPlan.kcalPerG }} kcal/g,
                {{ mealPlan.waterPercentage }} % moisture content,
                {{ mealPlan.dietNetWeight }} g per container.
            </p>
            <p v-if="mealPlan.days.value > 1">
                Increase from 1/{{ mealPlan.days }} to full RER over {{ mealPlan.days }} days.
            </p>
            <p v-else>
                Start at full RER.
            </p>
            <p v-if="mealPlan.diluted.value">
                Dilute the food with the volume of water specified below before drawing it up to administer.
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
            <ul v-for="meal in calculatedVolumes">
                <li><strong><u>Day {{ meal.day }}:</u></strong></li>
                <li>Flush Volume: <strong>{{ meal.flushVol }} ml</strong></li>
                <div v-if="meal.diluted.value">
                    <li>Volume per meal: <strong>{{ meal.foodVolPerMeal }} ml</strong></li>
                    <li v-if="meal.dilutionRate.value > 0">Water: <strong>{{ meal.dilutionRate }} ml of water per gram
                            of
                            food</strong>
                    </li>
                </div>
                <div v-else>
                    <li>Food per meal: <strong>{{ meal.foodVolPerMeal }} ml</strong></li>
                    <li v-if="meal.waterVolPerMeal.value > 0">Water per meal: <strong>{{ meal.waterVolPerMeal }}
                            ml</strong></li>
                </div>
                <li>Meals per day: <strong>{{ meal.mealsPerDay }}</strong></li>
                <li>Estimated amount of food used per day: <strong>{{ meal.containersPerDay }} {{
                    foodContainerText(meal.containersPerDay.value) }}</strong></li>
                <li>Suggested feeding schedule: <strong>|| <span v-for="time in meal.formattedPlan.value">{{ time }} ||
                        </span></strong>
                </li>
                <li>Estimated amount of food used per day: <strong>{{ meal.containersPerDay }} {{
                    foodContainerText(meal.containersPerDay.value) }}</strong>
                </li>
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
            <p v-if="mealPlan.diluted.value">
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