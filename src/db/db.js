const { default: mongoose } = require("mongoose");

const connectDb = async()=>{
    try{
        mongoose.connect(process.env.MONGO_URI);
        console.log("database connected");
        
    }
    catch(err){
        console.log("Database connection error. ", err);
        process.exit(1)
    }
};

module.exports = connectDb;