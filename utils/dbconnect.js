const mongoose = require("mongoose");

const uri = "mongodb+srv://mrakshaythakur124:Akshay0001@cluster0.mls7h5e.mongodb.net/My_Practice"

const dbconnect = async () => {
    try {
        await mongoose.connect(uri)
        console.log("Database connected successfully")
        
    } catch (error) {
        console.error("Database connection error:", error)
        
    }
}

module.exports = dbconnect