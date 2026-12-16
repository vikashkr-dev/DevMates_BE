const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://vikash810917_db_user:YPe4O39JTRgbebqB@cluster0.985zzpf.mongodb.net/",
  );
};

module.exports = { connectDB };
