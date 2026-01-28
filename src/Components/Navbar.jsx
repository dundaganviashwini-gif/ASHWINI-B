import React from 'react'
import "./navbar.css"

const Navbar = () => {
  return (
    <div>
        <div className='main'>
            <div>
                 <img className='logo' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQemB1Bl7qapmRPy1oKbW8LC8qWG5cQtFGbQ&s" alt="logo" />
            </div>
            <div>
                <ol className='ol-style'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>contact us</li>
                    <li>Location</li>
                    <li><button className='button'>Login</button></li>
                </ol>
            </div>
        </div>
       
    </div>
  )
}

export default Navbar