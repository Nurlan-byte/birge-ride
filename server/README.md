# Birge Ride

Carpooling for students: post a ride to campus, find one by area and time, and book a seat.

Team: Nurlan Yussupov, Adilzhan Kuandykov, Assylzhan Amangeldi.

## Install and run

Node.js 22.9 or newer is required. From the root of the repository:

```
cd server
npm ci
npm run dev
```

The server and the client page open at http://localhost:3000.

`npm run dev` restarts the server on every save, `npm start` runs it without watching.

The port comes from the `PORT` variable, 3000 by default. To change it, copy `.env.example` to `.env` and edit the value.

Rides are kept in memory, so a restart brings back the three sample rides.

## Endpoints

| Method | Path | Request body | Success | Errors |
|---|---|---|---|---|
| GET | `/api/health` | none | 200 | none |
| GET | `/api/rides` | none | 200 | 400 |
| GET | `/api/rides/:id` | none | 200 | 400, 404 |
| POST | `/api/rides` | `driver`, `area`, `time`, `seats` | 201 | 400 |
| PATCH | `/api/rides/:id` | at least one of `driver`, `area`, `time`, `seats` | 200 | 400, 404 |
| DELETE | `/api/rides/:id` | none | 204 | 400, 404 |
| POST | `/api/rides/:id/book` | none | 200 | 400, 404 |

- `GET /api/rides` accepts two optional filters: `area` finds rides from that area, `time` finds rides at that time or later. Example: `/api/rides?area=Saryarka&time=08:00`.
- `driver` and `area` are non-empty strings, `time` is a string in HH:MM format.
- `seats` is an integer from 1 to 8 in POST and from 0 to 8 in PATCH.
- Booking takes one seat. A ride with no seats left gets the status `closed`, and booking it returns 400.

Errors are JSON with a `message` field, for example `{"message":"Ride not found"}`. An unknown route returns 404, invalid JSON returns 400, and an unexpected error returns 500.

## Folder structure

```
client/             page that works with the API
server/             Express server, its package.json and settings
  src/              server code
    app.js          builds the app and connects middleware and routes
    server.js       starts the app on the port
    routes/         connects URLs to controllers
    controllers/    checks the input and sends responses
    models/         the rides array and the functions that use it
    middleware/     logger, ride id check, 404 and error handlers
```

## Example request

```
curl http://localhost:3000/api/rides/1
```

Response, status 200:

```json
{"id":1,"driver":"Dias","area":"Saryarka","time":"07:40","seats":3,"status":"open"}
```
