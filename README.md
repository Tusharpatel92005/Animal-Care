# 🐾 AnimalCare | MERN Stack Project

AnimalCare is a full-stack web application built with **MongoDB, Express.js, React.js, and Node.js**.  
It helps pet owners connect with veterinary services, book appointments, manage pet health records, and access animal care resources.  
The platform also provides **emergency helpline numbers** and **live web URLs** for quick access to critical services.  

---

## 🚀 Features
- User Authentication & Role-based Access (Owners, Vets, Admins)
- Book veterinary appointments & manage pet health records
- Access animal care tips and resources
- Emergency helpline numbers & live support URL integration
- Responsive UI (React + TailwindCSS / Material UI)
- RESTful API with Express.js & MongoDB

---

## 📂 Project Structure
```
AnimalCare/
│── backend/   # Express.js + MongoDB API
│── frontend/  # React.js user interface
│── README.md  # Consolidated project documentation
```

---

## ⚙️ Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Copy `.env.example` to `.env` and fill in the values (DB_URI, PORT, JWT_SECRET, etc.)
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the backend server (requires nodemon):
   ```bash
   npm run dev
   ```

👉 API endpoints are available under `/api/*`

---

## 💻 Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
   The app will run at [http://localhost:3000](http://localhost:3000)

4. Build for production:
   ```bash
   npm run build
   ```

---

## 🗄️ Tech Stack
- **Frontend**: React.js, TailwindCSS / Material UI, Axios
- **Backend**: Node.js, Express.js, JWT, Multer
- **Database**: MongoDB 

---

## 📌 Notes
- For production, use **CDN/cloud storage** for images instead of local `uploads/`
- Add **MongoDB indexes or text search** for optimized queries
- Use environment variables (`.env`) to configure sensitive data

---

---

## 📞 Support
- Integrated **emergency helpline numbers**  
- Quick access to **live support URLs**  

---

