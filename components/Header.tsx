import AddSeries from "./AddSeries";
import NavLink from "./NavLink";
import Logo from "./ui/Logo";
import LogoutButton from "./ui/LogoutButton";

function Header() {
  return (
    <header className="space-y-4">
      <Logo />
      <div className="flex flex-wrap items-center justify-between gap-6">
        <nav className="bg-muted flex items-center gap-1 rounded-full p-1 max-sm:order-2">
          <NavLink type="watching" />
          <NavLink type="completed" />
          <NavLink type="stats" />
        </nav>

        <div className="flex items-center gap-2 max-sm:order-1 max-sm:w-full max-sm:justify-end">
          <AddSeries />
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}

export default Header;
