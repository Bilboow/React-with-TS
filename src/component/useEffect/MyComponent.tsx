import { useEffect, useState } from "react"

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
};

const MyComponent = () => {
    const [data,setData] = useState<Product | null>(null)
    useEffect(()=>{
        const fetchData = async ()=>{
            try {
                const response = await fetch('https://dummyjson.com/products/1')
                const result = await response.json();
                setData(result)
            } catch (error) {
                console.log(error)
            }
        }

        fetchData()
    },[])
  return (
    <div>
        <h1>MyComponent</h1>
        {data ? <div>
            <p>ID: {data.id}</p>
            <p>Title: {data.title}</p>
            <p>Descrpition: {data.description}</p>
            <p>Price: {data.price}</p>
            <p>Disc: {data.discountPercentage}</p>
            <p>Rating: {data.rating}</p>
            <p>Stock: {data.stock}</p>
            <p>Brand: {data.brand}</p>
            </div>
        :<p>...Loding</p>}
    </div>
  )
}

export default MyComponent