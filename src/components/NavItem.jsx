function NavItem({ item }) {
  return (
    <div className={item.active ? "nav-item active-nav" : "nav-item"}>
      <div className="nav-icon">{item.icon}</div>
      <div className="nav-title">{item.title}</div>
    </div>
  );
}

export default NavItem;
