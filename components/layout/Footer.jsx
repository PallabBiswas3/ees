import React from 'react'
import logo from "../images/logoEES.png";

function Footer() {
  return (
    <div className='footer'>
      <img src={logo}/>
      <h2>Electrical Engineering Society</h2>
      <p>Indian Institute of Technology , Kharagpur</p>
      <p>West Bengal - 721302</p>
      <div className='line'></div>
    </div>
  )
}

export default Footer