const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema({
  heroTitle: String,
  heroSubtitle: String,
  aboutText: String,
  faq: [
    {
      question: String,
      answer: String
    }
  ]
});

module.exports = mongoose.model("Content", contentSchema);