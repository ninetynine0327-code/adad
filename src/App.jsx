import React from 'react'
import products from './data/products'
import ProductCard from './components/ProductCard'

const App = () => {
  return (
    <div className='container'>
        <h1 className='title'>My online Store Shop</h1>
        <p className='subtitle'>Show Products</p>

        <div>
            {products.map((prod) => (
                <ProductCard
                key={prod.id}
                name={prod.name}
                price={prod.price}
                category={prod.category}
                image={prod.image}
                />
            ))}
        </div>  
    </div>
  )
}

export default App