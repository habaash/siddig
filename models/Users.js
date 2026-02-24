const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  u_name: { type: String },
  u_pass: { type: String },
  date: { type: Date, default: Date.now() },
},{timestamps:true});
userSchema.method('toJSON', function () {
  const { __v, _id, ...object } = this.toObject();
  object.u_id = _id;
  return object;
});


module.exports = mongoose.model("User", userSchema);
