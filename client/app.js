const filterForm = document.querySelector('#filter');
const createForm = document.querySelector('#create');
const editSection = document.querySelector('#edit-section');
const editForm = document.querySelector('#edit');
const ridesBody = document.querySelector('#rides');

let editId;

function showRides(rides) {
  ridesBody.replaceChildren();

  for (const ride of rides) {
    const row = ridesBody.insertRow();
    row.insertCell().textContent = ride.driver;
    row.insertCell().textContent = ride.area;
    row.insertCell().textContent = ride.time;
    row.insertCell().textContent = ride.seats;
    row.insertCell().textContent = ride.status;

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.addEventListener('click', () => openEditForm(ride));

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteRide(ride.id));

    row.insertCell().append(editButton, ' ', deleteButton);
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

function openEditForm(ride) {
  editId = ride.id;
  editForm.elements.driver.value = ride.driver;
  editForm.elements.area.value = ride.area;
  editForm.elements.time.value = ride.time;
  editForm.elements.seats.value = ride.seats;
  editSection.hidden = false;
}

async function updateRide() {
  const ride = Object.fromEntries(new FormData(editForm));
  ride.seats = Number(ride.seats);

  const response = await fetch(`/api/rides/${editId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ride),
  });

  if (response.ok) {
    editSection.hidden = true;
    loadRides();
  }
}

async function deleteRide(id) {
  const response = await fetch(`/api/rides/${id}`, { method: 'DELETE' });

  if (response.ok) {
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

editForm.addEventListener('submit', (event) => {
  event.preventDefault();
  updateRide();
});

loadRides();
