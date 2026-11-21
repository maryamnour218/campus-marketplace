# QueueEase – Smart Queue Management System

**Course:** Electronic Business Development (BINF 503) · Winter 2026  
**Instructor:** Dr. Nourhan Hamdi  
**Teaching Assistants:** Mr. Nour Gaser, Mr. Omar Alaa, Ms. Mariam Khalid, Mr. Younes Zied, Mr. Mahmoud Hani

## 1. Team

| Name | Student ID | Tutorial group | GitHub username |
|---|---|---|---|
| Habiba Mohamed | 16001614 | T6 | habiba67-beep |
| Judy Haytham | 16007123 | T6 | judyhaytham3-lab |
| Logien Mohamed | 16005380 | T6 | logiensoliman-coder |
| Celine Nour | 16008417 | T1 | celinenouraboelkhair-ops |
| Mariam Nour | 16009327 | T2 | maryamnour218 |
| Habiba Hammad | 16005303 | T2 | habiba-hammad |

## 2. The idea

QueueEase is a web application designed to help businesses manage customer queues and reduce waiting times. It can be used by clinics, salons, banks, and customer service centers. Customers can register, select an available service, join its queue, receive a ticket number, and track their ticket status. Employees can manage queues, call the next waiting customer, and update customer statuses. The application aims to make queue management more organized and improve the customer waiting experience.

## 3. Features

### 3.1 The full product

- User registration and login.
- Different access permissions for customers and employees.
- Viewing available services.
- Joining a queue and receiving a ticket number.
- Viewing current ticket status and queue position.
- Cancelling queue tickets.
- Employee dashboard for managing queues.
- Calling the next waiting customer.
- Updating ticket statuses.
- Adding, editing, and deleting services.
- Viewing previous and completed queue tickets.
- Viewing basic queue statistics and reports.
- Displaying estimated waiting times.

### 3.2 The use cases we will build

| # | Use case | What the user does | What they see | What is stored |
|---|---|---|---|---|
| 1 | Registration and Login | Registers with name, email, and password; logs in with email and password. | Their home page after successful login. | A User with name, email, hashed password, and role. |
| 2 | Join a Queue | Selects an available service and submits a request to join its queue. | A confirmation message and a ticket showing their ticket number and status. | A QueueTicket with customer ID, service ID, ticket number, status, and creation date. |
| 3 | Manage Queue Tickets | Views their tickets and cancels a ticket. Employees can also remove invalid or duplicate tickets. | The updated ticket status or a confirmation that the ticket was removed. | Updated or deleted QueueTicket information. |
| 4 | Call Next Customer | An employee selects a service and calls the next customer waiting in that service's queue. | The next customer's ticket number and an updated status showing that the customer has been called. | The updated QueueTicket status and assigned employee. |
| 5 | Update Customer Status | An employee updates a customer's status to serving, completed, or no-show. | A confirmation message and the updated ticket status. | The updated QueueTicket status. |
| 6 | Manage Services | An employee adds a new service, edits its information, or deletes a service that is no longer available. | A confirmation message and the updated list of services. | A new, updated, or deleted Service record. |

## 4. Who owns what

| Member | Use case |
|---|---|
| Mariam Nour | 1. Registration and Login |
| Logien Mohamed | 2. Join a Queue |
| Celine Nour | 3. Manage Queue Tickets |
| Judy Haytham | 4. Call Next Customer |
| Habiba Mohamed | 5. Update Customer Status |
| Habiba Hammad | 6. Manage Services |

## 5. Data model

### User

```js
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // stored hashed, never as plain text
  role: {
    type: String,
    enum: ["customer", "employee"],
    default: "customer"
  }
});
```

### Service

```js
const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
});
```

### QueueTicket

```js
const queueTicketSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true
  },
  ticketNumber: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: [
      "waiting",
      "called",
      "serving",
      "completed",
      "cancelled",
      "no-show"
    ],
    default: "waiting"
  },
  assignedEmployee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});
```

## 6. Run it locally



### Back end

```bash
cd backend
npm install
# create backend/.env from backend/.env.example (see the table below)
npm start
```

The API runs on http://localhost:3000.

| Variable in `.env` | What it is |
|---|---|
| `MONGODB_URI` | The connection string of your MongoDB Atlas database |
| `JWT_SECRET` | Any long random text, used to sign login tokens |
| [Any other variable] | [What it is] |

### Front end

```bash
cd frontend
npm install
npm run dev
```

The app runs on [the address `npm run dev` prints, e.g. http://localhost:5173].
