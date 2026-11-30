import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "./BrandLogo";
import { LanguageSelector } from "./LanguageSelector";
import { useI18n } from "@/components/i18n/I18nProvider";
import { CALCULATOR_URL, WILL_URL } from "@/lib/trust-enquiry";

export function ResponsiveNavigation() {
  const { t } = useI18n();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => { setOpen(false); }, [location.pathname, location.hash, location.search]);
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => firstLink.current?.focus({ preventScroll: true }));
    const outside = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      if (header.current?.contains(event.target) || event.target.closest('[data-radix-popper-content-wrapper]')) return;
      setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (event.target instanceof Element && event.target.closest('[data-radix-popper-content-wrapper]')) return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const linkClass = "flex min-h-12 min-w-0 items-center justify-between gap-3 rounded-lg px-4 py-3 text-forest transition-colors hover:bg-sand/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <header ref={header} className="public-header sticky top-0 z-50 w-full">
      <div className="relative mx-auto w-full max-w-6xl">
        <div className="public-glass grid min-h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 rounded-full px-3 py-2 sm:min-h-20 sm:px-5">
          <Button ref={trigger} type="button" variant="ghost" size="icon" className="h-11 w-11 justify-self-start rounded-full text-forest hover:bg-sand/40" aria-label={t(open ? "nav.closeMenu" : "nav.openMenu")} aria-expanded={open} aria-controls="public-navigation-panel" onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
          <Link to="/" aria-label={t("nav.homeAria")} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <BrandLogo className="w-[128px] sm:w-[160px] xl:w-[180px]" />
          </Link>
          <Button asChild variant="outline" className="h-auto min-h-11 w-11 justify-self-end rounded-full border-forest/30 bg-transparent px-3 py-2 text-forest hover:bg-sand/40 sm:w-auto sm:max-w-[min(14rem,100%)] sm:whitespace-normal sm:px-5">
            <Link to="/trust-enquiry" aria-label={t("common.enquireTrust")} onClick={() => setOpen(false)}>
              <span className="hidden sm:inline">{t("common.enquireTrust")}</span><ShieldCheck className="shrink-0" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        {open && (
          <nav id="public-navigation-panel" aria-label={t("nav.mobileNavigation")} className="public-glass public-navigation-panel absolute left-0 right-0 top-full mt-2 overflow-y-auto overscroll-contain rounded-3xl p-3 sm:p-5">
            <div className="grid gap-1 sm:grid-cols-2">
              <Link ref={firstLink} className={linkClass} to="/" onClick={() => setOpen(false)}>{t("nav.home")}</Link>
              <a className={linkClass} href={WILL_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>{t("nav.willCreation")}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
              <Link className={linkClass} to="/trust-enquiry" onClick={() => setOpen(false)}>{t("nav.trustEnquiry")}</Link>
              <a className={linkClass} href={CALCULATOR_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>{t("nav.estateCalculator")}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
              <Link className={linkClass} to="/#how-it-works" onClick={() => setOpen(false)}>{t("nav.howItWorks")}</Link>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-forest/10 px-4 pt-4">
              <span className="text-sm text-muted-foreground">{t("nav.language")}</span>
              <LanguageSelector />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
