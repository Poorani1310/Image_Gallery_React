import React from 'react'
import "./Img_card.css"

const Img_card = (props) => 
{
    return (
    <div className='img_card'>
      <img src={props.path} alt="image"/>
      <h3>{props.name}</h3>
      <p>{props.desc}</p>
    </div>
  )
}

export default Img_card
