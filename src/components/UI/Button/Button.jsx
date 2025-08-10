import React from 'react'
import './Button.css'

const Button = ({ type = "button", onClick, children }) => {
  return (
    <button className="custom-button" type={type} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
