const transactions = [
  { tx_id: "t1", amount: "1200", currency: "BDT", completed: true },
  { tx_id: "t2", amount: "450", currency: "BDT", completed: false },
  { tx_id: "t3", amount: "800.5", currency: "BDT", completed: true },
];

const amountbd = transactions
  .filter((tx) => tx.completed)
  .map((tx) => ({
    id: tx.tx_id,
    amountbd: Number(tx.amount),
  }));
console.log(amountbd);
