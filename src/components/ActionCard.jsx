function ActionCard({ quickActs }) {
  return (
    <div className="action-card">
      <div className="action-icon">{quickActs.icon}</div>

      <p>{quickActs.title}</p>
    </div>
  );
}
export default ActionCard;
