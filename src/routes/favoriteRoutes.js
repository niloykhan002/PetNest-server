const express = require("express");
const { addFavorite, getFavorites, removeFavorite } = require("../controllers/favoriteController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect); // all favorite routes require auth

router.post("/", addFavorite);
router.get("/", getFavorites);
router.delete("/:petId", removeFavorite);

module.exports = router;
