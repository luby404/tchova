import { useState } from "react"
import "../styles/Perfil.modules.css"


export default function Perfil() {

    const [view, setView] = useState(false)
    return (
        <>
            <div className="row">
                <nav className="contents_buttons row2">

                    <div className={"button_link " + (view ? "": "ative")} onClick={()=>setView(false)}>
                        <i className="ri-user-line"></i>
                        <span>Perfil</span>
                    </div>
                    
                    <div className={"button_link " + (view ? "ative": "")} onClick={()=>setView(true)}>
                        <i className="ri-lock-line"></i>
                        <span>Segurança</span>
                    </div>
                </nav>
            </div>
            <div className="abas">

                {
                    view ? <div className="view">
                        senha do usuario
                    </div> : <div className="view">
                        dados do usuario
                    </div>
                }


            </div>
        </>
    )
}