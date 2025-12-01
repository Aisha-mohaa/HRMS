router.get("/me", checkRole(["employee", "hr", "admin"]), (req, res) => {
  res.send("My profile");
});
