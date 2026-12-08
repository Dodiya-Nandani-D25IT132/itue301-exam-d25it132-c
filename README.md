<<<<<<< HEAD
# SwiftParcel Courier Booking & Tracking System

**Course:** ITUE301 — Advanced Web Development Frameworks  
**Practical Examination:** Set A  
**Project:** SwiftParcel Courier Booking & Tracking System

---

## 1. Project Overview

SwiftParcel is a courier booking and tracking web application developed using React, Express.js, Node.js and MongoDB.

The application allows customers to register, log in, book parcels, view their parcel details and cancel eligible bookings. Delivery agents can update parcel delivery statuses and manage hub operational status.

The system also implements JWT authentication, role-based authorization, MongoDB data validation, lazy loading, in-memory caching and asynchronous notification simulation.

### Main Features

- Customer registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based access for customers and delivery agents.
- Parcel booking and tracking.
- Automatic parcel charge calculation.
- Parcel cancellation.
- Delivery status updates.
- Hub management.
- Lazy loading of the Agent Panel.
- API response caching using node-cache.
- Asynchronous parcel notification using EventEmitter.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| React Router | Client-side routing |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modelling and validation |
| bcrypt | Password hashing |
| jsonwebtoken | JWT authentication |
| node-cache | In-memory caching |
| Node.js EventEmitter | Asynchronous event handling |
| JavaScript | Application programming language |
| CSS | User interface styling |

---

## 3. Project Folder Structure

```text
SwiftParcel/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NavBar.jsx
│   │   │   ├── ParcelCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── BookParcelPage.jsx
│   │   │   ├── MyParcelsPage.jsx
│   │   │   └── AgentPanel.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Hub.js
│   │   └── Parcel.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hubRoutes.js
│   │   └── parcelRoutes.js
│   │
│   ├── middleware/
│   │   ├── requestLogger.js
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   └── validateParcel.js
│   │
│   ├── events/
│   │   └── parcelEvents.js
│   │
│   ├── listeners/
│   │   └── notificationListener.js
│   │
│   ├── seed.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 4. Database Setup and MongoDB Configuration

SwiftParcel uses MongoDB as its database and Mongoose for schema definition, validation and database operations.

### Database Name

`swiftparcel`

### Collections

| Collection | Description |
|---|---|
| customers | Stores customer and agent account information |
| hubs | Stores courier hub details |
| parcels | Stores parcel booking and tracking information |

### Customer Collection

Contains:

- name
- email
- password
- phone
- role

The password is stored as a bcrypt hash, not as plain text.

### Hub Collection

Contains:

- name
- city
- pincode
- isOperational

### Parcel Collection

Contains:

- trackingId
- customerId
- originHubId
- destinationCity
- weightKg
- serviceType
- charge
- status

Mongoose timestamps are enabled to maintain `createdAt` and `updatedAt` fields.

A compound index is created on:

`{ customerId: 1, createdAt: -1 }`

### Seed Data

The seed script creates three initial hubs:

1. Ahmedabad West Hub
2. Anand Central Hub
3. Surat Ring Road Hub

One hub is initially marked as non-operational.

Run the seed script from the backend directory:

```powershell
npm run seed
```

---

## 5. Environment Variables

Environment variables are used to configure the backend and frontend.

### Backend: `backend/.env`

| Variable | Description |
|---|---|
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key used for JWT signing and verification |
| PORT | Backend server port |

Example:

```env
MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
JWT_SECRET=a3517198d363c702ce207fac8d5196b6f746e75128742f4fea7885105d5dab44
PORT=5000
```

### Frontend: `frontend/.env`

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API base URL |

Example:

```env
VITE_API_URL=http://localhost:5000
```

Use the provided `.env.example` files as templates.

**Security:** Actual `.env` files containing secrets must not be committed to GitHub.

---

## 6. Installation and Execution (Windows)

### Prerequisites

- Node.js and npm installed.
- MongoDB Community Server or MongoDB Atlas.
- Git installed.
- A web browser.

### Step 1: Start MongoDB

Ensure your MongoDB service is running.

For a local MongoDB installation, the connection string can be:

```text
mongodb://127.0.0.1:27017/swiftparcel
```

### Step 2: Configure Backend

Open PowerShell and navigate to the backend directory:

```powershell
cd backend
```

Create your environment file:

```powershell
copy .env.example .env
```

Update the values inside `.env`.

Install dependencies:

```powershell
npm install
```

Seed the initial hubs:

```powershell
npm run seed
```

Start the backend:

```powershell
npm start
```

Backend URL:

`http://localhost:5000`

### Step 3: Configure Frontend

Open another PowerShell window:

```powershell
cd frontend
```

Create the environment file:

```powershell
copy .env.example .env
```

Install dependencies:

```powershell
npm install
```

Start the frontend:

```powershell
npm run dev
```

Open the URL displayed by Vite, usually:

`http://localhost:5173`

### Production Build

To generate the frontend production build:

```powershell
npm run build
```

---

## 7. API Endpoints

**Base URL:**

