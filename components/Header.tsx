import AddSeries from "./AddSeries";
import NavLink from "./NavLink";
import Logo from "./ui/Logo";

function Header() {
  return (
    <header className="space-y-4">
      <Logo />
      <div className="flex items-center justify-between">
        <nav className="bg-muted flex items-center gap-1 rounded-full p-1">
          <NavLink type="watching" />
          <NavLink type="completed" />
        </nav>

        <AddSeries />
      </div>
    </header>
  );
}

export default Header;
