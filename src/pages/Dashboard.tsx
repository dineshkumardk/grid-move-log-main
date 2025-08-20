import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { FiltersBar } from "@/components/dashboard/FiltersBar";
import { 
  Package, 
  TrendingUp, 
  ArrowRightLeft, 
  Users, 
  AlertTriangle,
  Activity
} from "lucide-react";

export default function Dashboard() {
  const [filters, setFilters] = useState({
    dateRange: "30days",
    base: "all",
    equipmentType: "all"
  });

  // Mock data - in real app this would come from your backend
  const metrics = {
    openingBalance: 2847,
    closingBalance: 2956,
    netMovement: 109,
    purchases: 245,
    transferIn: 89,
    transferOut: 225,
    assigned: 1847,
    expended: 428
  };

  const handleNetMovementClick = () => {
    // TODO: Open detailed movement modal
    console.log("Opening net movement details");
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <div className="flex">
        <Navigation />
        
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-foreground mb-2">Command Dashboard</h1>
              <p className="text-muted-foreground">
                Real-time overview of military asset management across all bases
              </p>
            </div>

            {/* Filters */}
            <FiltersBar onFiltersChange={setFilters} />

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricCard
                title="Opening Balance"
                value={metrics.openingBalance.toLocaleString()}
                subtitle="Assets at period start"
                icon={Package}
                variant="default"
              />
              
              <MetricCard
                title="Closing Balance" 
                value={metrics.closingBalance.toLocaleString()}
                subtitle="Current asset count"
                icon={TrendingUp}
                variant="success"
                trend={{ value: 3.8, direction: "up" }}
              />
              
              <MetricCard
                title="Net Movement"
                value={`+${metrics.netMovement}`}
                subtitle="Click for breakdown"
                icon={ArrowRightLeft}
                variant="default"
                onClick={handleNetMovementClick}
              />
              
              <MetricCard
                title="Assets Assigned"
                value={metrics.assigned.toLocaleString()}
                subtitle="Currently deployed"
                icon={Users}
                variant="default"
              />
            </div>

            {/* Secondary Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricCard
                title="Purchases"
                value={metrics.purchases}
                subtitle="New acquisitions"
                icon={Package}
                variant="success"
              />
              
              <MetricCard
                title="Transfers In"
                value={metrics.transferIn}
                subtitle="Received from other bases"
                icon={TrendingUp}
                variant="default"
              />
              
              <MetricCard
                title="Transfers Out"
                value={metrics.transferOut}
                subtitle="Sent to other bases"
                icon={ArrowRightLeft}
                variant="warning"
              />
              
              <MetricCard
                title="Expended"
                value={metrics.expended}
                subtitle="Consumed/destroyed"
                icon={AlertTriangle}
                variant="destructive"
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-lg shadow-tactical p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Quick Actions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-tactical cursor-pointer">
                  <h3 className="font-medium text-foreground mb-2">Record Purchase</h3>
                  <p className="text-sm text-muted-foreground">Add new asset acquisition</p>
                </div>
                <div className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-tactical cursor-pointer">
                  <h3 className="font-medium text-foreground mb-2">Initiate Transfer</h3>
                  <p className="text-sm text-muted-foreground">Move assets between bases</p>
                </div>
                <div className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-tactical cursor-pointer">
                  <h3 className="font-medium text-foreground mb-2">Asset Assignment</h3>
                  <p className="text-sm text-muted-foreground">Assign to personnel</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}