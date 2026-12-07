let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    }
];

let currentIndex = 0;
let editingIndex = null;

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const cardNumber = document.getElementById("cardNumber");

const showAnswerBtn = document.getElementById("showAnswer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const addBtn = document.getElementById("addBtn");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");

const formSection = document.getElementById("formSection");
const formTitle = document.getElementById("formTitle");

const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

function displayCard() {
    if (flashcards.length === 0) {
        question.textContent = "No flashcards available!";
        answer.textContent = "";
        cardNumber.textContent = "0 Cards";
        showAnswerBtn.style.display = "none";
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        editBtn.disabled = true;
        deleteBtn.disabled = true;
        return;
    }

    showAnswerBtn.style.display = "inline-block";
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === flashcards.length - 1;
    editBtn.disabled = false;
    deleteBtn.disabled = false;

    question.textContent = flashcards[currentIndex].question;
    answer.textContent = flashcards[currentIndex].answer;

    cardNumber.textContent = `Card ${currentIndex + 1} of ${flashcards.length}`;

    answer.classList.add("hidden");
    showAnswerBtn.textContent = "Show Answer";
}

showAnswerBtn.addEventListener("click", function () {
    answer.classList.toggle("hidden");

    showAnswerBtn.textContent =
        answer.classList.contains("hidden")
        ? "Show Answer"
        : "Hide Answer";
});

prevBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
        currentIndex--;
        displayCard();
    }
});

nextBtn.addEventListener("click", function () {
    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        displayCard();
    }
});

addBtn.addEventListener("click", function () {
    editingIndex = null;
    formTitle.textContent = "Add New Flashcard";

    questionInput.value = "";
    answerInput.value = "";

    formSection.style.display = "block";
});

editBtn.addEventListener("click", function () {
    if (flashcards.length === 0) return;

    editingIndex = currentIndex;

    formTitle.textContent = "Edit Flashcard";

    questionInput.value = flashcards[currentIndex].question;
    answerInput.value = flashcards[currentIndex].answer;

    formSection.style.display = "block";
});

saveBtn.addEventListener("click", function () {
    const q = questionInput.value.trim();
    const a = answerInput.value.trim();

    if (q === "" || a === "") {
        alert("Please enter both question and answer!");
        return;
    }

    if (editingIndex !== null) {
        flashcards[editingIndex] = {
            question: q,
            answer: a
        };
    } else {
        flashcards.push({
            question: q,
            answer: a
        });

        currentIndex = flashcards.length - 1;
    }

    formSection.style.display = "none";
    displayCard();
});

cancelBtn.addEventListener("click", function () {
    formSection.style.display = "none";
});

deleteBtn.addEventListener("click", function () {
    if (flashcards.length === 0) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete this flashcard?"
    );

    if (confirmDelete) {
        flashcards.splice(currentIndex, 1);

        if (currentIndex >= flashcards.length) {
            currentIndex = Math.max(0, flashcards.length - 1);
        }

        displayCard();
    }
});

displayCard();