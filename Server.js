const express=require("express")

const app=express() // server instance create karna

app.get('/',(req,res)=>{
    res.send("hello word")
})

app.listen(3000,() => {
    console.log("Server running on port 3000");
}) // server start karna 