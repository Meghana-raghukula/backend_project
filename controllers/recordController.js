const Record = require("../models/Record");

// CREATE
exports.createRecord = async (req, res) => {
  const record = await Record.create({
    ...req.body,
    createdBy: req.user.id
  });
  res.json(record);
};

// GET (FILTER + PAGINATION 🔥)
exports.getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate, page = 1, limit = 5, search } = req.query;

    let filter = {};

    // 🔹 FILTERS
    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    // 🔍 SEARCH FEATURE (ADD HERE ✅)
    if (search) {
      filter.note = {
        $regex: search,
        $options: "i"
      };
    }

    // 📄 PAGINATION
    const skip = (page - 1) * limit;

    const records = await Record.find(filter)
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Record.countDocuments(filter);

    res.json({
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      data: records
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// UPDATE
exports.updateRecord = async (req, res) => {
  const updated = await Record.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

// DELETE
exports.deleteRecord = async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};