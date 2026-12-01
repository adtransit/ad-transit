
let buttons = document.querySelectorAll(".mode-btn");
let selectedMode = "";

for (let i = 0; i < buttons.length; i++) {

    buttons[i].onclick = function() {

        selectedMode = buttons[i].innerHTML;

        for (let j = 0; j < buttons.length; j++) {
            buttons[j].classList.remove("active");
        }

        buttons[i].classList.add("active");
    };
}

let form = document.getElementById("booking-form");

form.onsubmit = function(event) {

    event.preventDefault();

    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;

    let result = document.getElementById("result");

    if (selectedMode == "") {
        result.innerHTML = "Please select a transport.";
    }
    else if (from == to) {
        result.innerHTML = "Please enter different locations.";
    }
    else {
        result.innerHTML = "Your " + selectedMode +
        " search from " + from + " to " + to +
        " is ready for " + date + ".";
    }
};
