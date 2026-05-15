import "../styles/Modal.modules.css"

export default function Modal({ isOpen, title, form }) {
    return (
        <div className="overlay">
            <div className="modal column">
                <div className="row">
                    <span>{ title }</span>
                    <div className="button" onClick={()=>{isOpen(false)}}>
                        <i className="ri-close-line"></i>
                    </div>
                </div>
                {form}
            </div>
        </div>
    )
}