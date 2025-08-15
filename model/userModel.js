const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true, enum: [0, 1], default: 0 }, // 0=>admin   , 1 => superadmin
  platfroms: [  
    {
      platformType: { type: String, default: "" },
      name: { type: String, default: "" },
      email: { type: String, default: "" },
      accessToken: { type: String, default: "" },
      profileImg: { type: String, default: "" },
    },
  ],
  authToken:{ type: String, default:'' },
  deviceToken:{ type: String, default:'' },
});

module.exports =  mongoose.model("user",userSchema)
