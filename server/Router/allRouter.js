let express = require("express");

let router = express.Router();

const data = require("../Controllers/UserController");

router.post("/register", data.register);

router.post("/login", data.login);

router.get("/users", data.getUsers);

router.get("/user/:id", data.getUserById);

router.put("/update/:id", data.updateUser);

router.delete("/delete/:id", data.deleteUser);

module.exports = router;