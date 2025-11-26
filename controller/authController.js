import Users from "../database/userSchema.js";
import bcrypt from "bcrypt";

import dotevn from "dotenv";
dotevn.config({ path: "./.env" });
import jwt from "jsonwebtoken";

export async function signupUser(req, res) {
  try {
    const { name, password, age, gender } = req.body;

    if (!name || !password || !age || !gender) {
      res.status(401).json({
        message: "All required fields not sent",
      });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = new Users({
      name: name,
      password: hashedPassword,
      age: age,
      gender: gender,
    });
    const data = await newUser.save();

    const id = data._id.toString();

    const token = jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    res.cookie("jwt_token", token, { httpOnly: true, secure: true });

    res.status(200).json({
      msg: "ok",
      data: data,
    });
  } catch (error) {}
}

export async function userLogin(req, res) {
  try {
    const { name, password } = req.body || {};

    if (!name || !password) {
      res.status(401).json({
        message: "All required fields are not sent",
      });
    }

    const user = await Users.findOne({ name }, { _id: 1, password: 1 });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect Password",
      });
    }

    const id = user._id.toString(); 

    const token = jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    res.cookie("jwt_token", token, { httpOnly: true, secure: true });
    
    return res.status(401).json({
      message: "login success",
      token : token
    });
  } catch (error) {
    console.log("Error:", error);
  }
}
