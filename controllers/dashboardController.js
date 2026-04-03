const Record = require("../models/Record");

// FULL DASHBOARD 🔥
exports.getDashboard = async (req, res) => {
  try {
    // TOTALS
    const totals = await Record.aggregate([
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    let income = 0;
    let expense = 0;

    totals.forEach(t => {
      if (t._id === "income") income = t.total;
      if (t._id === "expense") expense = t.total;
    });

    // CATEGORY WISE
    const categoryData = await Record.aggregate([
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    // MONTHLY TREND
    const monthly = await Record.aggregate([
      {
        $group: {
          _id: { $month: "$date" },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // RECENT
    const recent = await Record.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
      categoryBreakdown: categoryData,
      monthlyTrends: monthly,
      recentTransactions: recent
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};