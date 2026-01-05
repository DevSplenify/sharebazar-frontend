export interface WatchlistStock {
    stockName: string;
    currentValue: string;
    change: string;
    volume: string;
    changePercent: string;
}

export interface Watchlist {
    id: string;
    name: string;
    stockCount: number;
    stocks: WatchlistStock[];
}

export interface WatchlistCardProps {
    watchlist: Watchlist;
    isExpanded: boolean;
    onToggleExpand: () => void;
    onEdit: () => void;
    onDelete: () => void;
}

