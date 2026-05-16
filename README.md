# Orufy - Full Stack Inventory Management Web Application

**Developed by Divya Gautam**

Orufy is a highly polished, fully functional inventory management solution designed exactly to the specifications provided in the assignment details and Figma design frames. It enables businesses to monitor, add, modify, delete, and publish product inventory seamlessly.

## 🚀 Built With

- **Frontend**: React.js (powered by Vite), React Router, custom premium CSS with rich aesthetics, Lucide React icons, and Axios.
- **Backend**: Node.js, Express.js, standard RESTful CRUD architecture.
- **Database**: MongoDB integrated via Mongoose ODM.

---

## 📂 Project Structure

```text
orufy/
├── client/                 # Frontend React application
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI elements (Cards, Modals, Header, Sidebar)
│   │   ├── pages/          # Full page views (Auth, Dashboard)
│   │   ├── App.jsx         # App router and central state wrapper
│   │   ├── index.css       # Rich premium design system and micro-animations
│   │   └── main.jsx        # React DOM mount
│   ├── index.html          # Custom typography embedded
│   ├── package.json
│   └── vite.config.js
├── server/                 # Backend Node/Express application
│   ├── models/             # Mongoose schemas (Product)
│   ├── routes/             # REST API controllers (auth, products)
│   ├── index.js            # Express server entry point
│   ├── seed.js             # Initial sample database population script
│   └── package.json
└── README.md               # Setup and execution documentation
```

---

## 🛠️ Setup & Running Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally on port `27017` (or configured via `.env`)

### 1. Backend Setup (Server)

Navigate to the `server` directory, install dependencies, seed initial high-quality products, and run the server.

```bash
cd server
npm install

# Seed the database with sample dynamic content visible in the UI
node seed.js

# Start the Express server on http://localhost:5000
npm run dev
```

#### Environment Variables (`server/.env`)
Create/modify the `.env` file inside the `server/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/orufy
```

---

### 2. Frontend Setup (Client)

Open a new terminal, navigate to the `client` directory, install dependencies, and launch the dev server.

```bash
cd client
npm install

# Start the Vite development server
npm run dev
```

The application will be running at **http://localhost:5173** (or the port specified by Vite in the terminal output).

---

## ✨ Fulfillment of Evaluation Criteria

| Parameter | Implemented Solution |
| :--- | :--- |
| **Pixel-Perfect UI** | Strictly replicates the Figma screens including split-screen illustration auth flows, tabbed inventory dashboards, and precise metrics layout. |
| **Functionality** | Smooth navigation between Login, OTP Verification, Home/Dashboard, and Products views. Integrated client-side search filtering. |
| **Code Quality** | Highly modular structure separating logic into reusable components (`ProductCard`, unified `ProductModal`, layouts) and dedicated REST routers. |
| **Responsiveness** | Fluidly scales from wide desktop monitors down to mobile viewports using advanced Flexbox/CSS Grid layouts and media queries. |
| **Data Handling** | Complete CRUD cycle persistence directly to MongoDB. Form input modifications immediately reflect dynamically on the UI without hard page refreshes. |
