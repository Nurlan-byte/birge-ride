const rides = [
  {
    id: 1,
    driver: 'Dias',
    area: 'Saryarka',
    time: '07:40',
    seats: 3,
    status: 'open',
  },
  {
    id: 2,
    driver: 'Aruzhan',
    area: 'Almaty',
    time: '08:15',
    seats: 2,
    status: 'open',
  },
  {
    id: 3,
    driver: 'Timur',
    area: 'Saryarka',
    time: '09:30',
    seats: 0,
    status: 'closed',
  },
];

let nextId = 4;

export function findAll({ area, time } = {}) {
  return rides.filter((ride) => {
    if (area && ride.area.toLowerCase() !== area.toLowerCase()) {
      return false;
    }
    // HH:MM strings compare in clock order
    if (time && ride.time < time) {
      return false;
    }
    return true;
  });
}

export function findById(id) {
  return rides.find((ride) => ride.id === id);
}

export function create({ driver, area, time, seats }) {
  const ride = { id: nextId, driver, area, time, seats, status: 'open' };
  nextId += 1;
  rides.push(ride);
  return ride;
}

export function update(id, { driver, area, time, seats }) {
  const ride = findById(id);

  if (!ride) {
    return undefined;
  }

  if (driver !== undefined) {
    ride.driver = driver;
  }
  if (area !== undefined) {
    ride.area = area;
  }
  if (time !== undefined) {
    ride.time = time;
  }
  if (seats !== undefined) {
    ride.seats = seats;
    ride.status = seats > 0 ? 'open' : 'closed';
  }

  return ride;
}

export function remove(id) {
  const index = rides.findIndex((ride) => ride.id === id);

  if (index === -1) {
    return false;
  }

  rides.splice(index, 1);
  return true;
}
