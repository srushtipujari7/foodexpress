
# 🍔 FoodExpress – Online Food Ordering System

### Fresh Food. Fast Orders. Happy Moments.

FoodExpress is a modern full-stack food ordering web application where users can explore delicious food, search their favourite dishes, add items to their cart and place orders easily.

The application also provides an admin dashboard to manage food items, monitor orders, update delivery status and track collected revenue.

Built using React and Firebase, FoodExpress provides a simple, responsive and user-friendly food ordering experience.

---

## 🛠️ Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| JavaScript | Application logic |
| Bootstrap 5 | Responsive UI design |
| CSS3 | Custom styling |
| Firebase Authentication | User authentication |
| Cloud Firestore | Database management |
| React Router DOM | Page navigation |
| Context API | Global state management |
| LocalStorage | Cart data persistence |
| Lucide React | Icons |
| React Hot Toast | Toast notifications |
| Vite | Development and build tool |

---

## ✨ Key Features

### 👤 Customer Module

- User registration and login
- Forgot password functionality
- Browse food items by category
- Search food by name
- Vegetarian and non-vegetarian filters
- Sort food by price and rating
- Add food items to shopping cart
- Increase, decrease and remove cart items
- Persistent cart using LocalStorage
- Automatic price and delivery charge calculation
- Delivery address and checkout validation
- Cash on Delivery payment option
- Order confirmation and order history
- View order and payment status
- Customer profile management view
- Toast notifications
- Responsive design

### 🛡️ Admin Module

- Role-based admin access
- Admin dashboard with summary statistics
- View total orders and food items
- Monitor collected revenue
- Add, edit and delete food items
- Manage food availability
- View customer orders
- Filter orders by status
- Update order status
- Update COD payment status
- Protected admin routes

---

## 📸 Project Screenshots

### 1. Homepage

A welcoming homepage with food categories, popular dishes and easy navigation.

![Homepage](screenshots/homepagefe.png)

### 2. Food Menu

Explore available food items with prices, ratings and food categories.

![Food Menu](screenshots/menufe.png)

### 3. Search and Filters

Find favourite dishes using search, category filters and sorting options.

![Search and Filters](screenshots/search-filterfe.png)

### 4. Shopping Cart

Manage selected food items, quantities and order totals.

![Shopping Cart](screenshots/mycartfe.png)

### 5. Login Page

User login with Firebase Authentication.

![Login](screenshots/loginfe.png)

### 6. Signup Page

Create a new customer account.

![Signup](screenshots/signupfe.png)

### 7. Checkout Page

Enter delivery details and place an order using Cash on Delivery.

![Checkout](screenshots/checkoutfe.png)

### 8. My Orders

View previous orders, delivery status and payment details.

![My Orders](screenshots/myorderfe.png)

### 9. Admin Dashboard

Manage food items, monitor orders and view business statistics.

![Admin Dashboard](screenshots/admindashfe.png)

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Customer / Admin] --> B[React Frontend]
    B --> C[React Router]
    B --> D[Context API]
    D --> E[LocalStorage]
    B --> F[Firebase Services]
    F --> G[Firebase Authentication]
    F --> H[Cloud Firestore]
    H --> I[Food Items]
    H --> J[Orders]
    H --> K[Admin Roles]
```

The application uses React for the frontend and Firebase as a Backend-as-a-Service platform for authentication and database operations.

---

## 📂 Project Structure

```text
foodexpress/
├── public/
├── screenshots/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── FoodCard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── GuestRoute.jsx
│   │   ├── AdminRoute.jsx
│   │   └── AdminLayout.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── foods.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   ├── Cart.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Profile.jsx
│   │   ├── Checkout.jsx
│   │   ├── Orders.jsx
│   │   ├── OrderSuccess.jsx
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── ManageFoods.jsx
│   │       └── ManageOrders.jsx
│   ├── services/
│   │   ├── firebase.js
│   │   ├── authService.js
│   │   ├── foodService.js
│   │   ├── orderService.js
│   │   └── adminService.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git
- Firebase account

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/foodexpress.git
cd foodexpress
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Firebase

1. Open the Firebase Console.
2. Create a Firebase project.
3. Register a web application.
4. Enable Email/Password Authentication.
5. Create a Cloud Firestore database.
6. Configure Firestore Security Rules.
7. Add food documents to the foods collection.

### 4. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Replace the placeholder values with your Firebase web application configuration.

Do not commit the actual `.env` file to GitHub.

### 5. Start the Application

```bash
npm run dev
```

Open the local URL displayed in the terminal.

```text
http://localhost:5173
```

