import type { PropsWithChildren } from "react";
import Navbar from "../components/navigation/Navbar";
import { cvConfig } from "../data/portfolio";
import type { NavigationItem } from "../types/portfolio";

interface SiteLayoutProps extends PropsWithChildren {
  navigationItems: NavigationItem[];
}

function SiteLayout({ children, navigationItems }: SiteLayoutProps) {
  return (
    <div className="site-layout" id="top">
      <div className="container">
        <Navbar items={navigationItems} cvConfig={cvConfig} />
        <main>{children}</main>
      </div>
    </div>
  );
}

export default SiteLayout;
