import { Menu } from "@/components/ui/navbar-menu";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Link } from "react-router-dom";
import { CALCULATOR_URL, WILL_URL } from "@/lib/trust-enquiry";
import { LanguageSelector } from "./LanguageSelector";
import { BrandLogo } from "./BrandLogo";

export function AnimatedNavigation() {
  const { t } = useI18n();
  const linkClassName = "min-w-0 text-sm text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <Menu setActive={() => undefined}>
      <Link to="/" aria-label={t("nav.homeAria")} className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        <BrandLogo className="w-[150px] sm:w-[150px] xl:w-[150px]" />
      </Link>
      <div className="flex min-w-0 items-center justify-end gap-6">
        <Link to="/" className={linkClassName}>{t("nav.home")}</Link>
        <a href={WILL_URL} target="_blank" rel="noopener noreferrer" className={linkClassName}>{t("nav.willCreation")}</a>
        <Link to="/trust-enquiry" className={linkClassName}>{t("nav.trustEnquiry")}</Link>
        <a href={CALCULATOR_URL} target="_blank" rel="noopener noreferrer" className={linkClassName}>{t("nav.estateCalculator")}</a>
        <a href="/#how-it-works" className={linkClassName}>{t("nav.howItWorks")}</a>
        <div className="shrink-0"><LanguageSelector /></div>
      </div>
    </Menu>
  );
}