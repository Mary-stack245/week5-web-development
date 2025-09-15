// =======================
// PART 1: Variables & Conditionals
// =======================
let userName = "Liz";
let userAge = 20;

// Conditional check
if (userAge >= 18) {
  console.log(userName + " is an adult.");
} else {
  console.log(userName + " is a minor.");
}

// =======================
// PART 2: Functions
// =======================

// Function 1: Greet user
function greetUser(name) {
  return "Welcome, " + name + "!";
}

// Function 2: Check age category
function checkAge(age) {
  if (age < 13) {
    return "You are a child.";
  } else if (age < 20) {
    return "You are a teenager.";
  } else {
    return "You are an adult.";
  }
}

// =======================
// PART 3: Loops
// =======================

// Example 1: For loop
function listNumbers() {
  let ul = document.getElementById("numberList");
  ul.innerHTML = ""; // clear previous list
  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = "Number " + i;
    ul.appendChild(li);
  }
}

// Example 2: While loop
function repeatMessage() {
  let count = 0;
  while (count < 3) {
    console.log("This is loop message #" + (count + 1));
    count++;
  }
}
repeatMessage(); // Call immediately to show in console

// =======================
// PART 4: DOM Interactions
// =======================

// Interaction 1: Change greeting text
document.getElementById("greeting").textContent = greetUser(userName);

// Interaction 2: Button click to check age
document.getElementById("checkAgeBtn").addEventListener("click", function() {
  alert(checkAge(userAge));
});

// Interaction 3: Button click to list numbers
document.getElementById("listNumbersBtn").addEventListener("click", function() {
  listNumbers();
});

// Interaction 4 (extra): Change background color
document.getElementById("changeColorBtn").addEventListener("click", function() {
  document.body.style.backgroundColor = 
    document.body.style.backgroundColor === "lightblue" ? "#f4f4f9" : "lightblue";
});
