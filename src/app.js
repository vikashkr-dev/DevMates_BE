const express = require("express");

const app = express();

app.use("/admin", (req, res, next) => {
  console.log("admin authorization scope");
  const token = "xyz";
  const isAuthorized = token === "xyz";

  if (!isAuthorized) {
    res.status(404).send("Admin is not authorized!");
  } else {
    next();
  }
});

app.get("/user", (req, res, next) => {
  res.send("All user sent!");
});

app.get("/admin/getAllData", (req, res, next) => {
  res.send("Admin All data sent!");
});

app.get("/admin/deleteAllData", (req, res, next) => {
  res.send("All data deleted!");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
