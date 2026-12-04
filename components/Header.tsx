import AddSeries from "./AddSeries";
import NavLink from "./NavLink";
import Logo from "./ui/Logo";
import LogoutButton from "./ui/LogoutButton";

function Header() {
  return (
    <header className="space-y-4">
      <Logo />
      <div className="flex items-center justify-between">
        <nav className="bg-muted flex items-center gap-1 rounded-full p-1">
          <NavLink type="watching" />
          <NavLink type="completed" />
        </nav>

        <div className="flex items-center gap-2">
          <AddSeries />
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}

export default Header;
