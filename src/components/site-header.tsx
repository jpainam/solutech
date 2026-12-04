"use client"

import { Button } from "@ui-sdk/react/button"
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@ui-sdk/react/drawer"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@ui-sdk/react/navigation-menu"
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { mainNav } from "@/content/site"
import { solutions } from "@/content/solutions"
import { buttonStyles } from "@/lib/styles"
import { Logo } from "./logo"

const navItem =
  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-white data-current:text-white data-open:bg-white/10 data-open:text-white"

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <header
      data-scrolled={scrolled || undefined}
      className="group/header fixed inset-x-0 top-0 z-50"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 border-b border-transparent transition-[background-color,border-color] duration-300 group-data-scrolled/header:border-white/10 group-data-scrolled/header:bg-ink-950"
      />
      <div className="shell relative flex h-18 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="SoluTech TD, retour à l'accueil"
          className="rounded-lg"
        >
          <Logo />
        </Link>

        <NavigationMenu
          aria-label="Navigation principale"
          className="hidden lg:block"
        >
          <NavigationMenuList className="flex items-center gap-1">
            <NavigationMenuItem value="solutions">
              <NavigationMenuTrigger className={`group ${navItem}`}>
                Solutions
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-data-open:rotate-180"
                />
              </NavigationMenuTrigger>
              <NavigationMenuContent
                side="bottom"
                align="start"
                sideOffset={14}
                className="z-50 w-[min(46rem,calc(100vw-2rem))] origin-(--transform-origin) rounded-3xl border border-white/10 bg-ink-900 p-2.5 shadow-2xl shadow-black/40 transition-[opacity,scale] duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
              >
                <div className="grid grid-cols-2 gap-1">
                  {solutions.map((solution) => (
                    <NavigationMenuLink
                      key={solution.slug}
                      current={pathname === `/solutions/${solution.slug}`}
                      render={<Link href={`/solutions/${solution.slug}`} />}
                      className="flex gap-3.5 rounded-2xl p-3.5 transition-colors hover:bg-white/6 data-current:bg-white/8"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/6 text-gold-300 ring-1 ring-white/10">
                        <solution.icon aria-hidden="true" className="size-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-white">
                          {solution.name}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-[0.8rem] leading-snug text-white/60">
                          {solution.summary}
                        </span>
                      </span>
                    </NavigationMenuLink>
                  ))}
                  <NavigationMenuLink
                    render={<Link href="/contact" />}
                    className="group/cta flex flex-col justify-between rounded-2xl bg-ink-800 p-4 ring-1 ring-white/10 transition hover:ring-gold-400/50"
                  >
                    <span className="text-sm font-semibold text-white">
                      Demander une démonstration
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[0.8rem] text-gold-300">
                      Présentez-nous votre projet
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform group-hover/cta:translate-x-0.5"
                      />
                    </span>
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {mainNav.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink
                  current={pathname === item.href}
                  render={<Link href={item.href} />}
                  className={navItem}
                >
                  {item.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-3">
          <Button
            render={<Link href="/contact" />}
            className={`${buttonStyles.small} max-sm:hidden`}
          >
            Demander une démo
          </Button>

          <Drawer side="right" open={menuOpen} onOpenChange={setMenuOpen}>
            <DrawerTrigger
              aria-label="Ouvrir le menu"
              className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </DrawerTrigger>
            <DrawerBackdrop className="bg-ink-950/70" />
            <DrawerContent className="flex h-dvh w-[min(24rem,88vw)] flex-col overflow-y-auto border-l border-white/10 bg-ink-900 px-6 pt-5 pb-8 text-white">
              <div className="flex items-center justify-between">
                <DrawerTitle className="font-display text-lg font-semibold">
                  Menu
                </DrawerTitle>
                <DrawerClose
                  aria-label="Fermer le menu"
                  className="grid size-10 place-items-center rounded-full bg-white/5 transition hover:bg-white/10"
                >
                  <X aria-hidden="true" className="size-5" />
                </DrawerClose>
              </div>
              <nav aria-label="Navigation mobile" className="mt-8">
                <p className="px-3 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">
                  Solutions
                </p>
                <ul className="mt-3 space-y-1">
                  {solutions.map((solution) => (
                    <li key={solution.slug}>
                      <Link
                        href={`/solutions/${solution.slug}`}
                        onClick={() => setMenuOpen(false)}
                        aria-current={
                          pathname === `/solutions/${solution.slug}`
                            ? "page"
                            : undefined
                        }
                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-[0.95rem] font-medium transition-colors hover:bg-white/5 aria-[current=page]:bg-white/10"
                      >
                        <solution.icon
                          aria-hidden="true"
                          className="size-5 text-gold-300"
                        />
                        {solution.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 space-y-1 border-t border-white/10 pt-6">
                  {mainNav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-xl px-3 py-3 text-[0.95rem] font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <Button
                render={<Link href="/contact" />}
                onClick={() => setMenuOpen(false)}
                className={`${buttonStyles.primary} mt-auto w-full`}
              >
                Demander une démonstration
              </Button>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  )
}
