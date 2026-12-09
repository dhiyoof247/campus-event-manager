
// CAMPUS EVENT MANAGER
// JavaScript practical examination

// Event names and registration fees
let events = [
    "Music Festival",
    "Sports Day",
    "Technology Conference",
    "Career Fair",
    "Art Exhibition"
];

let fees = [10, 15, 20, 5, 12];

// 1. Reverse event title
function reverseTitle() {
    let title = document.getElementById("eventTitle").value;
    let result = title.split("").reverse().join("");

    document.getElementById("stringResult").innerHTML =
        "Reversed title: " + result;
}

// 2. Extract first, middle and last characters
function extractCharacters() {
    let title = document.getElementById("eventTitle").value;

    if (title.length === 0) {
        alert("Please enter an event title");
        return;
    }

    let first = title[0];
    let middle = title[Math.floor(title.length / 2)];
    let last = title[title.length - 1];

    document.getElementById("stringResult").innerHTML =
        "First: " + first +
        " | Middle: " + middle +
        " | Last: " + last;
}

// 3. Find longest word
function findLongestWord() {
    let description = document.getElementById("description").value;
    let words = description.split(/\s+/);
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    document.getElementById("longestResult").innerHTML =
        "Longest word: " + longest;
}

// 4. Convert announcement to uppercase
function makeUppercase() {
    let text = document.getElementById("announcement").value;

    document.getElementById("announcementResult").innerHTML =
        text.toUpperCase();
}

// 4. Convert announcement to lowercase
function makeLowercase() {
    let text = document.getElementById("announcement").value;

    document.getElementById("announcementResult").innerHTML =
        text.toLowerCase();
}

// 5. Search for keyword
function searchKeyword() {
    let text = document.getElementById("announcement").value;
    let keyword = document.getElementById("keyword").value;

    let position = text.toLowerCase().indexOf(keyword.toLowerCase());

    if (keyword === "") {
        alert("Enter a keyword");
    } else if (position === -1) {
        document.getElementById("searchResult").innerHTML =
            "Keyword not found";
    } else {
        document.getElementById("searchResult").innerHTML =
            "Starting position: " + position;
    }
}

// 6. Analyse description
function analyseDescription() {
    let text = document.getElementById("description").value;
    let words = text.trim() === "" ? [] : text.trim().split(/\s+/);

    document.getElementById("analysisResult").innerHTML =
        "Word count: " + words.length +
        "<br>Character count: " + text.length +
        "<br>Spaces: " + (text.match(/ /g) || []).length;
}

// 7. Display events
function displayEvents() {
    document.getElementById("arrayResult").innerHTML =
        "Events: " + events.join(", ");
}

// 8. Display second-last event
function showSecondLast() {
    document.getElementById("arrayResult").innerHTML =
        "Second-last event: " + events[events.length - 2];
}

// 9. Enter three events using popup
function addThreeEvents() {
    for (let i = 0; i < 3; i++) {
        let name = prompt("Enter event " + (i + 1));

        if (name && name.trim() !== "") {
            events.push(name.trim());
        }
    }

    document.getElementById("arrayResult").innerHTML =
        "Final event: " + events[events.length - 1];
}

// 10. Find event position
function findEvent() {
    let name = prompt("Enter event name to find");
    let position = events.indexOf(name);

    if (position === -1) {
        alert("Event not found");
    } else {
        alert("Event position: " + (position + 1));
    }
}

// 11. Add €5 to every event fee using map()
function addRegistrationFee() {
    let newFees = fees.map(fee => fee + 5);

    document.getElementById("arrayResult").innerHTML =
        "New registration fees: €" + newFees.join(", €");
}

// 12. Sort fees
function sortFees() {
    let sortedFees = [...fees].sort((a, b) => a - b);

    document.getElementById("arrayResult").innerHTML =
        "Sorted fees: €" + sortedFees.join(", €");
}

// 13. Remove cancelled event using splice()
function removeEvent() {
    let name = document.getElementById("removeEvent").value;
    let position = events.indexOf(name);

    if (position !== -1) {
        events.splice(position, 1);
        fees.splice(position, 1);

        document.getElementById("arrayResult").innerHTML =
            "Event removed. Remaining events: " + events.join(", ");
    } else {
        alert("Event not found");
    }
}

// 14. Insert event using splice()
function insertEvent() {
    let name = document.getElementById("newEvent").value;
    let position = Number(document.getElementById("position").value);

    if (name.trim() === "" || position < 1 ||
        position > events.length + 1) {
        alert("Enter a valid event and position");
        return;
    }

    events.splice(position - 1, 0, name);
    fees.splice(position - 1, 0, 0);

    document.getElementById("arrayResult").innerHTML =
        "Updated events: " + events.join(", ");
}

// 15. Basic calculator
function calculate(operator) {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let result;

    if (operator === "+") {
        result = a + b;
    } else if (operator === "-") {
        result = a - b;
    } else if (operator === "*") {
        result = a * b;
    } else if (operator === "/") {
        result = b === 0 ? "Cannot divide by zero" : a / b;
    }

    document.getElementById("calculatorResult").innerHTML =
        "Result: " + result;
}

