
import { Wallet, Sparkles } from "lucide-react";

function DashboardPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Wallet size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Finance Tracker
            </h1>
            <p className="text-sm text-muted">
              Your financial workspace
            </p>
          </div>
        </div>

        <section className="mt-12 rounded-2xl border border-border bg-surface p-8 sm:p-12">
          <div className="mx-auto max-w-xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles size={27} />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-foreground">
              Welcome to your dashboard!
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted">
              Your account is ready. We're preparing your financial
              workspace. Your accounts, transactions, budgets, and
              financial insights will live here.
            </p>

            <p className="mt-5 text-xs font-medium text-primary">
              Finance Tracker — Your finances, organized.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default DashboardPage;
