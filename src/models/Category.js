const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Category title is required"],
      unique: true,
      trim: true,
      // Known values from frontend: Cat, Dog, Rabbit, Bird
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", categorySchema);
