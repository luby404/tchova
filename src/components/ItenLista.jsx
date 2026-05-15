import "../styles/ItenLista.modules.css"

export default function ItenLista({ tipo, valor, desc }) {



    return (
        <div className={"lista_mv row " + tipo}>
            <div className="column">
                <span className="price">{
                    
                    tipo == "entrada"? "+" + valor : "-"+ valor
                
                }</span>
                <span className="desc">{desc}</span>
            </div>
            <div className={"status " + tipo}>
                {
                    tipo == "entrada" ? <i className="ri-arrow-up-line"></i> : <i className="ri-arrow-down-line"></i>
                }
            </div>
        </div>
    )
}