const mongoose = require("mongoose");

async function connectDb(uri) {
  if (!uri || !uri.trim()) {
    throw new Error(
      "MONGODB_URI is missing. Set it in server/.env (see server/.env.example).",
    );
  }

  await mongoose.connect(uri);
}

async function disconnectDb() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

module.exports = {
  connectDb,
  disconnectDb,
};
