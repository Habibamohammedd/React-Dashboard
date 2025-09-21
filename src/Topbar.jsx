import React from 'react'
import avatar1 from "./assets/avatar-icon.avif";


export default function Topbar() {
  return (
     <div className="topbar">
       
        <div className="search-section">
          <input type="text" placeholder="Search..." />
          <div className="search-user">
          <img src={avatar1} alt="user" /> 
            <p>Hello</p>
            <span>Morgan Oakley</span>
          </div>
        </div>

        <div className="user-section">
          <div className="user">
          <img src={avatar1} alt="user" /> 
            <span>Morgan Oakley</span>
          </div>
          <div className="buttons">
            <button className="new"><i className="fas fa-plus"></i> New</button>
            <button className="upload"><i className="fas fa-upload"></i> Upload</button>
            <button className="share"><i className="fas fa-share"></i> Share</button>
          </div>
        </div>
      </div>

  )
}
