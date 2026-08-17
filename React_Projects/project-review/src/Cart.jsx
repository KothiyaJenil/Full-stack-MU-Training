import { useState } from "react";

const productsData = [
  {
    id: 1,
    name: "laptop",
    price: 50000,
    qty: 1
  },
  {
    id: 2,
    name: "phone",
    price: 15000,
    qty: 1
  },
]


export const Cart = () => {

  const [product, setProduct] = useState(productsData);

  const incrementQty = (id) => {
    setProduct(
      product.map(product => {
        return product.id === id ? { ...product, qty: product.qty + 1 } : product
      })
    )
  }

  const decrementQty = (id) => {
    setProduct(
      product.map(product => {
        return product.id === id ? { ...product, qty: product.qty <= 1 ? 1 : product.qty - 1 } : product
      })
    )
  }

  const remove = (id) => setProduct(product.filter((product) => product.id !== id));

  return (
    <>
      {
        product.map((curVal, idx) => {
          return (
            <div key={idx}>
              <h1>{curVal.name}</h1>
              <h3> price: {curVal.price}</h3>
              <h3> qty: {curVal.qty}</h3>
              <button onClick={() => decrementQty(curVal.id)}>-</button>
              <button onClick={() => incrementQty(curVal.id)}>+</button>
              <button onClick={() => remove(curVal.id)}>remove</button>
              <p>subTotal: {curVal.price * curVal.qty}</p>
            </div>
          )
        })
      }
    </>
  )
}
