const mongoose = require("mongoose");
const questionSchema = new mongoose.Schema({
  q: { type: String, required: true },
});
questionSchema.method("toJSON", function () {
  const { __v, _id, ...object } = this.toObject();
  object.q_id = _id;
  return object;
});

module.exports = mongoose.model("Question", questionSchema);
