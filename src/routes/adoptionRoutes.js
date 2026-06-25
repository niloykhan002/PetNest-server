const express = require("express");
const { createAdoption, getUserAdoptions } = require("../controllers/adoptionController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect); // all adoption routes require auth

router.post("/", createAdoption);
router.get("/", getUserAdoptions);

module.exports = router;
