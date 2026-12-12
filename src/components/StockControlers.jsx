const StockControlers = ({
    onAdd,
    onRemove,
    onReset
})=> {
    return (
        <div className="stock-controler">
            <div className="group-button">
                <button className="add" onClick={onAdd}>
                    Adicionar
                </button>
            </div>

            <div className="group-button">
                <button className="remove" onClick={onRemove}>
                    Remover
                </button>
            </div>

            <div className="group-button">
                <button className="reset" onClick={onReset}>
                    Zerar
                </button>
            </div>

        </div>
    )
}

export default StockControlers;