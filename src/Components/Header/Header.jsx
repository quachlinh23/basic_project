import './Header.css'

export default function Header({title}) {
  return (
    <div className="HeaderContain">
        <div className="HeaderTop">
            <div className="HeaderLogo">
                <img 
                    src="./vite.svg" 
                    alt="" 
                    className="LogoImg" 
                />
                <span className="LogoName">{title}</span>
            </div>
            <div className="HeaderMenu">
                <ul>
                    <li className="HeaderMenuItem">Home</li>
                    <li className="HeaderMenuItem">Projects</li>
                    <li className="HeaderMenuItem">Articles</li>
                    <li className="HeaderMenuItem">Contact</li>
                </ul>
            </div>
        </div>
        <div className="HeaderBottom">
            <span className="HeaderBottomText">
                Frontend Developer With React
            </span>
        </div>
    </div>
  )
}
