import React from 'react'
import './Item.css'

const Item = (props) => {
  return (
    <div className='item'>
      <img src={props.image} alt="" />
      <div className="describe">
          <p className='item-name'>{props.name}</p>
          <p className='item-material'>{props.material}</p>
          <div className="item-price">
             {props.price}
          </div>
      </div>
    </div>
  )
}

export default Item
