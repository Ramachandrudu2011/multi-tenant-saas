const express = require("express");

const router = express.Router();

const {

addTenant,
getTenants,
updateTenant,
deleteTenant

}=require("../controllers/tenantController");

router.post("/add", addTenant);

router.get("/all", getTenants);

router.put("/update/:id", updateTenant);

router.delete("/delete/:id", deleteTenant);

module.exports = router;