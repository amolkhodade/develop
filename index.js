import express from "express";
import dotevn from "dotenv";
import authRoutes from "./route/authRoute.js";
import dbConnection from "./database/db.js";

const app = express();
dbConnection()
app.use(express.json());

app.use("/auth", authRoutes);

app.listen(3005, () => {
  console.log("server is running on port 3005");
});


