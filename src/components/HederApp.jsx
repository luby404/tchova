import "../styles/HeaderApp.modules.css"
import { Link, NavLink } from "react-router-dom"

export default function HeaderApp({ button, menu }) {
    return (
        <header className="row header_app">
            <span className="logo">Tchova</span>
            {
                button ? <Link className="button" to="d/home">Entrar</Link> : <></>
            }

            {
                menu ? <nav className="menu">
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
                </nav> : <></>
            }

        </header>
    )
}