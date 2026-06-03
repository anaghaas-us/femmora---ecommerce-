let express = require("express")
let router = express.Router()

const product = require("../Controllers/ProductController")

router.post("/addproduct",product.addProduct)
router.get("/products",product.getProducts)
router.get("/product/:slug",product.getProductBySlug)

module.exports = router