const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const authRoutes = require("./routes/auth");
const tenantRoutes = require("./routes/tenant");
const productRoutes = require("./routes/product");
const orderRoutes = require("./routes/order");
const dashboardRoutes = require("./routes/dashboard");
const userRoutes = require("./routes/user");
const subscriptionRoutes = require("./routes/subscription");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Multi-Tenant SaaS Backend Running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/tenant",tenantRoutes);
app.use("/api/product", productRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/dashboard",dashboardRoutes)
app.use("/api/user", userRoutes);
app.use("/api/subscription", subscriptionRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server Running on Port ${PORT}`);
});