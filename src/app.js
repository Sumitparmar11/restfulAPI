import express from "express";
import connectDB from "./db/connectdb.js";
import "./models/admin.js";
import webRoutes from "./routes/web_routes.js";
const app = express();
const port = process.env.PORT || "3000";
const DATABASE_URL = process.env.DATABASE_URL || "mongodb://localhost:27017";
import {fileURLToPath} from 'url';
import {dirname,join} from 'path';
import cookieParser from 'cookie-parser'
import session from 'express-session'

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// app.get("/", (req, res) => {
//   res.send("Welcome to the Employee Management System");
// });
connectDB(DATABASE_URL);
// set Template Engine
app.set("view engine", "ejs");
// allows you express app to read form submitionn and access parsed data in req.body
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

app.use(session({
  secret: "binod31@fulera",
  resave:false,
  saveUninitialized: false,
  cookie:{
    maxAge:24*60*60*1000,
    httpOnly:true
  }
}))
app.use("/uploads", express.static(join(__dirname, "statics","uploads")));

//load Routes
app.use("/",webRoutes)

app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
