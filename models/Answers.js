const mongoose = require("mongoose");
const answerSchema = new mongoose.Schema({
  answer: { type: String, required: true },
});
answerSchema.method("toJSON", function () {
  const { __v, _id, ...object } = this.toObject();
  object.a_id = _id;
  return object;
});

module.exports = mongoose.model("Answers", answerSchema);
