import NavItem from "./NavItem";
import navData from "../data/navData";

function BottomNav() {
  return (
    <footer className="bottom-nav">
      {navData.map((item) => (
        <NavItem key={item.id} item={item} />
      ))}
    </footer>
  );
}

export default BottomNav;
