const jwt = require("jsonwebtoken");
const secret = "Pankaj#$%";
const jwtTokenGenerate = (jwtData) => {
  const token = jwt.sign(jwtData, secret, { expiresIn: "7d" });
  if (!token) {
    const msg = "Failed to generate token"
    return msg
  }

  return token;
};

module.exports={
    jwtTokenGenerate
}