`http://localhost:5000/api/v1`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /auth/register | Public | Register a customer |
| POST | /auth/login | Public | Authenticate a user |
| GET | /hubs | Public | Retrieve all hubs |
| PATCH | /hubs/:id | Agent | Update hub operational status |
| POST | /parcels | Customer | Book a parcel |
| GET | /parcels/my | Customer | Retrieve customer's parcels |
| PATCH | /parcels/:id/cancel | Parcel owner | Cancel an eligible parcel |
| PATCH | /parcels/:id/status | Agent | Update parcel delivery status |

### Middleware

The backend uses the following middleware:

- **requestLogger:** Logs incoming requests, response status and response time.
- **authGuard:** Verifies the JWT token.
- **authorize:** Checks whether the user has the required role.
- **validateParcel:** Validates parcel booking input.
- **404 handler:** Handles unknown routes.
- **Global error handler:** Handles application and database errors.

### Important HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request or validation error |
| 401 | Authentication required or invalid |
| 403 | Permission denied |
| 404 | Resource not found |
| 409 | Duplicate resource conflict |
| 500 | Internal server error |

---

## 8. Business Logic and Validation

### Parcel Charge Calculation

The parcel charge is calculated on the backend.

**Formula:**

Base charge = ₹50 + (₹20 × weight in kg)

For express service:

Final charge = Base charge × 1.5

The result is rounded to the nearest rupee.

**Example:**

For a 2 kg express parcel:

Base charge = 50 + (20 × 2)

Base charge = ₹90

Express charge = 90 × 1.5

**Final charge = ₹135**

The backend calculates the charge instead of trusting a charge value sent by the frontend.

### Parcel Status Flow

The permitted status progression is:

```text
booked
   |
   v
in-transit
   |
   v
out-for-delivery
   |
   v
delivered
```

A parcel can only move to the next permitted status.

### Cancellation Rule

- Only the parcel owner can cancel their parcel.
- Cancellation is allowed only when the current status is `booked`.
- A parcel with another status cannot be cancelled.

### Hub Operational Rule

A parcel cannot be booked from a hub that is marked as non-operational.

---

## 9. Richardson Maturity Model (Task 3)

This API reaches **Level 2 (Resources and HTTP Verbs)** of the Richardson Maturity Model.

The API models different application resources using separate resource URLs, such as:

- `/api/v1/hubs`
- `/api/v1/parcels`
- `/api/v1/auth`

It uses appropriate HTTP methods such as:

- GET for retrieving data.
- POST for creating resources.
- PATCH for updating resources.

It also uses standard HTTP status codes such as 200, 201, 400, 401, 403, 404, 409 and 500 to communicate request outcomes.

The API does not implement hypermedia controls, so it does not reach Level 3.

---

## 10. Lazy Loading and Bundle Size Comparison (Task 2)

The Agent Panel is loaded using `React.lazy()` and `Suspense`.

Lazy loading allows the application to load the Agent Panel separately instead of including it in the initial application bundle.

This helps reduce the initial JavaScript bundle size and loads the Agent Panel when the corresponding route is accessed.

### Implementation

The application uses:

- `React.lazy()` to load the Agent Panel component.
- `Suspense` to display a fallback while the component loads.
- A separate JavaScript chunk generated during the production build.

### Bundle Size Comparison

Record the actual values from the production build output.

| Build Variant | Main JS Bundle Size | Separate AgentPanel Chunk |
|---|---:|---|
| Before React.lazy | [Enter actual size] | No |
| After React.lazy | [Enter actual size] | Yes |

**Separate AgentPanel chunk size:** [Enter actual size]

**Observation:** [Write a short comparison based on your actual measurements.]

---

## 11. Cache Performance (Task 5)

The application uses `node-cache` to cache the GET `/api/v1/hubs` response.

### Cache Configuration

- Cache library: node-cache
- Cache duration: 60 seconds
- Cache key: `hubs:all` (if this is the key used in your implementation)
- Cache status header: `X-Cache`

### Cache Behaviour

**Cache MISS:**

When the requested data is not available in the cache, the backend retrieves it from MongoDB and stores it in the cache.

Response header:

`X-Cache: MISS`

**Cache HIT:**

When the data is already available in the cache, the backend returns the cached response.

Response header:

`X-Cache: HIT`

### Cache Invalidation

When an agent updates a hub using:

`PATCH /api/v1/hubs/:id`

The relevant cache entry is deleted. The next GET request fetches updated data from MongoDB.

### Cache Response-Time Measurements

Record three genuine MISS and three genuine HIT measurements.

| Request | MISS Time (ms) | HIT Time (ms) |
|---|---:|---:|
| 1 | [Enter] | [Enter] |
| 2 | [Enter] | [Enter] |
| 3 | [Enter] | [Enter] |
| **Average** | **[Calculate]** | **[Calculate]** |

Average response time:

```text
Average = (Time 1 + Time 2 + Time 3) / 3
```

### Observation

[Compare your measured average MISS and HIT response times. Explain whether the cached requests were faster in your test.]

