const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const authRoutes = require("./routes/auth");
const tenantRoutes = require("./routes/tenant");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Multi-Tenant SaaS Backend Running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/tenant",tenantRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server Running on Port ${PORT}`);
});