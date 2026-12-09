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

## 4.1 Team Contributions

### 4.1.1 Mariam Nour – Use Case 1: Registration and Login

Mariam implemented the Registration and Login feature, allowing users to create accounts and securely access the QueueEase application.

**Implemented functionality:**
- Users can register using their name, email, and password.
- Users can log in using their email and password.
- Passwords are hashed before being stored in MongoDB.
- The system validates user credentials during login.
- Authentication tokens are generated after successful login.
- Users can access their profiles after authentication.
- User roles distinguish between customers and employees.

### 4.1.2 Logien Mohamed – Use Case 2: Join a Queue

Logien implemented the Join a Queue feature, allowing customers to select an available service and join its queue.

**Implemented functionality:**
- Customers can view available services.
- Customers can select a service and join its queue.
- The system automatically generates sequential ticket numbers for each service.
- Queue tickets are stored in MongoDB with the customer ID, service ID, ticket number, status, and creation date.
- Customers can view their own tickets and their current statuses.

**Testing performed:**
- Tested joining the Student Affairs, IT Support, and Finance queues.
- Verified that ticket numbering starts independently for each service.
- Verified that tickets remain saved after refreshing the page.
- Tested using a second customer account and confirmed that customers only see their own tickets.

**GitHub commit:** `4d112aa` – Implement Join Queue feature.

### 4.1.3 Celine Nour – Use Case 3: Manage Queue Tickets

Celine is responsible for the Manage Queue Tickets feature, allowing customers to view and cancel their tickets, while employees can manage invalid or duplicate tickets.

**Expected functionality:**
- Customers can view their queue tickets.
- Customers can cancel their tickets.
- Employees can remove invalid or duplicate tickets.
- The system displays updated ticket statuses or removal confirmations.
- Changes are reflected in the stored QueueTicket records.

### 4.1.4 Judy Haytham – Use Case 4: Call Next Customer

Judy implemented the Call Next Customer feature, allowing employees to select a service and call the next customer waiting in its queue.

**Implemented functionality:**
- Employees can select a service.
- The system identifies the next customer with a waiting ticket in that service's queue.
- Employees can call the next waiting customer.
- The customer's ticket status is updated to `called`.
- The assigned employee is recorded with the queue ticket.
- The system displays the called customer's ticket number.

**GitHub commit:** `5ff0871` – Implement Call Next Customer feature.

### 4.1.5 Habiba Mohamed – Use Case 5: Update Customer Status

Habiba implemented the Update Customer Status feature, allowing employees to update the status of customer tickets through the Employee Dashboard.

**Implemented functionality:**
- Employees can view customer tickets and their details.
- Employees can update ticket statuses to `serving`, `completed`, or `no-show`.
- The system displays a confirmation message after a successful update.
- Updated ticket statuses are saved in MongoDB.
- Access to the employee dashboard and status update endpoints is restricted to employees.

**Testing performed:**
- Tested updating tickets to `serving`, `completed`, and `no-show`.
- Verified that updated statuses appear in the Employee Dashboard.
- Verified that changes are saved in MongoDB.

**GitHub commit:** `94c85e7` – Implement employee ticket status updates.

### 4.1.6 Habiba Hammad – Use Case 6: Manage Services

Habiba Hammad is responsible for the Manage Services feature, allowing employees to manage the services offered by the QueueEase application.

**Expected functionality:**
- Employees can add new services.
- Employees can edit existing service information.
- Employees can delete services that are no longer available.
- The system displays confirmation messages after successful operations.
- The updated service list is displayed to users.
- Service information is stored in MongoDB.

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
