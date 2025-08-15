const schemaModel = require("../model/index");
const jwt = require("jsonwebtoken");
module.exports = {
  callbackHandle: async (req, res) => {
    const { code, state } = req.query;
    let decoded = jwt.verify(state, process.env.JWT_SECRET);
    console.log(decoded, "==>");

    const authParams = new URLSearchParams({
      grant_type: "authorization_code",
      code: code,
      redirect_uri: process.env.REDIRECT_URI,
      client_id: process.env.CLIENT_ID,
      client_secret: process.env.CLIENT_SECRET,
    });
    const accessTokenGet = await fetch(
      "https://www.linkedin.com/oauth/v2/accessToken",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: authParams.toString(),
      }
    );
    const accessToken = await accessTokenGet.json();
    const fetchUser = await fetch("https://api.linkedin.com/v2/userinfo", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken.access_token}`,
      },
    });

    const user = await fetchUser.json();
    console.log(user, "user=======user");
    if (user.status==401) {
      return res
        .status(401)
        .json({ status: false, code: user.code, message: user.message });
    }

    if (!state) {
      return res.status(401).json({ status: false, message: "Not logged in" });
    }

    console.log(state, "======decoded===decoded");
    const updateResult = await schemaModel.userModel.updateOne(
      { _id: decoded.id },
      {
        $push: {
          platfroms: {
            platformType: "linkedin",
            name: user.name,
            email: user.email,
            accessToken: accessToken.access_token,
            profileImg: user.picture,
          },
        },
      }
    );
    console.log(updateResult, "updateResult===?");
    console.log(user, "=======>user");

    return res.status(200).json({
      status: true,
      message: "LinkedIn account linked successfully",
      user,
    });
  },
};
