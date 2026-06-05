import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(props) {
  return (
     <div>
        <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{props.title}</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
               <li className="nav-item me-5">
              <Link className="nav-Link" to="/">{props.info}</Link>
            </li>
         
            <li className="nav-item">
              <Link className="nav-Link active" aria-current="page" to="/about">{props.tag}</Link>
            </li>
          </ul>
          {/* <form classNameName="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form> */}
          <div className={`form-check form-switch text-${props.mode === 'light'?'dark':'light' }`}>
            <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={props.toggle} />
            <label className="form-check-label" htmlFor="switchCheckDefault">Enable Dark Mode</label>
          </div>
          <a href="https://your-site.com/about" target="_blank" rel="noreferrer">
            Share this page
          </a>
          <button onClick={() => navigator.clipboard.writeText(window.location.href)}>
            Copy share link
          </button>
        </div>
      </div>
    </nav>
    </div>
  )
}