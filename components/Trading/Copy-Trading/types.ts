export interface Trader {
  id: number;
  name: string;
  rank: string;
  performance: string;
  roi30d: string;
  aum: string;
  mdd30d: string;
  sharpeRatio: string;
  isSelected?: boolean;
}

export interface Transaction {
  id: number;
  type: "SELL" | "BUY";
  bot: string;
  time: string;
  amount: string;
  shares: string;
  price: string;
}

