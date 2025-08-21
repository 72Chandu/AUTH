const express=require("express");
const app=express();
require("dotenv").config();
const connectToDB=require("./config/db");
const cookieParser=require("cookie-parser");
const authRoutes=require("./routes/authRoutes");
const passport = require("passport");
const expressSession = require("express-session");
const cors=require("cors")

connectToDB();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

// Initialize express-session middleware
app.use(expressSession({
    secret: process.env.EXPRESS_SECRET,
    resave: false,
    saveUninitialized: false,
}));

// ✅ Enable CORS for your frontend (React at 5173)
// app.use(cors({
//   origin: "http://localhost:5173",
//   credentials: true
// }));

// app.use(cors())

const corsOptions = {
  origin: "http://localhost:5173", // frontend
  credentials: true,               // allow cookies
};

app.use(cors(corsOptions));


app.use("/api/auth",authRoutes);
app.listen(3000);