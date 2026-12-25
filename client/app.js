const filterForm = document.querySelector('#filter');
const createForm = document.querySelector('#create');
const ridesBody = document.querySelector('#rides');

function showRides(rides) {
  ridesBody.replaceChildren();

  for (const ride of rides) {
    const row = ridesBody.insertRow();
    row.insertCell().textContent = ride.driver;
    row.insertCell().textContent = ride.area;
    row.insertCell().textContent = ride.time;
    row.insertCell().textContent = ride.seats;
    row.insertCell().textContent = ride.status;
  }
}

async function loadRides() {
  const filter = new URLSearchParams(new FormData(filterForm));
  const response = await fetch(`/api/rides?${filter}`);
  const rides = await response.json();
  showRides(rides);
}

async function createRide() {
  const ride = Object.fromEntries(new FormData(createForm));
  ride.seats = Number(ride.seats);

  const response = await fetch('/api/rides', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ride),
  });

  if (response.ok) {
    createForm.reset();
    loadRides();
  }
}

filterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  loadRides();
});

createForm.addEventListener('submit', (event) => {
  event.preventDefault();
  createRide();
});

loadRides();
