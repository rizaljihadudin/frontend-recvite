import logo from '../assets/logo_rcvite.png';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="RecVite logo" className="h-20 w-auto" />
          {/* <span className="text-xl font-bold tracking-tight">
            <span className="text-primary">Rec</span>
            <span className="text-foreground">Vite</span>
          </span> */}
        </div>

        {/* Nav Links */}
        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href="#upload"
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Upload CV
          </a>
          <a
            href="#interview"
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Mock Interview
          </a>
          <a
            href="#upload"
            className="ml-2 inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-[#4338CA]"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
