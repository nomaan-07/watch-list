import AddSeries from "./AddSeries";
import NavLink from "./NavLink";

function Header() {
  return (
    <header className="flex items-center justify-between">
      <nav className="flex items-center gap-1 rounded-full bg-muted p-1">
        <NavLink type="watching" />
        <NavLink type="completed" />
      </nav>

      <AddSeries />
    </header>
  );
}

export default Header;
