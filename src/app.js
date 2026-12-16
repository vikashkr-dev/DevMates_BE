const express = require("express");
const { connectDB } = require("./config/database");
const app = express();
const User = require("./models/user");

app.use(express.json());

app.post("/sign-up", async (req, res) => {
  console.log(req.body);

  const user = new User(req.body);

  // const user = new User({
  //   firstName: "Vikash",
  //   lastName: "Kumar",
  //   emailId: "vikash@gmail.com",
  //   password: "vikash@123",
  // });
  try {
    await user.save();
    res.send("User sign up sucessfully!");
  } catch (error) {
    console.log("Geeting erroe while sending data", error);
  }
});

app.get("/user", async (req, res) => {
  const emailId = req.body.emailId;

  console.log(req.body.emailId);

  try {
    const user = await User.find({ emailId: emailId });
    console.log(user, " User ");
    if (user.length === 0) {
      res.status(404).send("User not found!");
    } else {
      res.send(user);
    }
  } catch (err) {
    res.status(400).send("somthing went wrong!");
  }
});

app.get("/feed", async (req, res) => {
  try {
    const allUser = await User.find({});
    if (allUser.length === 0) {
      res.status(404).send("We dont have any user right now!");
    } else {
      res.send(allUser);
    }
  } catch (err) {
    res.status(400).send("somthing went wrong!");
  }
});

// Delete API

app.delete("/user", async (req, res) => {
  const userId = req.body._id;
  try {
    const users = await User.deleteOne({ _id: userId });
    res.send("User deleted successfully!");
  } catch (error) {
    res.status(400).send("somthing went wrong!");
  }
});

//Update API
app.patch("/user", async (req, res) => {
  const { emailId, ...data } = req.body;

  if (!emailId) {
    return res.status(400).send("emailId is required!");
  }

  try {
    const user = await User.findOneAndUpdate({ emailId: emailId }, data, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!user) {
      return res.status(404).send("User not found!");
    }

    res.send(user);
  } catch (err) {
    res.status(400).send("Update failed: " + err.message);
  }
});

connectDB()
  .then(() => {
    console.log("Database connection established!");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.log("Database connection failed! ", err);
  });
