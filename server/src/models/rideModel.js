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

export function findAll() {
  return rides;
}

export function findById(id) {
  return rides.find((ride) => ride.id === id);
}
