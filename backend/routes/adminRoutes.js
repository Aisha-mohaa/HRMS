const express = require("express");
const router = express.Router();
const checkRole = require("../middleware/checkRole");

router.post("/create-hr", checkRole(["admin"]), (req, res) => {
  res.send("HR created");
});

module.exports = router;
