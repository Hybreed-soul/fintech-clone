import accountData from "../data/accountData";

function BalanceCard() {
  return (
    <section className="balance-card">
      <div className="balance-content">
        <div className="balance-left">
          <div className="balance-top">
            <p>Available Balance</p>
            <span>👁️</span>
          </div>

          <h1 className="balance-amount">
            ₦{accountData.balance.toLocaleString()}
          </h1>
        </div>

        <div className="balance-right">
          <button className="history-btn">Transaction History</button>
          <button className="add-money-btn">+ Add Money</button>
        </div>
      </div>
    </section>
  );
}

export default BalanceCard;
