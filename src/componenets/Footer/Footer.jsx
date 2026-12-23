import "../Footer/Footer.css";

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="footer__container">
                <div className="footer__brand">
                    <p className="footer__logo">© All rights reserved - ByronTosh</p>
                </div>

                <div className="footer__links">
                    <ul className="footer__menu">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">LinkedIn</a></li>
                        <li><a href="#">GitHub</a></li>
                        <li><a href="#">WhatsApp</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer
