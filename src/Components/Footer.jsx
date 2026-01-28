import React from 'react'
import "./footer.css"

const Footer = () => {
  return (
    <div className='footer-style'>
        <div>
            <ol className='card'></ol>
            <h1>Compony</h1>
            <p>about Us</p>
             <p>careers</p>
             <p>Team</p>
             <p>swiggy one</p>
            <p>minis</p>
            <p>pyng</p>
        </div>
        <div>
            <ol className='card'></ol>
            <h1>contact us</h1>
            <p>help and support</p>
            <p>partner with us</p>
            <p>ride with us</p>
            
        </div>
        <div>
            <ol className='card'></ol>
            <h1>Legal</h1>
            <p>terms and conditions</p>
            <p>cookie policy</p>
            <p>privacy policy</p>
        </div>
    </div>
  )
}

export default Footer