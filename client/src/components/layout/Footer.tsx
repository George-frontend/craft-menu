import { Link } from "react-router-dom"
export const Footer = () => {

    return (
        <footer>
            <span>Craft Menu</span>
            <Link to="/terms-of-service">Terms of service</Link>
            <p>© 2026 All rights reserved</p>
        </footer>
    )
}
