router.get("/all-employees", checkRole(["hr", "admin"]), (req, res) => {
  res.send("Employees list");
});
