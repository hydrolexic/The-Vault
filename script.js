const form = document.getElementById("vault-form");
const inputs = [
document.getElementById("answer1"),
document.getElementById("answer2"),
document.getElementById("answer3")
];
const sections = [
document.getElementById("section1"),
document.getElementById("section2"),
document.getElementById("section3")
];
const feedback = document.getElementById("feedback");
const submitButton = document.getElementById("submit");
// Normalize answers.
function normalize(value) {
return value
.toLowerCase()
.trim()
.replace(/\s+/g, "")
.replace(/−/g, "-")
.replace(/²/g, "^2")
.replace(/×/g, "*");
}
// First answer.
function checkVideo(value) {
return value.trim().toLowerCase() === "thank you";
}
// Second answer.
function checkTime(value) {
const acceptedTimes = [
    "08:53 PM",
    "8:53 PM",
    "8:53",
    "08:53"
];

return acceptedTimes.some(time =>
    normalize(value) === normalize(time)
);
}
// Third answer.
function checkEquation(value) {
const acceptedEquation = "16x^2+514x-14.6";

return normalize(value) === acceptedEquation;
}
// Validate answers.
form.addEventListener("submit", function(event) {
event.preventDefault();

const checks = [
    checkVideo(inputs[0].value),
    checkTime(inputs[1].value),
    checkEquation(inputs[2].value)
];

let allCorrect = true;

inputs.forEach((input, index) => {

    const correct = checks[index];

    input.classList.remove("correct", "incorrect");

    sections[index].classList.remove("correct", "incorrect");

    if (correct) {

        input.classList.add("correct");

        sections[index].classList.add("correct");

    } else {

        input.classList.add("incorrect");

        sections[index].classList.add("incorrect");

        allCorrect = false;
    }

});


// Unlock the vault.

if (allCorrect) {

    feedback.textContent = "ALL ANSWERS VERIFIED.";

    submitButton.disabled = true;

    setTimeout(function() {

        document.getElementById("puzzle-screen").style.display = "none";

        document.getElementById("completion").style.display = "block";

        document.getElementById("final-video").src =
            "https://www.youtube-nocookie.com/embed/TSByg1Y06T8?autoplay=1";

    }, 1200);

} else {

    feedback.textContent =
        "VERIFICATION FAILED. REVIEW HIGHLIGHTED FIELDS.";

}
});
