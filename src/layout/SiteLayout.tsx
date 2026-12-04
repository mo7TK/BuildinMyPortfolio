import type { PropsWithChildren } from "react";
import Navbar from "../components/navigation/Navbar";
import type { NavigationItem } from "../types/types-portfolio";

interface SiteLayoutProps extends PropsWithChildren {
  navigationItems: NavigationItem[];
}

function SiteLayout({ children, navigationItems }: SiteLayoutProps) {
  return (
    <div className="site-layout" id="top">
      <div className="container">
        <Navbar items={navigationItems} />
        <main>{children}</main>
      </div>
    </div>
  );
}

export default SiteLayout;
