let nameInput = document.getElementById("name");
let sportInput = document.getElementById("sport");
let form = document.getElementById("favorite-form");
let outputDiv = document.getElementById("output");

let name = "";
let sport = "";

nameInput.addEventListener("change", function() {
    name = nameInput.value;
});

sportInput.addEventListener("change", function() {
    sport = sportInput.value;
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (name && sport) {
        outputDiv.innerHTML = `<p>Hello <span style="color: #2c3e50; font-weight: bold;">${name}</span></p><p>Your favorite sport is <span style="color: #2c3e50; font-weight: bold;">${sport}</span></p>`;
        console.log(`Hello ${name}, your favorite sport is ${sport}.`);
    } else {
        outputDiv.innerHTML = "<p>Please enter both your name and favorite sport.</p>";
    }
});