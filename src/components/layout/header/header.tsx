import { HeaderLogo, HeaderNav, HeaderActions } from "./index";

export default function Header() {
  return (
    <header className="fixed top-4 mob-land:top-3 left-0 right-0 z-50 w-full max-w-360 mx-auto px-5 sm-lap:max-w-full mob-land:px-3">
      <div className="bg-bg-card rounded-xl">
        <div className="relative flex items-center justify-between h-14 px-5">
          <HeaderLogo />
          <div className="desk-only absolute left-1/2 -translate-x-1/2">
            <HeaderNav />
          </div>
          <div className="flex items-center ml-auto">
            <HeaderActions />
          </div>
        </div>
      </div>
    </header>
  );
}
