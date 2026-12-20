require("dns").setServers(["8.8.8.8","8.8.4.4"]);
require("dotenv").config(); 
const express = require("express"); 
const cors = require("cors"); 
const mongoose = require("mongoose"); 
const taskRoutes = require("./routes/tasks"); 
const app = express(); 
app.use(cors()); 
app.use(express.json()); 
app.get("/", (req, res) => { 
res.json({ message: "Task Tracker API running" }); 
}); 
app.use("/api/tasks", taskRoutes); 

mongoose 
.connect(process.env.MONGO_URI) 
.then(() => { 
console.log("MongoDB connected"); 
app.listen(process.env.PORT || 5000, () => 
console.log("Server running on port " + (process.env.PORT || 5000)) 
); 
}) 
.catch((err) => console.error("DB connection failed:", err.message));