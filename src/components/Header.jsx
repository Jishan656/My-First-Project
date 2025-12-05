import { Link } from "react-router-dom";
import "./Header.css";
function Header() {
    let tabs = [
        { link: "/", label: "Home" },
        { link: "/hotel", label: "Hotels" },
        { link: "/contact", label: "Contact" },
        { link: "/about", label: "About" }
    ];
    return (
        <header>
            <h1>Hotel-Booking</h1>
            <nav>
                <ul>
                    {
                        tabs.map(({ link, label }, index) => {
                            return <li key={index}>
                                <Link to={link}>{label}</Link></li>
                        })
                    }
                </ul>
            </nav>
            <div id="btns">
                <button>Login</button>
            </div>
        </header>
    )
}

export default Header;