function TransactionItem({ transaction }) {
  return (
    <div className="transaction-item">
      <div className="transaction-left">
        <div className="transaction-icon"> {transaction.icon}</div>

        <div className="transaction-line">
          <h4>{transaction.title}</h4>
          <p className="transaction-date">{transaction.date}</p>
        </div>
      </div>

      <div className="transaction-right">
        <h4>{transaction.amount}</h4>
        <p>{transaction.status}</p>
      </div>
    </div>
  );
}

export default TransactionItem;
