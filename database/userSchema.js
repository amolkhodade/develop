import mongoose from "mongoose";

const usersSchema = mongoose.Schema({
  name: { type: String, required: true },
  password: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true, enum: ["male", "female"] },
});

const Users = mongoose.model("users", usersSchema, 'users')

export default Users

