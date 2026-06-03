import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Products() {
    const [products, setProducts] = useState([])

    useEffect(() => {
        getProducts()
    }, [])

    const getProducts = async () => {
        const res = await axios.get("http://localhost:3005/product/products")
        setProducts(res.data)

    }

    return (
        <div>

            <h1>Products</h1>
            {
                products.map((item) => (
                    <div key={item._id}>
                        <h3>{item.name}</h3>
                        <p>{item.price}</p>
                        <Link to={`/product/${item.slug}`}>
                            View Product
                        </Link>

                    </div>
                ))
            }

        </div>
    )
}

export default Products