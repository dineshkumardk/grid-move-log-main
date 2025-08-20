import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  ArrowRightLeft, 
  Users, 
  Settings,
  FileText,
  BarChart3
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
    description: "Overview and metrics"
  },
  {
    title: "Purchases",
    href: "/purchases",
    icon: ShoppingCart,
    description: "Asset procurement"
  },
  {
    title: "Transfers",
    href: "/transfers",
    icon: ArrowRightLeft,
    description: "Inter-base movements"
  },
  {
    title: "Assignments",
    href: "/assignments",
    icon: Users,
    description: "Personnel assignments"
  },
  {
    title: "Reports",
    href: "/reports",
    icon: BarChart3,
    description: "Analytics and reports"
  },
  {
    title: "Audit Log",
    href: "/audit",
    icon: FileText,
    description: "Transaction history"
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    description: "System configuration"
  }
];

export function Navigation() {
  return (
    <nav className="bg-card border-r border-border shadow-tactical min-h-screen w-64">
      <div className="p-4">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
          Operations
        </h2>
        <ul className="space-y-2">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <NavLink
                to={item.href}
                end={item.href === "/"}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-tactical group",
                    isActive
                      ? "bg-accent text-accent-foreground shadow-tactical"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={cn("h-5 w-5", isActive ? "text-accent-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-xs text-muted-foreground">{item.description}</div>
                    </div>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}