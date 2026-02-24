const mongoose = require("mongoose");
const noticSchema = new mongoose.Schema({
  name: { type: String, requireed: true },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  notic: { type: String, required: true },
  cases: { type: Number, default: "1" },
  meater: { type: String, required: true },
  type: { type: String },
  add_time: { type: Date, default: new Date() },
});
noticSchema.method("toJSON", function () {
  const { __v, _id, ...object } = this.toObject();
  object.id = _id;
  return object;
});

module.exports = mongoose.model("Notic", noticSchema);
