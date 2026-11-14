# Campus Marketplace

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

Campus Marketplace is an online marketplace designed specifically for university students. It allows students to buy and sell second-hand items such as textbooks, calculators, electronics, and stationery. The application provides students with an easy way to find affordable university essentials while allowing other students to sell items they no longer need. Users can create product listings, browse available products, submit purchase requests, and manage their own listings and requests. The platform aims to make buying and selling within the university community easier, more affordable, and accessible.

## 3. Features

### 3.1 The full product

- User registration and login.
- Creating product listings with a title, description, price, category, and image.
- Browsing and searching for available products.
- Filtering products by category and price.
- Viewing product details.
- Editing and deleting personal product listings.
- Sending purchase requests to sellers.
- Accepting or rejecting purchase requests.
- Viewing and managing sent and received purchase requests.
- Reporting inappropriate or misleading listings.
- Managing user profiles.

### 3.2 The use cases we will build

| # | Use case | What the user does | What they see | What is stored |
|---|---|---|---|---|
| 1 | Registration and login | Registers with name, email and password; logs in with email and password | Their home page, with their name in the header | A User, with the password hashed |
| 2 | Create a Listing | Enters product details and submits a new listing | A confirmation message and the new listing on the marketplace | A Listing with title, description, price, category, image and seller ID |
| 3 | Manage Listings | Views their listings and edits or deletes a selected listing | The updated listing or a confirmation that it was deleted | Updated or deleted Listing information |
| 4 | Submit a Purchase Request | Selects a product and submits a request to buy it | A confirmation that the request was submitted | A PurchaseRequest with product ID, buyer ID, seller ID and status |
| 5 | Manage Purchase Requests | Views received requests and accepts or rejects a request | The updated request status | Updated PurchaseRequest status |
| 6 | Report a Listing | Selects a listing, enters a reason and submits a report | A confirmation that the report was submitted | A Report with listing ID, reporting user ID and reason |

## 4. Who owns what

| Member | Use case |
|---|---|
| Mariam Nour | 1. Registration and login |
| Logien Mohamed | 2. Create a Listing |
| Celine Nour | 3. Manage Listings |
| Judy Haytham | 4. Submit a Purchase Request |
| Habiba Mohamed | 5. Manage Purchase Requests |
| Habiba Hammad | 6. Report a Listing |

## 5. Data model


### User

```js
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // stored hashed, never as plain text
});
```

### Listing

```js
const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
});
```
### PurchaseRequest

```javascript
const purchaseRequestSchema = new mongoose.Schema({
  listing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Listing",
    required: true
  },
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending"
  }
});
```
### Report

```js
const reportSchema = new mongoose.Schema({
  listing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Listing",
    required: true
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  reason: {
    type: String,
    required: true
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
