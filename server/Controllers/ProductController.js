const Product = require("../Models/ProductSchema");


// ADD PRODUCT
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
    });

    data.save()
        .then((result) => {
            res.json({
                msg: "Product Added",
                product: result
            });
        })
        .catch((error) => {
            res.json({
                err: error
            });
        });
};


// GET ALL PRODUCTS
const getProducts = (req, res) => {
    Product.find({})
        .then((result) => {
            res.json(result);
        })
        .catch((error) => {
            res.json({
                err: error
            });
        });
};


// GET PRODUCT BY SLUG
const getProductBySlug = (req, res) => {
    Product.findOne({ slug: req.params.slug })
        .then((result) => {
            if (!result) {
                return res.status(404).json({
                    msg: "Product not found"
                });
            }

            res.json(result);
        })
        .catch((error) => {
            res.status(500).json({
                err: error
            });
        });
};


// GET PRODUCT BY ID
const getProductById = (req, res) => {
    Product.findById(req.params.id)
        .then((result) => {
            if (!result) {
                return res.status(404).json({
                    msg: "Product not found"
                });
            }

            res.json(result);
        })
        .catch((error) => {
            res.status(500).json({
                err: error
            });
        });
};


// UPDATE PRODUCT
const updateProduct = (req, res) => {
    Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    )
        .then((product) => {

            if (!product) {
                return res.status(404).json({
                    msg: "Product not found"
                });
            }

            res.json({
                msg: "Product Updated Successfully",
                product: product
            });
        })
        .catch((error) => {
            console.log(error);

            res.status(500).json({
                msg: "Server Error",
                err: error
            });
        });
};


// DELETE PRODUCT
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                msg: "Product not found"
            });
        }

        res.status(200).json({
            msg: "Product Deleted Successfully"
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            msg: "Server Error"
        });
    }
};


// EXPORT
module.exports = {
    addProduct,
    getProducts,
    getProductBySlug,
    getProductById,
    updateProduct,
    deleteProduct
};