---

## 12. Asynchronous Notification Using EventEmitter (Task 5)

The application uses Node.js `EventEmitter` to handle parcel booking notifications asynchronously.

### Working

1. A customer books a parcel.
2. The parcel is saved successfully in MongoDB.
3. The backend emits a `parcel-booked` event.
4. The notification listener receives the event.
5. The listener simulates sending an SMS notification with a 2-second delay.
6. The notification process logs its start and completion timestamps.

### Event Details

Event name:

`parcel-booked`

The event carries parcel information such as:

- Tracking ID
- Destination city
- Customer email

### Console Evidence

The backend logs:

```text
[NOTIFY] start ...
[POST] /api/v1/parcels 201 ...
[NOTIFY] done ...
```

The important observation is that the API responds successfully without waiting for the simulated notification process to finish.

---

## 13. Scaling Analysis (Task 5)

When the application runs with three backend instances behind a load balancer, the current in-memory caching and event handling approach has limitations.

### node-cache Limitation

Each backend instance maintains its own separate in-memory cache.

For example, if one instance updates a hub and invalidates its local cache, the other instances may still contain old cached data.

### EventEmitter Limitation

The Node.js EventEmitter works within the current Node.js process. It does not automatically communicate events between different backend instances.

If an instance crashes, its in-process notification work may be interrupted.

### Proposed Improvements

To improve the system for distributed deployment:

1. Replace local `node-cache` with Redis for shared caching.
2. Replace in-process event handling with a distributed message broker such as RabbitMQ, Kafka or Redis Streams.
3. Keep backend services stateless where possible.
4. Use a load balancer to distribute incoming requests across backend instances.

These improvements would help the application support multiple backend instances more reliably.

---

## 14. Evidence Collection for Practical Examination

The following screenshots demonstrate the major application features and practical requirements.

| No. | Evidence | Description |
|---|---|---|
| 1 | My Parcels page | Parcel cards, status badges and status filter |
| 2 | Parcel booking API | POST `/api/v1/parcels` returning 201 |
| 3 | Validation or conflict error | 400 or 409 response |
| 4 | Production build | Main bundle and separate AgentPanel chunk |
| 5 | Network tab | AgentPanel chunk loading when the route is opened |
| 6 | Cache MISS and HIT | Response headers showing both cache states |
| 7 | Asynchronous notification | Backend logs showing API response before notification completion |
| 8 | MongoDB Compass | Saved parcel document in the parcels collection |

### Screenshot Guidelines

- Use genuine screenshots from the running application.
- Ensure the API endpoint and response status are visible in API testing screenshots.
- Ensure the cache response header is visible.
- Ensure the backend logs show the correct notification sequence.
- Avoid exposing passwords, JWT tokens or database credentials.

---

## 15. Requirement-to-File Checklist

| Requirement | Relevant Files |
|---|---|
| React pages and components | `frontend/src/pages/`, `frontend/src/components/` |
| ParcelCard component | `frontend/src/components/ParcelCard.jsx` |
| Authentication context | `frontend/src/context/AuthContext.jsx` |
| Client-side routing | `frontend/src/App.jsx` |
| Protected routes | `frontend/src/components/ProtectedRoute.jsx` |
| Parcel booking and charge calculation | `frontend/src/pages/BookParcelPage.jsx` |
| Parcel listing and filtering | `frontend/src/pages/MyParcelsPage.jsx` |
| Lazy-loaded Agent Panel | `frontend/src/App.jsx`, `frontend/src/pages/AgentPanel.jsx` |
| Customer model | `backend/models/Customer.js` |
| Hub model | `backend/models/Hub.js` |
| Parcel model | `backend/models/Parcel.js` |
| Authentication routes | `backend/routes/authRoutes.js` |
| Hub routes and caching | `backend/routes/hubRoutes.js` |
| Parcel routes | `backend/routes/parcelRoutes.js` |
| Request logging | `backend/middleware/requestLogger.js` |
| Authentication middleware | `backend/middleware/authGuard.js` |
| Role authorization | `backend/middleware/authorize.js` |
| Parcel validation | `backend/middleware/validateParcel.js` |
| Event handling | `backend/events/parcelEvents.js` |
| Notification listener | `backend/listeners/notificationListener.js` |
| MongoDB seeding | `backend/seed.js` |
| Backend startup | `backend/server.js` |

---

## 16. Conclusion

SwiftParcel demonstrates the development of a full-stack courier booking and tracking application using React, Express.js, Node.js and MongoDB.

The project implements customer authentication, role-based authorization, parcel management, REST APIs, database validation, lazy loading, caching and asynchronous event handling.

It demonstrates how frontend and backend technologies can be integrated to develop a practical courier management system.

---

**Project:** SwiftParcel Courier Booking & Tracking System  
**Subject:** ITUE301 — Advanced Web Development Frameworks  
**Practical Examination:** Set A
=======
"# itue301-exam-d25it132-c" 
>>>>>>> 904b6285bee248fa148089c456ec9314f5494ebf
