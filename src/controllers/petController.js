const Pet = require("../models/Pet");
const Category = require("../models/Category");

// GET /api/pets?page=1&limit=30&categoryId=
const getPets = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 30;
    const skip = (page - 1) * limit;
    const { categoryId } = req.query;

    const filter = {};
    if (categoryId) {
      filter.categoryId = categoryId;
    }

    const total = await Pet.countDocuments(filter);
    const pets = await Pet.find(filter)
      .populate("categoryId", "title")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      data: pets,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Get pets error:", error);
    res.status(500).json({ message: "Server error fetching pets" });
  }
};

// GET /api/pets/categories
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ title: 1 });
    res.status(200).json(categories);
  } catch (error) {
    console.error("Get categories error:", error);
    res.status(500).json({ message: "Server error fetching categories" });
  }
};

// Helper: transform pet doc to plain object with `id` field for frontend
const formatPet = (pet) => {
  const obj = pet.toObject ? pet.toObject() : pet;
  obj.id = obj._id.toString();
  // Ensure images array has at least the thumbnailUrl as fallback
  if (!obj.images || obj.images.length === 0) {
    obj.images = [obj.thumbnailUrl];
  }
  return obj;
};

// GET /api/pets/:id  (used by Details page: /details/:id)
const getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id).populate("categoryId", "title");
    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }

    // Suggested pets: same category, exclude current pet, limit 3
    const suggestedPets = await Pet.find({
      categoryId: pet.categoryId,
      _id: { $ne: pet._id },
      status: "available",
    }).limit(3);

    const result = formatPet(pet);
    result.suggestedPets = suggestedPets.map(formatPet);

    res.status(200).json(result);
  } catch (error) {
    console.error("Get pet by id error:", error);
    res.status(500).json({ message: "Server error fetching pet" });
  }
};

module.exports = { getPets, getCategories, getPetById };
