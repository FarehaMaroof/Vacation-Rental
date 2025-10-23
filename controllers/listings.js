const Listing=require("../models/listing");
// const { geocoding } = require('@maptiler/client');
const axios = require('axios');
require('dotenv').config();

const mapToken = process.env.MAP_TOKEN;



module.exports.index=async(req,res)=>{
    const allListings =await Listing.find({});
    res.render("listings/index.ejs",{ allListings });
}

module.exports.renderNewForm = (req,res)=>{
    console.log(req.user);
   res.render("listings/new.ejs")
};

module.exports.showListing = async (req,res)=>{
   let {id}=req.params;
   const listing=await Listing.findById(id).
   populate({
    path:"reviews",
    populate:{
        path:"author",
    },
})
   .populate("owner");
   if(!listing){
  req.flash("error"," Listing you requested for does not exist");
   return res.redirect("/listings");
   }
   console.log(listing);
   res.render("listings/show.ejs",{listing});
}

module.exports.createListing =
    async(req,res,next)=>{

        try {
    // 1️⃣ Geocode location via MapTiler
    const location = req.body.listing.location;
    const geoResponse = await axios.get(
      `https://api.maptiler.com/geocoding/${encodeURIComponent(location)}.json`,
      { params: { key: mapToken, limit: 1 } }
    );

    if (!geoResponse.data.features || geoResponse.data.features.length === 0) {
      req.flash("error", "Location not found.");
      return res.redirect("/listings/new");
    }

    const geometry = geoResponse.data.features[0].geometry;
    
        let filename=req.file.filename;
         let url=req.file.path;
        console.log(url,"..",filename)

     // we can use his way also: let {title, description,image,price,country,location}= req.body;
      const newListing=new Listing(req.body.listing)
      newListing.owner =req.user._id; 
      newListing.image={filename,url};  
     newListing.geometry = geometry;
     
       let savedList =await newListing.save();
       console.log(savedList);
          req.flash("success","new Listing Created");
          res.redirect("/listings");
          //now use this array of listing in new.ejs page
    }
    catch (err) {
    console.error(err);
    req.flash("error", "Something went wrong while creating the listing.");
    res.redirect("/listings/new");
  }
};

module.exports.renderEditForm =async(req,res)=>{
    let {id}=req.params;
     const listing=await Listing.findById(id);
     if(!listing){
  req.flash("error"," Listing you requested for does not exist");
   return res.redirect("/listings");
   }

   let originalImageUrl=listing.image.url;
   originalImageUrl=originalImageUrl.replace("/upload","/upload/h_300,w_250");
     res.render("listings/edit.ejs",{listing,originalImageUrl});
}

module.exports.updateListings =async (req,res)=>{
    // if(!req.body.listing){
    //         throw new ExpressError(400,"send valid data for listing")
    //     }
    let {id}=req.params;
    let listing= await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if(typeof req.file!=="undefined"){
    let filename=req.file.filename;
    let url=req.file.path;
    listing.image={filename,url};
    await listing.save();
    }
    
    req.flash("success","Listing Updated");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing=async(req,res)=>{
    let {id} =req.params;
    let deleteListings=await Listing.findByIdAndDelete(id);
    console.log(deleteListings);
    req.flash("success","Listing Deleted");
    res.redirect("/listings");
}