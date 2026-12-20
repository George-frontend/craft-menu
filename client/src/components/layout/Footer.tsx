import { Link } from "react-router-dom"
export const Footer = () => {

    return (
        <footer className="flex flex-row">
            <span>Craft Menu</span>
            <Link to="terms-of-service">Terms of service</Link>
            <p>© 2026 All rights reserved</p>
        </footer>
    )
}