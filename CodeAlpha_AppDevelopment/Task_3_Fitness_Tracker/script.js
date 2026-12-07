
let steps = 0;
let calories = 0;
let workoutTime = 0;

let activities = JSON.parse(localStorage.getItem("activities")) || [];

const stepsDisplay = document.getElementById("steps");
const caloriesDisplay = document.getElementById("calories");
const workoutTimeDisplay = document.getElementById("workoutTime");

const activityType = document.getElementById("activityType");
const durationInput = document.getElementById("duration");
const stepCountInput = document.getElementById("stepCount");
const addActivityBtn = document.getElementById("addActivityBtn");
const activityList = document.getElementById("activityList");

function calculateCalories(type, duration) {
    const caloriesPerMinute = {
        Walking: 4,
        Running: 10,
        Cycling: 8,
        Workout: 7
    };

    return caloriesPerMinute[type] * duration;
}

function updateDashboard() {
    stepsDisplay.textContent = steps;
    caloriesDisplay.textContent = calories;
    workoutTimeDisplay.textContent = workoutTime;
}

function displayActivities() {
    activityList.innerHTML = "";

    if (activities.length === 0) {
        activityList.innerHTML = "<li>No activities added yet.</li>";
        return;
    }

    activities.forEach(function(activity) {
        const li = document.createElement("li");

        li.textContent =
            activity.type + " - " +
            activity.duration + " minutes - " +
            activity.steps + " steps - " +
            activity.calories + " kcal";

        activityList.appendChild(li);
    });
}

function saveData() {
    localStorage.setItem("activities", JSON.stringify(activities));
}

function loadData() {
    steps = 0;
    calories = 0;
    workoutTime = 0;

    activities.forEach(function(activity) {
        steps += activity.steps;
        calories += activity.calories;
        workoutTime += activity.duration;
    });

    updateDashboard();
    displayActivities();
}

addActivityBtn.addEventListener("click", function() {
    const type = activityType.value;
    const duration = Number(durationInput.value);
    const stepCount = Number(stepCountInput.value);

    if (duration <= 0 || !Number.isInteger(duration)) {
        alert("Please enter a valid duration in whole minutes.");
        return;
    }

    if (stepCount < 0 || !Number.isInteger(stepCount)) {
        alert("Please enter a valid number of steps.");
        return;
    }

    const burnedCalories = calculateCalories(type, duration);

    const newActivity = {
        type: type,
        duration: duration,
        steps: stepCount,
        calories: burnedCalories
    };

    activities.push(newActivity);

    saveData();
    loadData();

    durationInput.value = "";
    stepCountInput.value = "";
});

loadData();
