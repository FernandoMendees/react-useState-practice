const StockCard = ({amount}) => {
    return (
        <div className="card-stock">
            <strong>{amount}</strong>
            <span>Quantidade em estoque</span>
        </div>
    )
}

export default StockCard;