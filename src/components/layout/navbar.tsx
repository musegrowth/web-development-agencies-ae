"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { mainNav } from "@/lib/data/site";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import type { SearchItem } from "@/lib/search-items";
import { SiteSearch } from "@/components/layout/site-search";

export function Navbar({ searchItems }: { searchItems: SearchItem[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const overHero = pathname === "/";

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className={cn(
          "relative mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-3 rounded-lg border px-3 transition-[background-color,border-color,box-shadow] duration-300 sm:h-16 sm:px-4",
          scrolled
            ? "border-border bg-background/72 shadow-card backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
            : overHero
              ? // Over the green home hero the bar is solid, so links stay readable.
                "border-transparent bg-background shadow-card"
              : "border-transparent bg-transparent",
        )}
      >
        <div className="flex items-center gap-2 pl-1">
          <Logo />
        </div>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 xl:flex">
          {mainNav.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3.5 bottom-1.5 h-px origin-left bg-foreground transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                    aria-hidden
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 xl:flex">
          <SiteSearch items={searchItems} className="w-48" />
          <Button asChild size="sm">
            <Link href="/list-your-agency">Submit your agency</Link>
          </Button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 xl:hidden">
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="relative grid size-9 place-items-center rounded-full border border-border bg-background/70 text-foreground transition-colors duration-150 after:absolute after:-inset-1 hover:bg-surface"
              >
                <Menu className="size-4" />
              </button>
            </Dialog.Trigger>

            {/* Radix traps focus, restores it to the trigger, closes on Escape,
                locks scroll, and hides the page behind from assistive tech. */}
            <AnimatePresence>
              {mobileOpen ? (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild forceMount>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm xl:hidden"
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild forceMount aria-describedby={undefined}>
                    <motion.div
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="fixed inset-x-3 top-3 z-50 max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-3xl border border-border bg-elevated p-4 shadow-lift sm:inset-x-5 xl:hidden"
                    >
                      <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                      <div className="flex items-center justify-between pb-2">
                        <Logo />
                        <Dialog.Close asChild>
                          <button
                            type="button"
                            aria-label="Close menu"
                            className="relative grid size-9 place-items-center rounded-full border border-border text-foreground transition-colors duration-150 after:absolute after:-inset-1 hover:bg-surface"
                          >
                            <X className="size-4" />
                          </button>
                        </Dialog.Close>
                      </div>

                      <SiteSearch
                        items={searchItems}
                        variant="menu"
                        onNavigate={() => setMobileOpen(false)}
                        className="mb-3"
                      />

                      <ul className="flex flex-col gap-1 border-t border-border pt-3">
                        {mainNav.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              aria-current={isActive(item.href) ? "page" : undefined}
                              className={cn(
                                "block rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-surface",
                                isActive(item.href) && "bg-surface",
                              )}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>

                      <div className="sticky bottom-0 -mx-4 -mb-4 mt-4 flex flex-col gap-2 border-t border-border bg-elevated px-4 pb-4 pt-4">
                        <Button asChild size="lg">
                          <Link href="/list-your-agency">Submit your agency</Link>
                        </Button>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              ) : null}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
