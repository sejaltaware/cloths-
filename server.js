const express =require("express"); 
let server = express();
server.get("/", (req, res) =>{
    res.json("Hello World");
})
server.get("/health", (req, res) =>{
    res.json("OK,server is up and running");
})





server.get("/cloths",(req,res)=>{
res.sendFile( "./index2.html",{root:__dirname} );
});

server.get("/shirts",(req,res)=>{
res.sendFile( "./shirts.html",{root:__dirname} );
});

server.get("/jeans",(req,res)=>{
res.sendFile( "./jeans.html",{root:__dirname} );
})

server.get("/kurtis",(req,res)=>{
res.sendFile( "./kurtis.html",{root:__dirname} );
})

 server.listen(5000, () =>{ 
    console.log("Server started on port 5000");
 })