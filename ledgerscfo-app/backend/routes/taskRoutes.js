const express = require("express");
const router = express.Router();
const {
  getTasks,
  createTask,
  updateStatus,
} = require("../controllers/taskcontroller");

router.get("/:clientId", getTasks);
router.post("/", createTask);
router.put("/:id", updateStatus);

module.exports = router;