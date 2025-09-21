import React from 'react'

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2><i className="fa-solid fa-chess-board"></i> Dashboard</h2>
      <div className="sidebar-section">
        <a href="#"><i className="fas fa-home"></i> <span>Home</span></a>
        <a href="#"><i className="fas fa-user"></i> <span>Profile</span></a>
        <a href="#"><i className="fas fa-envelope"></i> <span>Messages</span></a>
        <a href="#"><i className="fas fa-history"></i> <span>History</span></a>
        <a href="#"><i className="fas fa-tasks"></i> <span>Tasks</span></a>
        <a href="#"><i className="fas fa-users"></i> <span>Communities</span></a>
      </div>
      <div className="sidebar-section">
        <a href="#"><i className="fas fa-cog"></i> <span>Settings</span></a>
        <a href="#"><i className="fas fa-question-circle"></i> <span>Support</span></a>
        <a href="#"><i className="fas fa-shield-alt"></i> <span>Privacy</span></a>
      </div>
    </div>
  )
}
