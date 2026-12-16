const isAdminAuth = (req, res, next) => {
  console.log("admin authorization scope");
  const token = "xyzaa";
  const isAuthorized = token === "xyz";

  if (!isAuthorized) {
    res.status(404).send("Admin is not authorized!");
  } else {
    next();
  }
};

module.exports = { isAdminAuth };
