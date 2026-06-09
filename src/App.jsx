import Header from "./components/Header";
import BalanceCard from "./components/BalanceCard";
import TransactionList from "./components/TransactionList";
import QuickActions from "./components/QuickActions";
import ServiceActions from "./components/ServiceActions";
import SavingChallengeCard from "./components/SavingChallengeCard";
import PromoCard from "./components/PromoCard";
import BottomNav from "./components/BottomNav";
function App() {
  return (
    <div className="app">
      <Header />
      <BalanceCard />
      <TransactionList />
      <QuickActions />
      <ServiceActions />
      <SavingChallengeCard />
      <PromoCard />
      <BottomNav />
    </div>
  );
}

export default App;