---

## 🗄️ Database Structure

The application uses Cloud Firestore to store food items, customer orders and admin roles.

| Collection | Description |
|------------|-------------|
| foods | Stores food details, prices, categories and availability |
| orders | Stores customer orders, delivery details and payment status |
| admins | Stores authorized admin roles |

User accounts are managed through Firebase Authentication.

### Food Document

```text
foods/{foodId}
├── name
├── description
├── price
├── category
├── image
├── rating
├── isVeg
└── isAvailable
```

### Order Document

```text
orders/{orderId}
├── userId
├── customerName
├── customerEmail
├── phone
├── address
├── city
├── pincode
├── items
├── subtotal
├── deliveryCharge
├── totalAmount
├── paymentMethod
├── paymentStatus
├── status
└── createdAt
```

### Admin Document

```text
admins/{userId}
├── name
├── email
├── role
└── isActive
```

---

## 🔐 Admin Configuration

To configure an admin account:

1. Create a user in Firebase Authentication.
2. Copy the user's UID.
3. Create a document in the admins collection.
4. Use the authentication UID as the document ID.
5. Add the following fields:

```json
{
  "name": "Admin",
  "email": "your-admin-email@example.com",
  "role": "admin",
  "isActive": true
}
```

6. Configure Firestore Security Rules to verify admin permissions.
7. Login using the admin account.
8. Open the `/admin` route.

Admin access is based on the authenticated user's UID and assigned role.

---

## 🔄 Application Workflow

### Customer Workflow

```mermaid
flowchart TD
    A[Browse Food Menu] --> B[Search and Select Food]
    B --> C[Add to Cart]
    C --> D[Login or Signup]
    D --> E[Enter Delivery Details]
    E --> F[Place Order]
    F --> G[Order Confirmation]
    G --> H[View Order Status]
```

### Admin Workflow

```mermaid
flowchart TD
    A[Admin Login] --> B[Admin Dashboard]
    B --> C[Manage Food Items]
    B --> D[Manage Orders]
    C --> E[Add / Edit / Delete Food]
    D --> F[Update Order Status]
    F --> G[Update Payment Status]
```

---

## 🚚 Delivery and Payment

| Order Subtotal | Delivery Charge |
|----------------|-----------------|
| Below ₹500 | ₹40 |
| ₹500 and above | Free Delivery |

The application currently supports Cash on Delivery (COD).

### Order Statuses

- Pending
- Confirmed
- Preparing
- Out for Delivery
- Delivered
- Cancelled

Customers can view updated order statuses from the My Orders page.

---

## 🔒 Security Features

- Firebase Authentication
- Protected customer routes
- Role-based admin authorization
- Firestore Security Rules
- User-specific order access
- Form and input validation
- Environment variable configuration
- Restricted database operations

The application is designed as an educational and portfolio project. Production use would require trusted server-side order pricing validation, additional security testing and stronger business-rule enforcement.

---

## 🧪 Available Commands

| Command | Description |
|---------|-------------|
| npm install | Install dependencies |
| npm run dev | Start development server |
| npm run lint | Check code quality |
| npm run build | Create production build |
| npm run preview | Preview production build |

---

## 📚 Learning Outcomes

Through this project, I gained practical experience in:

- React component-based development
- React Hooks and Context API
- Firebase Authentication
- Cloud Firestore database operations
- CRUD operations
- Role-based access control
- Shopping cart management
- Form validation and error handling
- Responsive web development
- Application testing and debugging
- Production build configuration

---

## 🚀 Future Enhancements

- Online payment integration
- Real-time order updates
- Live delivery tracking
- Food ratings and customer reviews
- Favourite food items
- Discount coupons and promotional offers
- Multiple restaurant support
- Image upload using cloud storage
- Server-side order validation
- Advanced admin analytics
- Email and push notifications

---

## 🎯 Project Objective

The main objective of FoodExpress is to develop a complete food ordering experience that connects customers and restaurant administrators through a single web application.

This project demonstrates practical frontend development, cloud-based backend integration, database management, authentication and role-based application development.

---

## 👩‍💻 Developer

**Srushti Pujari**

Computer Science Engineering Student

Interested in Full Stack Web Development and Software Development.

---

## 🙏 Acknowledgements

- React
- Firebase
- Bootstrap
- Vite
- Lucide React
- React Hot Toast
- Unsplash

---

<p align="center">
  <b>🍔 FoodExpress – Good Food, Great Experience.</b>
</p>

<p align="center">
  If you find this project useful, consider giving it a ⭐ on GitHub.
</p>
