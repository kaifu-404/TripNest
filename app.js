const express=require("express");
const app =express();
const path=require("path");
const mongoose=require("mongoose");
const Listing=require("./models/listing.js");
const Review=require("./models/reviews.js");
const ejsMate=require("ejs-mate");
const methodOverride=require("method-override");
const {listingSchema, reviewSchema}=require("./schema.js")
const ExpressError = require("./utils/ExpressError.js");
const wrapAsync = require("./utils/wrapAsync.js");

main().then(()=>{
    console.log("monogoDb is onnected ");
}).catch((err)=>{
    console.log(err)
});
async function main () {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
   }
  
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",require("ejs-mate"));
app.use(express.static(path.join(__dirname,"public")));

app.get("/homepage",(req,res)=>{
    res.render("homepage.ejs");
});
const validateListing=(req,res ,next)=>{
    let {error}=listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400, errMsg);
    }else{
        next();
    }
};
const validateReview=(req,res ,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new expressError(400,errMsg);
    }else{
        next();
    }
};
//index route
app.get("/listings",async(req,res)=>{
    const allListing=await Listing.find({});
    res.render("index.ejs",{allListing});

});
//new route
app.get("/listings/new",(req,res)=>{
    res.render("new.ejs")
});
//Show Route
app.get("/listings/:id",wrapAsync( async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate("reviews");
  res.render("show.ejs", { listing });
})
);
//Create Route
app.post("/listings",validateListing,wrapAsync(async (req, res,next) => {
  const newListing = new Listing(req.body.listing);
  await newListing.save();
  res.redirect("/listings");
})
);

//Edit Route
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("edit.ejs", { listing });
});

//Update Route
app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  res.redirect(`/listings/${id}`);
});

//delete listing 

app.delete("/listings/:id", async (req, res) => {
    let  { id } = req.params;
      let deletedListing= await Listing.findByIdAndDelete(id);
      console.log(deletedListing);
    res.redirect("/listings");
});
//add review route 
app.post("/listings/:id/reviews",validateReview,wrapAsync(async(req,res)=>{
    let listing= await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review)
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    res.redirect(`/listings/${listing._id}`);
})
);
// delete route
app.delete("/listing/:id/reviews/:reviewId",wrapAsync(async(req,res)=>{
     let {id,review}=req.params;
     await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
     await Review.findByIdAndDelete(reviewId);
      res.redirect(`/listings/${id}`);
})
);
const port=9999;
app.listen(port,()=>{
    console.log("the Server is Running on a port:9999")
})
