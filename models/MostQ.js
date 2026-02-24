const mongoose = require("mongoose");
const mostSchema = new mongoose.Schema({
  q: { type: String, required: true },
  t: { type: Number, require: true },
});
mostSchema.method("toJSON", function () {
  const { __v, _id, ...object } = this.toObject();
  object.id = _id;
  return object;
});

module.exports = mongoose.model("MostQ", mostSchema);
