const mongoose = require("mongoose");
const relSchema = new mongoose.Schema({
  q: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
  a: [{ type: mongoose.Schema.Types.ObjectId, ref: "Answer" }],
});
relSchema.method("toJSON", function () {
  const { __v, _id, ...object } = this.toObject();
  object.rel_id = _id;
  return object;
});

module.exports = mongoose.model("Rel", relSchema);
