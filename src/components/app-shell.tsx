"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/lib/data";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f6f7f3] text-[#172033]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-[#d8dfd4] bg-[#fbfcf8] px-4 py-5 xl:block">
        <Brand />
        <nav className="mt-6 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                  active
                    ? "bg-[#e7f2eb] text-[#1f513f] ring-1 ring-[#c6d8ca]"
                    : "text-[#526052] hover:bg-white hover:text-[#172033]"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <header className="sticky top-0 z-30 border-b border-[#d8dfd4] bg-[#fbfcf8]/95 backdrop-blur xl:ml-72">
        <div className="flex min-h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            aria-label="Abrir menu"
            onClick={() => setOpen(true)}
            className="focus-ring rounded-lg border border-[#cad4c7] bg-white p-2 text-[#172033] xl:hidden"
          >
            <Menu size={20} />
          </button>
          <div className="hidden xl:block">
            <p className="text-xs uppercase tracking-[.18em] text-[#637064]">InvestBrasil Pro</p>
            <p className="text-sm text-[#637064]">Dados, educação e acompanhamento de carteira</p>
          </div>
          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-3">
            <label className="relative hidden w-full max-w-md sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7a8578]" size={18} />
              <input
                placeholder="Buscar ações, FIIs, ETFs, cripto..."
                className="focus-ring w-full rounded-lg border border-[#cad4c7] bg-white py-2 pl-10 pr-3 text-sm text-[#172033] placeholder:text-[#7a8578]"
              />
            </label>
            <Link
              href="/premium"
              className="focus-ring whitespace-nowrap rounded-lg bg-[#1f513f] px-4 py-2 text-sm font-semibold text-white"
            >
              Assinar Premium
            </Link>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 bg-black/25 xl:hidden">
          <div className="h-full w-[86vw] max-w-sm bg-[#fbfcf8] p-4 shadow-premium">
            <div className="flex items-center justify-between">
              <Brand />
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
                className="focus-ring rounded-lg border border-[#cad4c7] bg-white p-2"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="mt-5 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#526052] hover:bg-white"
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      ) : null}

      <main className="xl:ml-72">{children}</main>
    </div>
  );
}

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#1f513f] text-lg font-black text-white">IB</div>
      <div>
        <p className="text-lg font-bold leading-tight text-[#172033]">InvestBrasil Pro</p>
        <p className="text-xs text-[#637064]">Bolsa, FIIs, cripto e macro</p>
      </div>
    </Link>
  );
}
