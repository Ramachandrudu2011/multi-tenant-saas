const express = require("express");

const router = express.Router();

const {
  addSubscription,
  getSubscriptions,
  updateSubscription,
  deleteSubscription,
} = require("../controllers/subscriptionController");

// Add Subscription
router.post("/add", addSubscription);

// Get All Subscriptions
router.get("/all", getSubscriptions);

// Update Subscription
router.put("/update/:id", updateSubscription);

// Delete Subscription
router.delete("/delete/:id", deleteSubscription);

module.exports = router;