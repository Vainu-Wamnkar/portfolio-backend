require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoutes");
const adminRoute= require("./routes/adminRoute")

const app = express();
app.use(cors());
app.use(express.json());

//all routes
app.use("/api/contact",contactRoutes);
app.use("/api/admin", adminRoute);

connectDB();

app.get("/", (req, res) => {
  res.send("Portfolio Backend Running...");
});

app.listen(5000, () => console.log("Server running on port 5000"));
