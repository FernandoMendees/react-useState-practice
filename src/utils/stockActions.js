export function addStock(stock){
    return stock + 1;
}

export function removeStock(stock) {
    if (stock > 0) return stock - 1;

    return stock
}

export function resetStock() {
    return 0
}