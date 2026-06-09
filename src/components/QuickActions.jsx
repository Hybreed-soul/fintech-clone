import ActionCard from "./ActionCard";
import quickActionData from "../data/quickActionData";

function QuickActions() {
  return (
    <section className="quick-actions">
      {quickActionData.map((quickActs) => (
        <ActionCard key={quickActs.id} quickActs={quickActs} />
      ))}
    </section>
  );
}

export default QuickActions;
