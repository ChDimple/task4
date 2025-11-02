// --- To-Do List ---
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (task === "") return;
  const li = document.createElement("li");
  li.textContent = task;
  const delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.onclick = () => li.remove();
  li.appendChild(delBtn);
  taskList.appendChild(li);
  taskInput.value = "";
});

// --- Product Listing ---
const products = [
  { name: "Laptop", price: 500 },
  { name: "Headphones", price: 50 },
  { name: "Smartphone", price: 300 },
  { name: "Watch", price: 150 },
];

const productContainer = document.getElementById("products");
const sortSelect = document.getElementById("sort");

function displayProducts(items) {
  productContainer.innerHTML = "";
  items.forEach((p) => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `<h4>${p.name}</h4><p>$${p.price}</p>`;
    productContainer.appendChild(card);
  });
}

displayProducts(products);

sortSelect.addEventListener("change", () => {
  let sorted = [...products];
  if (sortSelect.value === "price") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "name") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  displayProducts(sorted);
});

// --- Contact Form ---
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for reaching out!");
  e.target.reset();
});
