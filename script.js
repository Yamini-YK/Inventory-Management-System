document.addEventListener("DOMContentLoaded", () => {
  initializeSampleData();  // Add sample data only once
  displayProducts();
  document.getElementById("addBtn").addEventListener("click", addOrUpdateProduct);
  document.getElementById("searchBox").addEventListener("keyup", filterProducts);
});

/* ---------- Initialize Sample Data (Only on First Load) ---------- */
function initializeSampleData() {
  if (localStorage.getItem("inventory")) return; // Already has data

  const sampleProducts = [
    {
      name: "Wireless Mouse",
      brand: "Logitech",
      category: "Electronics",
      supplier: "Tech Distributors Ltd",
      location: "Warehouse A - Shelf 12",
      qty: "150",
      price: "1299.00"
    },
    {
      name: "Organic Green Tea",
      brand: "Tata Tea",
      category: "Beverages",
      supplier: "GreenLeaf Suppliers",
      location: "Warehouse B - Aisle 3",
      qty: "80",
      price: "299.00"
    },
    {
      name: "Yoga Mat Pro",
      brand: "Liforme",
      category: "Fitness",
      supplier: "SportsGear Inc",
      location: "Warehouse C - Rack 5",
      qty: "45",
      price: "4599.00"
    },
    {
      name: "LED Desk Lamp",
      brand: "Philips",
      category: "Home & Lighting",
      supplier: "BrightLights Co",
      location: "Warehouse A - Shelf 8",
      qty: "120",
      price: "1899.00"
    },
    {
      name: "Almond Butter 500g",
      brand: "Bagrry's",
      category: "Food & Grocery",
      supplier: "NutriFoods Pvt Ltd",
      location: "Warehouse B - Aisle 7",
      qty: "200",
      price: "649.00"
    }
  ];

  localStorage.setItem("inventory", JSON.stringify(sampleProducts));
}

/* ---------- LocalStorage ---------- */
function getProducts() {
  return JSON.parse(localStorage.getItem("inventory")) || [];
}
function saveProducts(products) {
  localStorage.setItem("inventory", JSON.stringify(products));
}

/* ---------- Add / Update Product ---------- */
function addOrUpdateProduct() {
  const fields = {
    name: document.getElementById("productName").value.trim(),
    brand: document.getElementById("productBrand").value.trim(),
    category: document.getElementById("productCategory").value.trim(),
    supplier: document.getElementById("productSupplier").value.trim(),
    location: document.getElementById("productLocation").value.trim(),
    qty: document.getElementById("productQty").value.trim(),
    price: document.getElementById("productPrice").value.trim()
  };

  // Validate
  for (const key in fields) {
    if (!fields[key] && fields[key] !== "0") {
      alert("Please fill all fields.");
      return;
    }
  }

  const products = getProducts();
  const editingIndex = document.getElementById("addBtn").dataset.index;

  if (editingIndex !== undefined && editingIndex !== "") {
    // UPDATE
    products[editingIndex] = fields;
    resetAddButton();
  } else {
    // ADD - Prevent duplicate
    const exists = products.some(p =>
      p.name.toLowerCase() === fields.name.toLowerCase() &&
      p.brand.toLowerCase() === fields.brand.toLowerCase() &&
      p.category.toLowerCase() === fields.category.toLowerCase()
    );
    if (exists) {
      alert("This product already exists!");
      return;
    }
    products.push(fields);
  }

  saveProducts(products);
  displayProducts();
  clearForm();
}

/* ---------- Display Products ---------- */
function displayProducts() {
  const tbody = document.querySelector("#inventoryTable tbody");
  tbody.innerHTML = "";
  const products = getProducts();

  products.forEach((p, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${p.name}</strong></td>
      <td>${p.brand}</td>
      <td>${p.category}</td>
      <td>${p.supplier}</td>
      <td>${p.location}</td>
      <td><strong>${p.qty}</strong></td>
      <td><strong>₹${parseFloat(p.price).toFixed(2)}</strong></td>
      <td>
        <button class="action-btn" onclick="editProduct(${i})">Edit</button>
        <button class="action-btn delete-btn" onclick="deleteProduct(${i})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

/* ---------- Edit Product ---------- */
function editProduct(index) {
  const p = getProducts()[index];

  document.getElementById("productName").value = p.name;
  document.getElementById("productBrand").value = p.brand;
  document.getElementById("productCategory").value = p.category;
  document.getElementById("productSupplier").value = p.supplier;
  document.getElementById("productLocation").value = p.location;
  document.getElementById("productQty").value = p.qty;
  document.getElementById("productPrice").value = p.price;

  const btn = document.getElementById("addBtn");
  btn.textContent = "Update Product";
  btn.classList.remove("add-mode");
  btn.classList.add("update-mode");
  btn.dataset.index = index;
}

/* ---------- Delete Product ---------- */
function deleteProduct(index) {
  if (confirm("Are you sure you want to delete this product?")) {
    const products = getProducts();
    products.splice(index, 1);
    saveProducts(products);
    displayProducts();
  }
}

/* ---------- Form Helpers ---------- */
function clearForm() {
  document.querySelectorAll(".form-container input").forEach(i => i.value = "");
  resetAddButton();
}
function resetAddButton() {
  const btn = document.getElementById("addBtn");
  btn.textContent = "Add Product";
  btn.classList.remove("update-mode");
  btn.classList.add("add-mode");
  delete btn.dataset.index;
}

/* ---------- Search ---------- */
function filterProducts() {
  const term = document.getElementById("searchBox").value.toLowerCase();
  const rows = document.querySelectorAll("#inventoryTable tbody tr");

  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    row.style.display = text.includes(term) ? "" : "none";
  });
}