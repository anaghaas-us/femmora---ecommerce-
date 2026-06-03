import axios from "axios"
import { useState } from "react"

function AddProduct() {

    const [product, setProduct] = useState({
        name: "",
        slug: "",
        description: "",
        price: "",
        discountPrice: "",
        stock: "",
        category: "",
        images: ""
    })

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value })
    }

    const addProduct = async () => {
        const res = await axios.post("http://localhost:3005/product/addproduct", product)
        alert(res.data.msg)
    }

    return (
        <div>
            <h2>Add Product</h2>
            <input name="name" placeholder="Name" onChange={handleChange} />
            <input name="slug" placeholder="Slug" onChange={handleChange} />
            <input name="description" placeholder="Description" onChange={handleChange} />
            <input name="price" placeholder="Price" onChange={handleChange} />
            <input name="discountPrice" placeholder="Discount Price" onChange={handleChange} />
            <input name="stock" placeholder="Stock" onChange={handleChange} />
            <input name="category" placeholder="Category" onChange={handleChange} />
            <input name="images" placeholder="Image URL" onChange={handleChange} />
            <button onClick={addProduct}> Add Product </button>

        </div>
    )
}

export default AddProduct