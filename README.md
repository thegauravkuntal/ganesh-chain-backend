# Ganesh Chain Machine — Backend API

Express 5 + MongoDB API for the Ganesh Chain Machine website demo. Handles website
enquiries and provides a simple item CRUD module for development/testing.

## Tech stack

- Node.js + Express 5
- MongoDB + Mongoose 9
- CORS, dotenv, morgan
- Nodemon (development)

## Quick start

```bash
npm install
npm run dev
```

Runs on **http://localhost:5000**.

```bash
npm start   # production mode
```

MongoDB must be running locally (or provide an Atlas connection string in `.env`).

## Environment variables

Copy `.env.example` to `.env` and adjust:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/chain-machine
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas:

```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/chain-machine?retryWrites=true&w=majority
```

`CLIENT_URL` is used for CORS. Set it to the deployed frontend URL in production.

## API endpoints

### Health

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Server status |

### Enquiries (website forms)

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/enquiries` | Create an enquiry (public) |
| GET | `/api/enquiries` | List enquiries — optional `?status=new` |
| GET | `/api/enquiries/:id` | Get one enquiry |
| PUT | `/api/enquiries/:id` | Update status / message / product |
| DELETE | `/api/enquiries/:id` | Delete an enquiry |

Example `POST /api/enquiries` body:

```json
{
  "name": "Rajesh Patel",
  "phone": "+91 98765 43210",
  "email": "rajesh@example.com",
  "product": "Automatic Chain Making Machine",
  "message": "Please share pricing for 2 units and delivery timeline."
}
```

### Items (development CRUD)

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/items` | List items |
| GET | `/api/items/:id` | Get one item |
| POST | `/api/items` | Create item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |

## Enquiry model

| Field | Type | Notes |
| --- | --- | --- |
| `name` | String | Required, max 100 |
| `phone` | String | Required, max 20 |
| `email` | String | Optional, max 120 |
| `product` | String | Optional, max 160 |
| `message` | String | Required, max 2000 |
| `status` | String | `new` / `contacted` / `quoted` / `closed` |
| `source` | String | Defaults to `website` |
| `createdAt` | Date | Auto timestamp |

## Project structure

```
backend/
  src/
    config/db.js                 MongoDB connection
    controllers/
      enquiry.controller.js      Enquiry logic
      item.controller.js         Item CRUD
    models/
      Enquiry.js
      Item.js
    routes/
      enquiry.routes.js
      item.routes.js
    server.js                    Express entry point
  .env
  .env.example
```

## Production notes

- The `GET`, `PUT` and `DELETE` enquiry endpoints are currently open for demo purposes.
  Add authentication (JWT/session) and role checks before going live.
- Add rate limiting and CAPTCHA/bot protection to the public `POST /api/enquiries` route.
- Email or WhatsApp notification on new enquiries can be added via a transactional email
  provider or WhatsApp Business API.
- Add a MongoDB Atlas IP allow-list entry for the production server.
- Use a process manager (PM2) or a platform like Render/Railway for deployment.
