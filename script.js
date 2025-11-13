// DOM elements
const visualArea = document.getElementById("visualArea");
const nodeValue = document.getElementById("nodeValue");

const addStart = document.getElementById("addStart");
const addEnd = document.getElementById("addEnd");
const removeStart = document.getElementById("removeStart");
const removeEnd = document.getElementById("removeEnd");
const reset = document.getElementById("reset");

// Linked list array representation
let linkedList = [];

function renderList() {
  visualArea.innerHTML = "";

  if (linkedList.length === 0) {
    const empty = document.createElement("p");
    empty.classList.add("empty-text");
    empty.textContent = "The Linked List is empty";
    visualArea.appendChild(empty);
    return;
  }

  linkedList.forEach((value, index) => {
    const node = document.createElement("div");
    node.classList.add("node");
    node.textContent = value;
    visualArea.appendChild(node);

    if (index < linkedList.length - 1) {
      const arrow = document.createElement("div");
      arrow.classList.add("arrow");
      visualArea.appendChild(arrow);
    }
  });
}

// Add at start
addStart.addEventListener("click", () => {
  const val = nodeValue.value.trim();
  if (val === "") return alert("Please enter a value!");
  linkedList.unshift(val);
  nodeValue.value = "";
  renderList();
});

// Add at end
addEnd.addEventListener("click", () => {
  const val = nodeValue.value.trim();
  if (val === "") return alert("Please enter a value!");
  linkedList.push(val);
  nodeValue.value = "";
  renderList();
});

// Remove from start
removeStart.addEventListener("click", () => {
  if (linkedList.length === 0) return alert("List is empty!");
  linkedList.shift();
  renderList();
});

// Remove from end
removeEnd.addEventListener("click", () => {
  if (linkedList.length === 0) return alert("List is empty!");
  linkedList.pop();
  renderList();
});

// Reset
reset.addEventListener("click", () => {
  linkedList = [];
  renderList();
});

// Initial render
renderList();
