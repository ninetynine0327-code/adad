import React from 'react'

const ProductCard = (props) => {
  return (
    <div className='product-card'>
        <img src={props.image} alt="" />

        <div className='product-content'>
            <h2>{props.name}</h2>
            <p>Categories : {props.category}</p>
            <p className='price'>ราคา : {props.price} บาท</p>
        </div>
    
    </div>

  )
}

export default ProductCard