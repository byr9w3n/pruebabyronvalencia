import "../Header/Header.css"

const Header = () => {
return (
    <header>
        <nav className="navbar__container">
            <p className="navbar__logo">Portafolio - Web</p>
            <ul className="navbar__menu">
                <li><a href="#">Home</a></li>
                <li><a href="#">Skills</a></li>
                <li><a href="#">Projects</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
        </nav>
    </header>
)
}

export default Header
