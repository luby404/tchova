import "../styles/BottomNavBar.modules.css"
import { NavLink } from "react-router-dom"

export default function BottomNavBar() {
    return (
        <div className="navbar">

            <NavLink
                to="home"
                className={({ isActive }) =>
                    isActive ? "ative" : ""
                }
            >
                <i className="ri-home-line"></i>
                <span>Home</span>
            </NavLink>

            <NavLink
                to="relatorios"
                className={({ isActive }) =>
                    isActive ? "ative" : ""
                }
            >
                <i className="ri-line-chart-line"></i>
                <span>Relatorios</span>
            </NavLink>

            <NavLink
                to="perfil"
                className={({ isActive }) =>
                    isActive ? "ative" : ""
                }
            >
                <i className="ri-user-line"></i>
                <span>Perfil</span>
            </NavLink>

        </div>
    )
}