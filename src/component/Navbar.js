import PropTypes from 'prop-types'
import React, { Component } from 'react'
import { Link } from 'react-router-dom';
import logo from "../data/logo.jpg"
export default class Navbar extends Component {

  render() {
    return (
      <>
      <div className='logo'style={{height:"80px", backgroundColor:"black",  textAlign:'center'}}>
        < a href='/' > <img src={logo} alt='Pixel Press' style={{height:"70px", width:"190px",margin:"10px"}}></img></a>
      </div>
      <nav className="navbar navbar-expand-lg  justify-content-center  " style={{backgroundColor:"black"}}>
       
      <ul className="nav justify-content-center">  
      <li className="nav-item"><Link className="nav-link" to="/business">Business</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/entertainment">Entertainment</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/health">Health </Link></li>
      <li className="nav-item"><Link className="nav-link" to="/technology">Technology</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/science">Science</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/sports">Sports </Link></li>
      <li className="nav-item"><Link className="nav-link" to="/">General</Link></li>
        </ul>
      </nav>
      </>
    );
  }
}


