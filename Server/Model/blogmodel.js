const mongoose=require('mongoose')


const blogschema=new mongoose.Schema({
    title:{
        type:String,
        required:true

    },
    description:{
        type:String,
        requuired:true,
        

    },
    imgurl:{
        type:String,
        required:true,
    },
   
})
const blogs=mongoose.model("blogs",blogschema)
module.exports=blogs