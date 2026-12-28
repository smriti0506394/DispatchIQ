
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getAllOrders,
  updateOrderStatus,
  cancelOrder
} = require("../controllers/orderController");
// POST /api/orders
router.post("/", createOrder);
// GET /api/orders
router.get("/", getAllOrders);
// PATCH /api/orders/:id/status
router.patch("/:id/status", updateOrderStatus);
// PATCH /api/orders/:id/cancel
router.patch("/:id/cancel", cancelOrder);
module.exports = router;
