console.log("Hello World!");
let num = 1 + 1;
num = 15;
console.log(num);
let name = "Julius";
console.log(name);
const pi = 3.141;
console.log(pi);

// Data structure

// Array
const shoppingList = ["Egg", "Melk", "Brød", "Smør"];

console.log(shoppingList[0]);
console.log(shoppingList.length);

// for loop example

for (let counter = 0; counter < shoppingList.length; counter++) {
  console.log(shoppingList[counter]);
}

// Display shopping list on the page
document.addEventListener("DOMContentLoaded", () => {
  const listContainer = document.getElementById("shopping-list");

  for (let i = 0; i < shoppingList.length; i++) {
    const li = document.createElement("li");
    li.textContent = shoppingList[i];
    listContainer.appendChild(li);
  }
});

// Object data structure
const person = {
  name: "Julius",
  age: 44,
  hobbies: ["programming", "gaming", "cooking"],
};

const Julius = person;
Julius.name = "Julius";
Julius.age = 44;
Julius.hobbies = ["programming", "gaming", "cooking"];

console.log(Julius);
