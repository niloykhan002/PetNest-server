const express = require("express");
const { getPets, getCategories, getPetById } = require("../controllers/petController");

const router = express.Router();

// IMPORTANT: /categories must be defined before /:id
router.get("/categories", getCategories);
router.get("/", getPets);
router.get("/:id", getPetById);

module.exports = router;
