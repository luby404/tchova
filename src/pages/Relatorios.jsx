import "../styles/Relatorios.modules.css"
import ItenLista from "../components/ItenLista"
import { formatarMoeda } from "../utils/formaters"
import Modal from "../components/Modal"
import { useState } from "react"


export default function Relatorios() {

    const [isOpen, setIsOpen] = useState(false)

    const resumo = [
        {
            valor: 0,
            label: "Total de Entradas"
        },
        {
            valor: 0,
            label: "Total de Saidas"
        },
        {
            valor: 0,
            label: "Movimentação"
        },
        {
            valor: 0,
            label: "Total em Caixa"
        },
    ]

    const movimentacaoes = [
        {
            tipo: "entrada",
            valor: 100,
            data: "12-05-2026 11:45",
            descricao: "Compra de Fones"
        },
        {
            tipo: "saida",
            valor: 100,
            data: "12-05-2026 11:45",
            descricao: "Compra de Fones"
        },
        {
            tipo: "entrada",
            valor: 100,
            data: "12-05-2026 11:45",
            descricao: "Compra de Fones"
        },
        {
            tipo: "entrada",
            valor: 100,
            data: "12-05-2026 11:45",
            descricao: "Compra de Fones"
        }
    ]

    return (
        <>
            <div className="grid_resumo">

                {resumo.map((el) => {
                    return <div className="card column">
                        <strong>{formatarMoeda(el.valor)}</strong>
                        <span>{el.label}</span>
                    </div>
                })}

            </div>

            <div className="row">
                <span className="text">Movimentações</span>
                <button className="button"onClick={()=>{setIsOpen(true)}}>
                    <i className="ri-filter-line"></i>
                    <span>Filtrar</span>
                </button>
            </div>

            <div className="content_Movimentations">

                {
                    movimentacaoes.map((e) => {
                        return <ItenLista tipo={e.tipo} valor={formatarMoeda(e.valor)} desc={e.descricao} />
                    })
                }


            </div>

            {isOpen ? <Modal title="Filtrar Movimentações" form={
                    <form action="" className="grid_form column">
                        <div className="row2">
                            <div className="entry column">
                                <span>Data de inicio</span>
                                <input type="date" name="start" required className="input" />
                            </div>
                            <div className="entry column">
                                <span>Data de inicio</span>
                                <input type="date" name="start" required className="input" />
                            </div>
                        </div>

                        <div className="row">
                            <span></span>
                            <button className="button">
                                <i className="ri-filter-line"></i>
                                <span>Filtrar</span>
                            </button>
                        </div>
                    </form>
                } isOpen={setIsOpen} /> : <></>
            }

        </>
    )
}