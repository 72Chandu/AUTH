const express=require("express");
const router=express.Router();
const {protect}=require("../middlewares/protect");
const passport = require("passport");
const{registerUser,loginUser,logoutUser, googleAuth}=require("../controllers/authController")

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/logout",logoutUser);
router.get("/google", googleAuth);
module.exports=router;