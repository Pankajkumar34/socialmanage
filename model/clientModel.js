const mongoose = require("mongoose");
const { Schema } = mongoose;

const clientSchema = new Schema({
  adminUserId: { type: new mongoose.Types.ObjectId(), ref: "users" },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  platfroms: [
    {
      platformType: { type: String, required: true },
      name: { type: String, required: true },
      email: { type: String, required: true },
      accessToken: { type: String, required: true },
      profileImg: { type: String, required: true },
    },
  ],

});

module.exports = new mongoose.model("client", clientSchema);
