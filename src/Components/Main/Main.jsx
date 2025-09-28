import Rightbar from '../Rightbar/Rightbar'
import Sidebar from '../Sidebar/Sidebar'
import Feed from '../Feed/Feed'
import './Main.css'
export default function Main() {
  return (
    <div className="MainContain">
      <Sidebar />
      <Feed />
      <Rightbar />
    </div>
  )
}
