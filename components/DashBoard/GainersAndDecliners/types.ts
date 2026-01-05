export interface StockRow {
    stockName: string;
    lastPrice: string;
    change: string;
    changePercent: string;
    volume: string;
    rel: string;
}

export interface StockTableProps {
    title: string;
    data: StockRow[];
    isGainer: boolean;
}

