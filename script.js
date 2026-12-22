function checkAnswer(answer) {

if (answer === "a") {
    document.getElementById("result").innerHTML =
    "Correct Answer! Well Done!";
}

else {
    document.getElementById("result").innerHTML =
    "Wrong Answer! Try Again.";
}

}