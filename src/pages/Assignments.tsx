import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";

export default function Assignments() {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <div className="flex">
        <Navigation />
        
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-20">
              <h1 className="text-3xl font-bold text-foreground mb-4">Assignments & Expenditures</h1>
              <p className="text-muted-foreground mb-8">
                Personnel assignment and asset expenditure tracking
              </p>
              <div className="bg-card rounded-lg shadow-tactical p-8 border border-border">
                <p className="text-foreground">
                  This module will manage asset assignments to personnel and track expenditures.
                  Features will include assignment workflows, expenditure logging, and accountability tracking.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}