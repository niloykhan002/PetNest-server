const Adoption = require("../models/Adoption");
const Pet = require("../models/Pet");

// POST /api/adoptions  — body: { petId, contact, address, message }
const createAdoption = async (req, res) => {
  try {
    const { petId, contact, address, message } = req.body;

    if (!petId || !contact || !address) {
      return res.status(400).json({ message: "petId, contact, and address are required" });
    }

    const pet = await Pet.findById(petId);
    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }

    if (pet.status !== "available") {
      return res.status(400).json({ message: "This pet is not available for adoption" });
    }

    const adoption = await Adoption.create({
      userId: req.user._id,
      petId,
      contact,
      address,
      message: message || "",
    });

    // Mark pet as pending
    await Pet.findByIdAndUpdate(petId, { status: "pending" });

    res.status(201).json({
      message: "Adoption request submitted successfully",
      adoption,
    });
  } catch (error) {
    console.error("Create adoption error:", error);
    res.status(500).json({ message: "Server error creating adoption request" });
  }
};

// GET /api/adoptions — get current user's adoption requests
// MyAdoptions maps over res.data and uses pet.id, so flatten _id → id
const getUserAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find({ userId: req.user._id })
      .populate("petId")
      .sort({ createdAt: -1 });

    const result = adoptions.map((adoption) => {
      const obj = adoption.toObject();
      obj.id = obj._id.toString();
      if (obj.petId) {
        obj.petId.id = obj.petId._id.toString();
      }
      return obj;
    });

    res.status(200).json(result);
  } catch (error) {
    console.error("Get adoptions error:", error);
    res.status(500).json({ message: "Server error fetching adoptions" });
  }
};

module.exports = { createAdoption, getUserAdoptions };
