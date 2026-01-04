import { Transaction } from "./types";

export const transactions: Transaction[] = [
  {
    id: 1,
    type: "SELL",
    bot: "Bot: Aggressive Bot",
    time: "8:28:17 PM",
    amount: "RS 3,155.068",
    shares: "48 Shares",
    price: "@65.75",
  },
  {
    id: 2,
    type: "BUY",
    bot: "Market Maker",
    time: "8:30:45 PM",
    amount: "RS 2,980.500",
    shares: "50 Shares",
    price: "@59.61",
  },
  {
    id: 3,
    type: "SELL",
    bot: "Swing Trader",
    time: "8:32:30 PM",
    amount: "RS 3,200.150",
    shares: "100 Shares",
    price: "@32.00",
  },
  {
    id: 4,
    type: "BUY",
    bot: "Long Investor",
    time: "8:35:10 PM",
    amount: "RS 5,000.000",
    shares: "75 Shares",
    price: "@66.67",
  },
];

