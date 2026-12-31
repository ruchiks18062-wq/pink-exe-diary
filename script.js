const clock = document.getElementById("clock");

function updateClock() {
const now = new Date();
clock.textContent = now.toLocaleString();
}

updateClock();
setInterval(updateClock, 1000);

let entries = JSON.parse(localStorage.getItem("pinkDiaryEntries") || "[]");

const titleInput = document.getElementById("entryTitle");
const textInput = document.getElementById("entryText");
const entriesContainer = document.getElementById("entries");

function saveEntries() {
localStorage.setItem("pinkDiaryEntries", JSON.stringify(entries));
}

function displayEntries() {
entriesContainer.innerHTML = "";

entries.forEach((entry, index) => {
const card = document.createElement("article");
card.className = "entry-card";

const title = document.createElement("h3");
title.textContent = entry.title;

const content = document.createElement("p");
content.textContent = entry.text;

const date = document.createElement("small");
date.textContent = entry.date;

const editButton = document.createElement("button");
editButton.textContent = "Edit";
editButton.onclick = () => {
  titleInput.value = entry.title;
  textInput.value = entry.text;
  entries.splice(index, 1);
  saveEntries();
  displayEntries();
};

const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";
deleteButton.onclick = () => {
  entries.splice(index, 1);
  saveEntries();
  displayEntries();
};

card.append(title, content, date, editButton, deleteButton);
entriesContainer.appendChild(card);

});
}

document.getElementById("saveButton").addEventListener("click", () => {
const title = titleInput.value.trim();
const text = textInput.value.trim();

if (!title || !text) {
alert("Please write a title and your diary entry!");
return;
}

entries.unshift({
title,
text,
date: new Date().toLocaleString()
});

saveEntries();
displayEntries();

titleInput.value = "";
textInput.value = "";
});

displayEntries();
