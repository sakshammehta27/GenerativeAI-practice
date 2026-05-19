const express = require('express');
 const app = express();
  const airoutes=require("./routes/ai.routes")
app.get('/',(req,res)=>{
    res.send("hello world")
})

app.use('/ai',airoutes)

 module.exports=app
  