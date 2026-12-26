 const express=require("express");
 const router=express.Router({mergeParams:true});
 const Review=require("../models/reviews.js");
 const wrapAsync=require("../utils/wrapAsync.js");
 const ExpressError=require("../utils/ExpressError.js");
 const Listing=require("../models/listing.js");
 const {validateReview,isLoggedIn,isReviewCreated}=require("../middleware.js");

const reviewController = require("../controllers/reviews.js");

//Post Review Route
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));
  
  //Delete Review Route
  router.delete("/:reviewId",isLoggedIn,isReviewCreated,wrapAsync(reviewController.deleteReview));

  module.exports=router;