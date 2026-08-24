<script setup lang="ts">
import { ref } from 'vue'
import { useTubeFeedCalculator } from '../composables/useTubeFeedCalculator'

let calculating = ref(false)
let calculated = ref(false)
let calculatedVolumes = new Array()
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

function processData() {
    calculating.value = true;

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

    calculating.value = false;
    calculated.value = true;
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
                </div>

                <div class="flex-item">
                    <label for="bodyWeight">Enter body weight (kg):</label>
                    <input type="number" min="0.1" max="100" id="bodyWeight" v-model="mealPlan.bodyWeight.value" />
                </div>
            </div>

            <h2>Diet Information</h2>

            <p>
                If using a liquid diet, enter the kcal/ml and the volume in ml per container instead.
            </p>

            <div class="tool-container">
                <div class="flex-item">
                    <label for="dietName">Enter diet name:</label>
                    <input type="text" minlength="0" maxlength="60" id="dietName"
                        v-model.trim="mealPlan.dietName.value" />
                </div>

                <div class="flex-item">
                    <label for="kcalPerG">Enter kcal per gram:</label>
                    <input type="number" min="0.1" max="10" id="kcalPerG" v-model="mealPlan.kcalPerG.value" />
                </div>

                <div class="flex-item">
                    <label for="dietNetWeight">Enter diet net weight (g):</label>
                    <input type="number" min="0.1" max="10000" id="dietNetWeight"
                        v-model="mealPlan.dietNetWeight.value" />
                </div>

                <div class="flex-item">
                    <label for="waterPercentage">Enter diet water percentage:</label>
                    <input type="number" min="1" max="99" id="waterPercentage"
                        v-model="mealPlan.waterPercentage.value" />
                </div>
            </div>

            <h2>Feeding information</h2>

            <p>
                Choose "diluted" if you want to dilute the food with water before drawing it up, or "separate" if
                you
                want to
                administer food and water separately.
            </p>

            <div class="tool-container">
                <div class="flex-item">
                    <label for="days">Number of days to re-feed over:</label>
                    <input type="number" min="1" max="5" id="days" v-model="mealPlan.days.value" />
                </div>

                <div class="flex-item">
                    <label for="diluted">Dilute food with water or administer separately?:</label>
                    <select id="diluted" v-model="mealPlan.diluted.value">
                        <option disabled value="">Please select one</option>
                        <option value="false">Separate</option>
                        <option value="true">Diluted</option>
                    </select>
                </div>
            </div>

            <button @click="processData()">Calculate</button>
        </form>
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
                Dilute the food with water at a rate of {{ calculatedVolumes[0].dilutionRate }} ml/g before drawing it
                up to administer.
            </p>
            <p v-else>
                Administer food and water separately.
            </p>
        </div>

        <button @click="reset()">Reset</button>

        <hr />

        <h1>Tube Feeding Plan</h1>
        <div class="text-container">
            <h2>Volume and frequency</h2>
            <ul v-for="meal in calculatedVolumes">
                <li><strong><u>Day {{ meal.day }}:</u></strong></li>
                <li>Flush Volume: <strong>{{ meal.flushVol }} ml</strong></li>
                <div v-if="meal.diluted.value">
                    <li>Volume per meal: <strong>{{ meal.foodVolPerMeal }} ml</strong></li>
                    <li v-if="meal.dilutionRate.value > 0">Water: <strong>{{ meal.dilutionRate }} ml of water per gram of
                        food</strong>
                    </li>
                </div>
                <div v-else>
                    <li>Food per meal: <strong>{{ meal.foodVolPerMeal }} ml</strong></li>
                    <li v-if="meal.waterVolPerMeal.value > 0">Water per meal: <strong>{{ meal.waterVolPerMeal }} ml</strong></li>
                </div>
                <li>Meals per day: <strong>{{ meal.mealsPerDay }}</strong></li>
                <li>Estimated amount of food used per day: <strong>{{ meal.containersPerDay }} {{
                    foodContainerText(meal.containersPerDay.value) }}</strong></li>
                <li>Suggested feeding schedule: <strong>|| <span v-for="time in meal.formattedPlan.value">{{ time }} ||
                    </span></strong>
                </li>
                <li>Containers per Day: <strong>{{ meal.containersPerDay }} {{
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