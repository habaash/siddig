const mongoose = require("mongoose");
const transSchema = new mongoose.Schema({
  em: { type: String},
  trans_notic: { type: String},
  address: { type: String },
  team: { type: String},
  notic_time: { type: Date, default: Date.now },
});

//         em: "",
//         trans_notic: "",
//         address: "",
//         team: "",
transSchema.method("toJSON", function () {
  const { __v, _id, ...object } = this.toObject();
  object.id = _id;
  return object;
});

module.exports = mongoose.model("Trans_notics", transSchema);
