const UserModel=require("../model/user");
const googleModel=require("../model/googledb")
const bcrypt=require("bcrypt");
const generatetoken=require("../utils/generatetoken")
const axios=require('axios');
const jwt=require("jsonwebtoken")
const { oauth2Client } = require("../utils/googleConfig");

module.exports.registerUser = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  try {
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }
    let user = await UserModel.findOne({ email });
    if (user) {
      return res
        .status(400)
        .json({ message: "Your account already exists, please login" });
    }
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    user = await UserModel.create({
      name,
      email,
      password: hash,
    });
    const token = generatetoken({ email });
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      sameSite: "strict",
    });
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  
  // console.log("req.body:", req.body);
  // console.log("email:", email, "password:", password);

  try {
    let user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email or password incorrect" });
    }

    if (!user.password) {
      return res.status(400).json({ message: "Password not set" });
    }

    let result = await bcrypt.compare(password, user.password);
    if (result) {
      let token = generatetoken({ id: user._id });

      res.cookie("token", token, {
        httpOnly: true,
        maxAge: 30 * 24 * 60 * 60 * 1000,
        secure: true,
      });

      return res.status(200).json({
        message: "Login successful",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
    } else {
      return res.status(400).json({ message: "Email or password incorrect" });
    }
  } catch (err) {
    // console.error("Login error:", err);
    res.status(500).json({ message: err.message });
  }
};

module.exports.logoutUser=function(req,res){
    res.cookie("token","",{
        httpOnly:true,
        secure:true,
    })
    res.status(201).send("looged out successfully");
};

exports.googleAuth = async (req, res, next) => {
    const code = req.query.code;
    try {
        const googleRes = await oauth2Client.getToken(code);
        oauth2Client.setCredentials(googleRes.tokens);
        const userRes = await axios.get(
            `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`
        );
        const { email, name, picture } = userRes.data;
        // console.log("google backend user response",userRes); // working fine
        let user = await googleModel.findOne({ email });

        if (!user) {
            user = await googleModel.create({
                name,
                email,
                image: picture,
            });
        }
        const { _id } = user;
        const token = jwt.sign({ _id, email },
            process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_TIMEOUT,
        });
        res.status(200).json({
            message: 'success',
            token,
            user,
        });
    } catch (err) {
      // console.log("error in backend:",err)
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
};