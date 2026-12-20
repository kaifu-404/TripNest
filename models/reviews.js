const mongoose=require("mongoose");
const {Schema}=mongoose;

 const reviewSchema=new Schema({
    Comment:String,
    rating:{
        type:Number,
        min:1,
        max:5,
    },
    createdAt:{
        type:Date,
        default:Date.now(),
    },
 });
 //create models
Review =mongoose.model("Review",reviewSchema);
module.exports=Review;