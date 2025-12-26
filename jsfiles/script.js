// Handle section visibility
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("visible"));
  document.getElementById(id).classList.add("visible");
}

// Store donations
const donations = [];

// Handle donor form submission
document.getElementById("donorForm").addEventListener("submit", e => {
  e.preventDefault();

  const foodName = document.getElementById("foodName").value;
  const quantity = document.getElementById("quantity").value;
  const location = document.getElementById("location").value;

  const newDonation = { foodName, quantity, location };
  donations.push(newDonation);

  displayDonations();
  e.target.reset();
});

// Display donations for donor and recipient
function displayDonations() {
  const donorList = document.getElementById("donorList");
  const availableFood = document.getElementById("availableFood");
  const adminPanel = document.getElementById("adminPanel");

  donorList.innerHTML = "";
  availableFood.innerHTML = "";
  adminPanel.innerHTML = "";

  donations.forEach((item, index) => {
    donorList.innerHTML += `<p>🍲 ${item.foodName} - ${item.quantity} kg @ ${item.location}</p>`;
    availableFood.innerHTML += `<p>✅ ${item.foodName} (${item.quantity} kg) available at ${item.location}</p>`;
    adminPanel.innerHTML += `<p>🔹 ${index + 1}. ${item.foodName} (${item.quantity} kg) - ${item.location}</p>`;
  });

  drawChart();
}

// Basic data chart (donation trend)
function drawChart() {
  const ctx = document.getElementById("chart").getContext("2d");
  const foodNames = donations.map(d => d.foodName);
  const quantities = donations.map(d => d.quantity);

  if (window.donationChart) window.donationChart.destroy();

  window.donationChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: foodNames,
      datasets: [
        {
          label: "Food Quantity Donated (kg)",
          data: quantities,
          backgroundColor: "rgba(76, 175, 80, 0.5)",
          borderColor: "#4caf50",
          borderWidth: 1,
        },
      ],
    },
    options: {
      scales: {
        y: { beginAtZero: true },
      },
    },
  });
}
