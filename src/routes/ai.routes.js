const express=require('express');
const router=express.Router();
const aicontroller=require("../controllers/ai.controller"); 


 router.get("/get-response",aicontroller.getresponse)
module.exports=router;