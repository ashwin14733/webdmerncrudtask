const express = require("express");
const routes = express.Router();
const modelfile = require('../model/model')

routes.get("/", (req,res)=>{
    res.json("Welcome to the Mern Crud Project.....")
})


routes.post("/pushing", async (req,res)=>{
   try {
     const pushingtodb = new modelfile(req.body);
    await pushingtodb.save();
    res.json("Data Added Successfully")
   } catch (error) {
    console.log(error);
    
   }

})

routes.get("/getting", async (req,res)=>{
   try {
     const gettingfromdb = await modelfile.find();
     res.json(gettingfromdb)
   } catch (error) {
    console.log(error);
    
   }

})


routes.put("/updating/:id", async (req,res)=>{
   try {
        await modelfile.findByIdAndUpdate(req.params.id, req.body,{new:true})
        res.json("Data Updated Successfully")
   } catch (error) {
    console.log(error);
    
   }

})


routes.delete("/deleting/:id", async (req,res)=>{
   try {
        await modelfile.findByIdAndDelete(req.params.id)
        res.json("Data Deleted Successfully")
   } catch (error) {
    console.log(error);
    
   }

})

module.exports = routes