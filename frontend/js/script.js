// ================= LOGIN =================
function login() {
  let username = document.querySelector("input[type='text']").value;
  let password = document.querySelector("input[type='password']").value;

  fetch("http://127.0.0.1:5000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username: username,
      password: password
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "success") {
      localStorage.setItem("role", data.role);

      if (data.role === "admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "worker.html";
      }
    } else {
      alert("Invalid login ❌");
    }
  });
}

// ================= LOGOUT =================
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

// ================= AUTO PRICE =================
function autoCalcPrice() {
  const PRODUCT_PRICES = {
    "Paracetamol": 10,
    "Dolo 650": 15,
    "Crocin": 12,
    "Azithromycin 500mg": 70,
    "Pantocid DSR": 120,
    "Cetirizine": 20,
    "Allegra 120mg": 160,
    "Calpol 500mg": 15,
    "Monocef-O 200mg": 150,
    "Ascoril LS Syrup": 100,
    "Vicks Action 500": 35,
    "Volini Gel": 90,
    "Combiflam": 35,
    "Digene": 25,
    "Ecosprin 75": 10,
    "Amoxicillin 250mg": 40,
    "Telmisartan 40mg": 55,
    "Amlodipine 5mg": 18,
    "Metformin 500mg": 22,
    "Atorvastatin 10mg": 45,
    "Omeprazole 20mg": 30,
    "Domperidone 10mg": 15,
    "Ibuprofen 400mg": 20,
    "Aspirin 75mg": 12,
    "Levocetirizine 5mg": 25,
    "Vitamin C (Limcee)": 23,
    "Becosules Capsule": 45,
    "Zincovit Tablet": 105,
    "Shelcal 500": 110,
    "Benadryl Syrup": 115,
    "Gaviscon Syrup": 140,
    "Ondansetron 4mg": 40,
    "Loperamide 2mg": 20,
    "Metronidazole 400mg": 18,
    "Ciprofloxacin 500mg": 35
  };

  let product = document.getElementById("product").value;
  let quantity = parseFloat(document.getElementById("quantity").value) || 0;
  let priceInput = document.getElementById("price");

  let unitPrice = PRODUCT_PRICES[product] || 0;
  priceInput.value = quantity * unitPrice;
}

// ================= STAGING BILL =================
let currentBill = [];

function removeFromBill(index) {
  currentBill.splice(index, 1);
  renderBill();
}

function addToBill() {
  let product = document.getElementById("product").value;
  let quantity = parseFloat(document.getElementById("quantity").value);
  let price = parseFloat(document.getElementById("price").value);

  if (!quantity || quantity <= 0) {
    alert("Please enter a valid quantity.");
    return;
  }

  if (price === 0 || isNaN(price)) {
    alert("Please select a valid medicine from the search list.");
    return;
  }

  currentBill.push({ product, quantity, price });
  renderBill();

  // Clear inputs
  document.getElementById("product").value = "";
  document.getElementById("quantity").value = "";
  document.getElementById("price").value = "";
}

function renderBill() {
  let tbody = document.getElementById("billTableBody");
  tbody.innerHTML = "";
  let total = 0;

  currentBill.forEach((item, index) => {
    total += item.price;
    tbody.innerHTML += `
      <tr>
        <td>${item.product}</td>
        <td>${item.quantity}</td>
        <td>Rs. ${item.price}</td>
        <td>
          <button onclick="removeFromBill(${index})" style="background: transparent; color: #dc3545; border: 1px solid #dc3545; padding: 6px 12px; border-radius: 4px; cursor: pointer; display: flex; align-items: center; justify-content: center;" title="Remove Item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
              <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
            </svg>
          </button>
        </td>
      </tr>
    `;
  });

  document.getElementById("grandTotal").innerText = `Rs. ${total}`;
  document.getElementById("currentBillSection").style.display = currentBill.length > 0 ? "block" : "none";
}

function submitBill() {
  if (currentBill.length === 0) return;

  fetch("http://127.0.0.1:5000/worker/add-bill", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ items: currentBill })
  })
  .then(res => {
    if (!res.ok) throw new Error("Server error");
    return res.json();
  })
  .then(data => {
    if (data.status === "success") {
      alert("Bill Submitted Successfully ✅");
      currentBill = [];
      renderBill();
      loadSales();
    }
  })
  .catch(err => {
    console.error("Fetch Error:", err);
    alert("Failed to save bill.");
  });
}

// ================= DOWNLOAD OPTIONS =================
function downloadCSV() {
  if (currentBill.length === 0) {
    alert("No items in bill to download.");
    return;
  }

  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += "Product,Quantity,Price(Rs)\n";

  let total = 0;
  currentBill.forEach(item => {
    total += item.price;
    csvContent += `"${item.product}",${item.quantity},${item.price}\n`;
  });

  csvContent += `\nTotal,,Rs. ${total}\n`;

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `bill_${new Date().getTime()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function printBill() {
  if (currentBill.length === 0) {
    alert("No items in bill to print.");
    return;
  }

  let printWindow = window.open('', '', 'height=600,width=800');
  let total = 0;
  
  let html = `
    <html>
      <head>
        <title>Medical Shop - Invoice</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          h2 { text-align: center; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
          th { background-color: #f2f2f2; }
          .total { font-weight: bold; text-align: right; }
        </style>
      </head>
      <body>
        <h2>Medical Shop Invoice</h2>
        <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleTimeString()}</p>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price (Rs.)</th>
            </tr>
          </thead>
          <tbody>
  `;

  currentBill.forEach(item => {
    total += item.price;
    html += `<tr><td>${item.product}</td><td>${item.quantity}</td><td>${item.price}</td></tr>`;
  });

  html += `
          </tbody>
          <tfoot>
            <tr>
              <td colspan="2" class="total">Grand Total:</td>
              <td><strong>Rs. ${total}</strong></td>
            </tr>
          </tfoot>
        </table>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 250);
}

