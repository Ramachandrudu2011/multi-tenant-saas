const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
    getStats,
    getTenantStats,
} = require("../controllers/dashboardController");


// Admin / Platform Dashboard
router.get("/stats", auth, getStats);


// Tenant Dashboard
router.get("/tenant-stats", auth, getTenantStats);


module.exports = router;