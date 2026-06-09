import TransactionItem from "./TransactionItem";
import transactionData from "../data/transactionData";

function TransactionList() {
  return (
    <section className="transaction-list">
      <div className="transList-right">
        {transactionData.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </section>
  );
}

export default TransactionList;