// ================= LOAD WORKER SALES =================
function loadSales() {
  let tbody = document.getElementById("salesTableBody");
  if (!tbody) return;

  fetch("http://127.0.0.1:5000/worker/sales")
    .then(res => res.json())
    .then(data => {
      tbody.innerHTML = "";

      data.forEach((s, idx) => {
        tbody.innerHTML += `
          <tr>
            <td>${idx + 1}</td>
            <td>${s.product}</td>
            <td>${s.quantity}</td>
            <td>${s.date}</td>
            <td>${s.time}</td>
            <td>Rs. ${s.price}</td>
          </tr>
        `;
      });
    });
}

// ================= ADMIN REPORT =================
function loadAdminReport() {
  let dailyBody = document.getElementById("dailyBody");
  let monthlyBody = document.getElementById("monthlyBody");
  let yearlyBody = document.getElementById("yearlyBody");

  if (!dailyBody) return;

  fetch("http://127.0.0.1:5000/admin/report")
    .then(res => res.json())
    .then(data => {
      dailyBody.innerHTML = "";
      monthlyBody.innerHTML = "";
      yearlyBody.innerHTML = "";

      let monthlyData = {};
      let yearlyData = {};

      const ADMIN_PRODUCT_PRICES = {
        "Paracetamol": 10, "Dolo 650": 15, "Crocin": 12, "Azithromycin 500mg": 70,
        "Pantocid DSR": 120, "Cetirizine": 20, "Allegra 120mg": 160, "Calpol 500mg": 15,
        "Monocef-O 200mg": 150, "Ascoril LS Syrup": 100, "Vicks Action 500": 35,
        "Volini Gel": 90, "Combiflam": 35, "Digene": 25, "Ecosprin 75": 10,
        "Amoxicillin 250mg": 40, "Telmisartan 40mg": 55, "Amlodipine 5mg": 18,
        "Metformin 500mg": 22, "Atorvastatin 10mg": 45, "Omeprazole 20mg": 30,
        "Domperidone 10mg": 15, "Ibuprofen 400mg": 20, "Aspirin 75mg": 12,
        "Levocetirizine 5mg": 25, "Vitamin C (Limcee)": 23, "Becosules Capsule": 45,
        "Zincovit Tablet": 105, "Shelcal 500": 110, "Benadryl Syrup": 115,
        "Gaviscon Syrup": 140, "Ondansetron 4mg": 40, "Loperamide 2mg": 20,
        "Metronidazole 400mg": 18, "Ciprofloxacin 500mg": 35
      };

      const monthNames = [
        "January", "February", "March", "April", "May", "June", 
        "July", "August", "September", "October", "November", "December"
      ];

      data.forEach((s, idx) => {
        // Fallback to unit price extraction if the item is not mapped in our dict 
        let unitPrice = ADMIN_PRODUCT_PRICES[s.product] || ((s.price > s.quantity * 2) ? (s.price / s.quantity) : s.price) || 0;
        let total = s.quantity * unitPrice;

        // DAILY
        dailyBody.innerHTML += `
          <tr>
            <td>${idx + 1}</td>
            <td>${s.product}</td>
            <td>${s.quantity}</td>
            <td>${s.date}</td>
            <td>Rs. ${total}</td>
          </tr>
        `;

        let yearNum = parseInt(s.date.substring(0, 4));
        let monthNum = parseInt(s.date.substring(5, 7));
        
        let monthKey = `${monthNames[monthNum - 1]} ${yearNum}`; // e.g. "March 2026"
        let prod = s.product;
        let year = s.date.substring(0, 4);

        // MONTHLY (Grouped by Month then Product)
        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = {};
        }
        if (!monthlyData[monthKey][prod]) {
          monthlyData[monthKey][prod] = { sales: 0, revenue: 0 };
        }
        
        monthlyData[monthKey][prod].sales += s.quantity;
        monthlyData[monthKey][prod].revenue += total;

        // YEARLY (Grouped by Year then Product)
        if (!yearlyData[year]) {
          yearlyData[year] = {};
        }
        if (!yearlyData[year][prod]) {
          yearlyData[year][prod] = { sales: 0, revenue: 0 };
        }
        yearlyData[year][prod].sales += s.quantity;
        yearlyData[year][prod].revenue += total;
      });

      // RENDER MONTHLY
      for (let m in monthlyData) {
        let products = monthlyData[m];
        for (let p in products) {
          monthlyBody.innerHTML += `
            <tr>
              <td><strong>${m}</strong></td>
              <td>${p}</td>
              <td>${products[p].sales}</td>
              <td>Rs. ${products[p].revenue}</td>
            </tr>
          `;
        }
      }

      // RENDER YEARLY
      for (let y in yearlyData) {
        let products = yearlyData[y];
        for (let p in products) {
          yearlyBody.innerHTML += `
            <tr>
              <td><strong>${y}</strong></td>
              <td>${p}</td>
              <td>${products[p].sales}</td>
              <td>Rs. ${products[p].revenue}</td>
            </tr>
          `;
        }
      }
    });
}

// ================= PAGE LOAD =================
window.onload = () => {
    loadSales();
  if (window.location.pathname.includes("worker.html")) {
    loadSales();
  } else if (window.location.pathname.includes("admin.html")) {
    if (localStorage.getItem("role") !== "admin") {
      window.location.href = "index.html";
      return;
    }
    loadAdminReport();
  }
};
