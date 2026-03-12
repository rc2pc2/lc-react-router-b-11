import { NavLink } from "react-router-dom";

const navbarLinks = [
    { id: 1, path: "/", label: "Homepagge" },
    { id: 2, path: "/products", label: "Available Products" },
    { id: 2, path: "/about", label: "About usss" },
    { id: 3, path: "/contacts", label: "Contactssss" },
]

export default function MainNav() {

    return (
        <>

            <nav>
                <ul>
                    {navbarLinks.map((navbarElement) => (
                        <li key={navbarElement.id}>
                            <NavLink to={navbarElement.path}>
                                {navbarElement.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* <nav>
                <ul>
                    <li>
                        <NavLink to="/">Home-page</NavLink>
                        <NavLink to="/about">About-us</NavLink>
                        <NavLink to="/contacts">Contacts</NavLink>
                    </li>
                </ul>
            </nav> */}

        </>
    )

}