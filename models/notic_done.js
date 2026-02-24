const mongoose = require("mongoose");
const noticDoneSchema = new mongoose.Schema({
  done_em: { type: String },
  notic_id: { type: mongoose.Schema.Types.ObjectId, ref: "Notic" },
  done_notic: { type: String },
  execution: { type: String },
  AfterEx: { type: String },
  done_time: { type: Date, default: Date.now },
});
noticDoneSchema.method("toJSON", function () {
  const { __v, _id, ...object } = this.toObject();
  object.done_id = _id;
  return object;
});

module.exports = mongoose.model("Notic_done", noticDoneSchema);
