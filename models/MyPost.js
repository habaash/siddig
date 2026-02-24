const mongoose = require("mongoose");
const myPostschema = new mongoose.Schema({
  name: { type: String, required: true },
  post: { type: String },
  cases: { type: Number },
  time_post: { type: Date, default: Date.now() },
});
myPostschema.method("toJSON", function () {
  const { __v, _id, ...object } = this.toObject();
  object.id = _id;
  return object;
});

module.exports = mongoose.model("MyPost", myPostschema);
