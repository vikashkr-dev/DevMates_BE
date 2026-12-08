const express = require("express");

const app = express();

app.get("/user/:name/:age/:city", (req, res) => {
  console.log(req.params);
  res.send("User get successfully");
});

app.get("/user/name", (req, res) => {
  res.send("User name get successfully!");
});

app.post("/user", (req, res) => {
  res.send("Data store sucessgullys");
});
// app.use("/test",(req,res)=>{
//     res.send('Hello World');
// })

// app.use("/hello", (req,res)=>{
//     res.send('Hello from hello route');
// })

// app.use("/", (req,res)=>{
//     res.send('Hello from root route');
// })

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
