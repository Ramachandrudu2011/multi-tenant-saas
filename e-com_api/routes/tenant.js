const express = require("express");

const router = express.Router();

const {
    addTenant,
    getTenants,
    updateTenant,
    deleteTenant,
    suspendTenant,
    activateTenant,
} = require("../controllers/tenantController");


// Add Tenant
router.post("/add", addTenant);


// Get All Tenants
router.get("/all", getTenants);


// Update Tenant
router.put("/update/:id", updateTenant);


// Delete Tenant
router.delete("/delete/:id", deleteTenant);


// Suspend Tenant
router.put("/suspend/:id", suspendTenant);


// Activate Tenant
router.put("/activate/:id", activateTenant);


module.exports = router;