import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useState } from "react";
import { ASSETS } from "@/lib/assets";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'About', path: '/about' },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-muted-foreground'}`;

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-xl" aria-label="Primary navigation">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" aria-label="DonLabs home page">
            <img
              src={ASSETS.logoNav}
              alt="DonLabs logo"
              className="h-9 w-9 rounded-lg object-cover"
              width={36}
              height={36}
            />
            <span className="font-brand text-lg font-bold text-foreground">DonLabs</span>
          </Link>

          <div className="hidden items-center space-x-8 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                end={item.path === '/'}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <div className="hidden items-center space-x-2 lg:flex">
              <Button asChild>
                <Link to="/contact">Start a Project</Link>
              </Button>
            </div>

            {/* Mobile Menu */}
            <div className="flex items-center space-x-2 lg:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:bg-accent"
                    aria-label="Open navigation menu"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[90vw] max-w-sm border-border bg-background text-foreground sm:max-w-md">
                  <div className="mt-8 flex flex-col space-y-4">
                    {navItems.map((item) => (
                      <NavLink
                        key={item.label}
                        to={item.path}
                        end={item.path === '/'}
                        onClick={close}
                        className={({ isActive }) =>
                          `border-b border-border py-3 text-left text-lg transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-muted-foreground'}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                    <NavLink
                      to="/contact"
                      onClick={close}
                      className="border-b border-border py-3 text-left text-lg text-muted-foreground transition-colors hover:text-primary"
                    >
                      Contact
                    </NavLink>
                    <Button asChild className="mt-4 w-full">
                      <Link to="/contact" onClick={close}>Start a Project</Link>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
