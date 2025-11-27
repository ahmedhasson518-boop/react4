import React from "react";
import { NavLink } from "react-router-dom";
import About from './About';
import Contact from './Contact';
import Portfolio from './Portfolio';
export default function Nav() {


      function kali(){
        
      }


  return (
    <nav className="navbar navbar-expand-lg navbar-dark position-fixed  fixed-top  d-flex flex-wrap  px-5 py-4 fs-6  ">
        <NavLink className="navbar-brand ps-5 ms-3 fs-2  fw-bolder" href="#" to="/Start">    
        START FRAMEWORK
      </NavLink>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navMenu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navMenu">
        <ul className="navbar-nav ms-auto me-4 pe-5 fw-bolder">
          <li className="nav-item  px-2">
            <NavLink className={({ isActive })=>
                "nav-link px-2 white fw-bold " + (isActive ? "bg-success rounded-3 text-white" : "")} to="/About">ABOUT</NavLink>
          </li>
          <li className="nav-item  px-2">
            <NavLink className={({ isActive })=>
                "nav-link px-2 white fw-bold " + (isActive ? "bg-success rounded-3 text-white" : "")} to="/Portfolio">PORTFOLIO</NavLink>
          </li>
          <li className="nav-item  px-2">
            <NavLink className={({ isActive })=>
                "nav-link px-2 white fw-bold " + (isActive ? "bg-success rounded-3 text-white" : "")} to="/Contact">CONTACT</NavLink>
          </li>


        </ul>
      </div>
    </nav>
  );
}
