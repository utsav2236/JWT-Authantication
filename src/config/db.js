const mongoose= require("mongoose")

function dbConnect(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("connected to db")
    })
}
module.exports = dbConnect