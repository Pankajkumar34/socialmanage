const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
const schemaModel = require("../model/index");
const { jwtTokenGenerate } = require("../helper/jwtHelper");
module.exports = {
  signup: async (req, res) => {
    try {
      const { name, email, password, role } = req.body;
      console.log(req.body, "req.body");
      const userExist = await schemaModel.userModel.findOne({ email });
      if (userExist) {
        return res.status(400).json({ message: "User already exist" });
      }
      const user = new schemaModel.userModel({ name, email, password, role });
      const hash = await bcrypt.hash(password, 10);
      if (!hash) {
        return res.status(400).json({ message: "Password failed to hash" });
      }
      user.password = hash;
      await user.save();

      return res.status(201).json({ status: true, user });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  },
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const userExist = await schemaModel.userModel.findOne({ email });
      if (!userExist) {
        return res.status(400).json({ message: "User not exist" });
      }

      const isValidPassword = await bcrypt.compare(
        password,
        userExist.password
      );
      if (!isValidPassword) {
        return res.status(400).json({ message: "Invalid password" });
      }
      const jwtData = {
        email: userExist.email,
        id: userExist._id,
      };
      const token = jwtTokenGenerate(jwtData);

      userExist.authToken = token;
      await userExist.save();
      res.cookie("authToken", token, {
        httpOnly: true,
        secure: false,
        sameSite: "none",
        domain: "localhost",
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });
      return res.status(201).json({ status: true, userExist });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  },
  getPlatform: async (req, res) => {
    try {
      console.log(req?.headers,"req?.headers?.Authorization")
      const token = req?.headers?.authorization.split(" ")[1];

      let decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await schemaModel.userModel.findOne({ _id: decoded.id });
      console.log(decoded, "==>");
      if (!user) {
        return res.status(400).json({ message: "User not exist" });
      }
      return res.status(200).json({ message: "",platfroms: user.platfroms });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  },
};
