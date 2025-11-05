const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    chatId: {
      type: String,
      required: [true, "chatId is required"],
    },
    firstName: {
      type: String,
      required: [true, "first name is required"],
    },
    username: {
      type: String,
    },
    genres: {
      type: Array,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("User", userSchema);
