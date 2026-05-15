import { useState } from "react"
import ItenLista from "../components/ItenLista"
import Modal from "../components/Modal"
import "../styles/Home.modules.css"

import { formatarMoeda } from "../utils/formaters.js"

export default function Home() {

    const [isOpen, setStateModal] = useState(false)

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
        },
        {
            tipo: "entrada",
            valor: 100,
            data: "12-05-2026 11:45",
            descricao: "Compra de Fones"
        }
    ]

    const total = 1000


    return (
        <>
            <div className="content_Home row">

                <div className="column">
                    <strong className="price">{formatarMoeda(total)}</strong>
                    <span className="descricao">Movimentações de hoje</span>
                </div>

                <div className="float_button">
                    <div className="button" onClick={()=>{setStateModal(true)}}>
                        <i className="ri-add-line"></i>
                        <span>Adicionar</span>
                    </div>
                </div>

            </div>
            <div className="row">
                <span className="text">Ultimas Movimentações</span>
            </div>


            <div className="content_Movimentations">

                {
                    movimentacaoes.map((e)=>{
                        return <ItenLista tipo={e.tipo} valor={formatarMoeda(e.valor)} desc={e.descricao}/>
                    })
                }
                

            </div>
            
            {
                isOpen? <Modal isOpen={setStateModal} title="Nova transação" form={
                    <form action="" className="grid_form column">
                    <div className="row2">
                        <div className="entry column">
                            <span>Tipo</span>
                            <select name="tipo" id="" required className="input">
                                <option value="">Entrada</option>
                                <option value="">Saida</option>
                            </select>
                        </div>
                        <div className="entry column">
                            <span>Valor</span>
                            <input type="number" className="input" min={0} max={0} required placeholder="Valor" />
                        </div>
                    </div>
                    <div className="entry column">
                        <span>Descrição</span>
                        <textarea name="desc" id="" required placeholder="Descrição"></textarea>
                    </div>
                    <div className="row">
                        <span></span>
                        <button className="button">
                            <i className="ri-add-line"></i>
                            <span>Adicionar</span>
                        </button>
                    </div>
                </form>
                } /> : <></>
            }
        </>
    )
}