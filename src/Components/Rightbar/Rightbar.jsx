import React from 'react'
import './Rightbar.css'

export default function Rightbar() {
  return (
    <div className="RightbarContain">
        {/* Phần Education */}
        <div className="RightbarContainTop">
            <h1 className="RightbarContainTopTitle">Education</h1>
            <span className="RightbarContainTopDesc">
                <strong>University of Technology</strong><br />
                Bachelor of Computer Science<br />
                2020 - 2024<br />
                GPA: 3.8/4.0
            </span>
        </div>

        {/* Phần Courses / Projects */}
        <div className="RightbarContainBottom">
            <h1 className="RightbarContainBottomTitle">Courses & Projects</h1>
            <span className="RightbarContainBottomDesc">
                - Web Development (React, Node.js)<br />
                - Data Structures & Algorithms<br />
                - Mobile App Development (Flutter)<br />
                - Open Source Contribution: GitHub Projects
            </span>
        </div>
    </div>
  )
}