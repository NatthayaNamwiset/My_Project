import React from 'react'
import './New.css'
import Card from '../UI/Card/Card'
import new_data_products from '../Assets/new_arrivals'


const New = () => {
  return (
    <div className='new-arrivals' id='new-arrivals'>
        <h1>New Arrivals</h1>
        <div className="new-arrivals-item">
            {new_data_products.map((card,i)=>{
                return <Card key={i} id={card.id} name={card.name} image={card.image} material={card.material} />
            })}
        </div>
    </div>
  )
}

export default New
