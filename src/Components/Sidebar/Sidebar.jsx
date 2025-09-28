import React from 'react'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <div className="SidebarContain">
      <h1 className="SidebarContainTitle">Projects</h1>
      <ul className="SidebarMenu">
        <li className="SidebarMenuItem">Social Media</li>
        <li className="SidebarMenuItem">Calculator</li>
        <li className="SidebarMenuItem">Quiz App</li>
        <li className="SidebarMenuItem">Calendar</li>
        <li className="SidebarMenuItem">Drug store</li>
      </ul>
    </div>
  )
}