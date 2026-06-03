const Product = require("../Models/ProductSchema")

const addProduct = (req, res) => {
    let data = new Product({
        name: req.body.name,
        slug: req.body.slug,
        description: req.body.description,
        price: req.body.price,
        discountPrice: req.body.discountPrice,
        stock: req.body.stock,
        category: req.body.category,
        images: req.body.images
        
    })
    data.save()
        .then((result) => {
            res.json({
                msg: "Product Added",
                product: result
            })
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

const getProducts = (req, res) => {
    Product.find({ })
        .then((result) => {
            res.json(result);
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

const getProductBySlug = (req, res) => {
    Product.findOne({ slug: req.params.slug })
        .then((result) => {
            res.json(result)
        })

        .catch((error) => {
            res.json({
                err: error
            })
        })
}

module.exports = { addProduct, getProducts, getProductBySlug }