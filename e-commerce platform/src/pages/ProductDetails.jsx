import axios from "axios"

import { useEffect, useState } from "react"

import { useParams } from "react-router-dom"


function ProductDetails() {

    const { slug } = useParams();

 const [product, setProduct] = useState({});


  useEffect(() => {

    fetchProduct()

  }, [])


  const fetchProduct = async () => {

const res = await axios.get(`http://localhost:3005/product/product/${slug}`)

setProduct(res.data)

  }


  return (

    <div>

<h1>{product.name}</h1>

  <h6>{product.description}</h6>

 <h6>Price : ₹{product.price}</h6>

 <h6>Category : {product.category}</h6>

  <h6>Stock : {product.stock}</h6>

    </div>

  )

}


export default ProductDetails