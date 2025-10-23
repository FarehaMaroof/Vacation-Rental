const express =require("express");
const router =express.Router();
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError=require("../utils/ExpressError.js")
const { listingSchema }=require("../schema.js")
const Listing=require("../models/listing.js");
const {isLoggedIn,  isOwner,validateListing}=require("../middleware.js")
const listingController= require("../controllers/listings.js");
const multer =require('multer');
const {storage}=require("../cloudConfig.js")
const upload=multer({storage});

//index route and create route
router.route("/")
.get(wrapAsync(listingController.index))
.post( 
    isLoggedIn,
    upload.single('listing[image]'),
     validateListing,
    wrapAsync(listingController.createListing)
);

//new route is kept above show route because if its kept below show route it will take new route as id
router.get("/new", isLoggedIn, listingController.renderNewForm);

//show route,update ,delete
router.route("/:id")
.get(wrapAsync(listingController.showListing)
).put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.updateListings)
).delete(
    isLoggedIn,
     isOwner,
     wrapAsync(listingController.destroyListing))





//edit route
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm))




module.exports=router;