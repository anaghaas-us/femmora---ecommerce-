let express = require("express")
let router = express.Router()

const data = require("../Controllers/UserController")

router.post("/register",data.register)
router.post("/login",data.login)

module.exports = router