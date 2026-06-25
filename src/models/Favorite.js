const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    petId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pet",
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate wishlist entries
favoriteSchema.index({ userId: 1, petId: 1 }, { unique: true });

module.exports = mongoose.model("Favorite", favoriteSchema);
