import React from 'react'
import './Feed.css'

export default function Feed() {
  return (
    <div className="FeedContain">
      {/* Work Experience */}
      <div className="FeedContainTop">
        <h1 className="FeedContainTopTitle">
          Work Experience
        </h1>
        <span className="FeedContainTopDesc">
          <strong>Frontend Developer - TechCorp</strong><br />
          June 2023 - Present<br />
          - Developed responsive web applications using React.js<br />
          - Collaborated with UI/UX designers to implement modern layouts<br />
          - Optimized web performance and SEO<br /><br />

          <strong>Intern - Web Solutions</strong><br />
          Jan 2023 - May 2023<br />
          - Built small web projects using HTML, CSS, and JavaScript<br />
          - Assisted in code reviews and testing
        </span>
      </div>

      {/* OpenSource Work */}
      <div className="FeedContainBottom">
        <h1 className="FeedContainBottomTitle">
          OpenSource Work
        </h1>
        <span className="FeedContainBottomDesc">
          - Contributed to React-based UI libraries on GitHub<br />
          - Fixed bugs and added features to open-source projects<br />
          - Documented project guides and tutorials for developers<br />
          - Participated in Hacktoberfest 2023 with 5 pull requests
        </span>
      </div>
    </div>
  )
}