// 16. Calculate total registration cost
function calculateTotal() {
    let price = Number(document.getElementById("fee").value);
    let participants = Number(document.getElementById("participantsCount").value);

    document.getElementById("feeResult").innerHTML =
        "Total cost: €" + (price * participants).toFixed(2);
}

// 17. Calculate 15% discount
function calculateDiscount() {
    let price = Number(document.getElementById("fee").value);
    let discount = price * 0.15;

    document.getElementById("feeResult").innerHTML =
        "Discount: €" + discount.toFixed(2) +
        "<br>Final fee: €" + (price - discount).toFixed(2);
}

// 18. Check registration capacity
function checkCapacity() {
    let capacity = Number(document.getElementById("capacity").value);
    let registered = Number(document.getElementById("registered").value);

    if (registered >= capacity) {
        document.getElementById("capacityResult").innerHTML =
            "Registration capacity reached!";
    } else {
        document.getElementById("capacityResult").innerHTML =
            "Available seats: " + (capacity - registered);
    }
}

// 19. Calculate average registration fee
function calculateAverage() {
    let total = fees.reduce((sum, fee) => sum + fee, 0);
    let average = fees.length ? total / fees.length : 0;

    document.getElementById("averageResult").innerHTML =
        "Average registration fee: €" + average.toFixed(2);
}

// 20. Validate mobile number
function validateMobile() {
    let mobile = prompt("Enter your 10-digit mobile number");

    if (/^\d{10}$/.test(mobile || "")) {
        alert("Valid mobile number");
    } else {
        alert("Invalid mobile number. Enter exactly 10 digits.");
    }
}

// 21. Compare two values
function compareValues() {
    let a = prompt("Enter first value");
    let b = prompt("Enter second value");

    if (a === null || b === null) return;

    if (a.trim() !== "" && b.trim() !== "" &&
        !isNaN(a) && !isNaN(b)) {

        let x = Number(a);
        let y = Number(b);

        alert(
            "Addition: " + (x + y) +
            "\nSubtraction: " + (x - y) +
            "\nMultiplication: " + (x * y) +
            "\nDivision: " + (y === 0 ? "Cannot divide by zero" : x / y)
        );

    } else {
        alert("Concatenation: " + a + b);
    }
}

// 22. Validate participant ID
function validateID() {
    let id = prompt("Enter participant ID");

    if (/^\d+$/.test(id || "")) {
        alert("Valid ID");
    } else {
        alert("ID must contain numbers only");
    }
}

// 23. Validate email
function validateEmail() {
    let email = document.getElementById("emailCheck").value;
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    document.getElementById("validationResult").innerHTML =
        pattern.test(email) ? "Valid email address" : "Invalid email address";
}

// 24, 25 and 26. Registration form and participant table
let participants = [];

document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("participantName").value.trim();
    let email = document.getElementById("participantEmail").value.trim();
    let mobile = document.getElementById("participantMobile").value.trim();
    let category = document.getElementById("eventCategory").value;
    let date = document.getElementById("registrationDate").value;

    if (!/^\d{10}$/.test(mobile)) {
        alert("Mobile number must contain exactly 10 digits");
        return;
    }

    let participant = {
        name: name,
        email: email,
        mobile: mobile,
        category: category,
        date: date
    };

    participants.push(participant);

    let row = document.createElement("tr");

    [name, email, mobile, category, date].forEach(value => {
        let cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    document.getElementById("participantTable").appendChild(row);

    document.getElementById("totalParticipants").innerHTML =
        participants.length;

    alert("Registration successful!");

    document.getElementById("registrationForm").reset();
});

// 27. Create an event object
let universityEvent = {
    name: "Music Festival",
    date: "20 December 2026",
    location: "University Hall",
    seats: 100
};

// 28. Display event object properties
document.getElementById("eventInformation").innerHTML =
    "<h3>" + universityEvent.name + "</h3>" +
    "<p>Date: " + universityEvent.date + "</p>" +
    "<p>Location: " + universityEvent.location + "</p>" +
    "<p>Available seats: " + universityEvent.seats + "</p>";

// 29. Countdown timer
let seconds = 60;
let timerInterval = null;

function updateTimer() {
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = seconds % 60;

    document.getElementById("timer").innerHTML =
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null || seconds === 0) return;

    timerInterval = setInterval(function() {
        seconds--;
        updateTimer();

        if (seconds <= 0) {
            pauseTimer();
            alert("Countdown finished!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    seconds = 60;
    updateTimer();
}

// 30. Double-click event card to change background
document.getElementById("eventCard").ondblclick = function() {
    this.style.backgroundColor =
        this.style.backgroundColor === "lightyellow"
        ? "#eef4ff"
        : "lightyellow";
};

// Initial timer display
updateTimer();
