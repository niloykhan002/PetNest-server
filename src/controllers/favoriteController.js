const Favorite = require("../models/Favorite");

// POST /api/favorites  — body: { petId }
const addFavorite = async (req, res) => {
  try {
    const { petId } = req.body;

    if (!petId) {
      return res.status(400).json({ message: "petId is required" });
    }

    const existing = await Favorite.findOne({ userId: req.user._id, petId });
    if (existing) {
      return res.status(409).json({ message: "Already in wishlist" });
    }

    const favorite = await Favorite.create({
      userId: req.user._id,
      petId,
    });

    res.status(201).json({ message: "Added to wishlist", favorite });
  } catch (error) {
    console.error("Add favorite error:", error);
    res.status(500).json({ message: "Server error adding to wishlist" });
  }
};

// GET /api/favorites — get current user's wishlist
// Wishlist page maps over result and uses pet.id directly,
// and deleteWish filters by wish.id — so we flatten petId fields onto the response
const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user._id }).populate("petId");

    // Flatten: spread pet fields + add top-level id = favoriteId for delete,
    // and pet fields (name, breed, etc.) directly accessible
    const result = favorites.map((fav) => {
      const pet = fav.petId ? fav.petId.toObject() : {};
      return {
        id: fav._id.toString(),       // used by deleteWish(pet.id) and filter
        favoriteId: fav._id.toString(),
        ...pet,
        petId: fav.petId?._id?.toString(),
      };
    });

    res.status(200).json(result);
  } catch (error) {
    console.error("Get favorites error:", error);
    res.status(500).json({ message: "Server error fetching wishlist" });
  }
};

// DELETE /api/favorites/:petId
const removeFavorite = async (req, res) => {
  try {
    const deleted = await Favorite.findOneAndDelete({
      userId: req.user._id,
      petId: req.params.petId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Favorite not found" });
    }

    res.status(200).json({ message: "Removed from wishlist" });
  } catch (error) {
    console.error("Remove favorite error:", error);
    res.status(500).json({ message: "Server error removing from wishlist" });
  }
};

module.exports = { addFavorite, getFavorites, removeFavorite };
