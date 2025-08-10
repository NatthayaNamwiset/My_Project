import React from 'react'
import './Card.css'

const Card = (props) => {
  return (
    <div className='card'>
        <img src={props.image} alt="" />
        <div className="describe">
            <p className="card-name">{props.name}</p>
            <p className="card-material">{props.material}</p>
        </div>
    </div>
  )
}

export default Card
