import express from "express";
import notesRoutes from "./src/routes/notesRoutes.js";
import connectDB from "./src/Database/db.js";
import dns from "dns";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config(); // Load environment variables from .env file


// const dns = require("dns");

console.log(process.env.MONGO_URI); // Log the value of MONGO_URI to verify it's being read correctly

dns.setServers(["1.1.1.1", "8.8.8.8"]);


const app = express();

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
}));
app.use("/api/notes", notesRoutes);

connectDB(); // Call the connectDB function to establish the database connection

// app.use("/api/Products", productsRoutes);
// app.use("/api/posts", usersRoutes);
// app.use("/api/payments", ordersRoutes);
// app.use("/api/emails", reviewsRoutes);

const PORT = process.env.PORT || 3001;

// app.get("/api", (req, res) => {
//   res.send("Hello from the backend API!" );
// });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});