import mongoose from "mongoose";
const connectionString ="mongodb+srv://mongoUser:Mongo%401234@cluster0.vuiwgoz.mongodb.net/test"

export default async function dbConnection(req, res) {
    try{
    mongoose.connect(connectionString)
    console.log("DB connection successful")
    
    }catch{
        console.log("Error while connection to DB")

    }
    
}