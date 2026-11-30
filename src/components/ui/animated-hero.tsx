import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { WILL_URL } from "@/lib/trust-enquiry";
import { useI18n } from "@/components/i18n/I18nProvider";
import { EstatePaperwork } from "./estate-paperwork";

function Hero() {
  const { t } = useI18n();
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 lg:min-h-[min(720px,calc(100svh-224px))] lg:grid-cols-[1.1fr_1fr] lg:gap-10">
      <div className="min-w-0 animate-fade-in text-left">
        <h1 className="break-words font-newsreader text-4xl font-normal leading-[1.05] tracking-[-0.02em] sm:text-5xl md:text-6xl lg:text-[64px]">
          <span className="block text-foreground">{t("hero.titleToday")}</span>
          <span className="mt-1 block font-medium text-primary">{t("hero.titleLegacy")}</span>
        </h1>
        <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-muted-foreground md:text-xl">{t("hero.subtitle")}</p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="hero" className="h-auto min-h-12 w-full whitespace-normal rounded-lg px-6 py-3 sm:w-auto">
            <Link to="/trust-enquiry">{t("common.enquireTrust")} <ShieldCheck aria-hidden="true" /></Link>
          </Button>
          <Button asChild variant="outline" className="h-auto min-h-12 w-full whitespace-normal rounded-lg border-foreground/15 bg-card px-6 py-3 hover:bg-secondary sm:w-auto">
            <a href={WILL_URL} target="_blank" rel="noopener noreferrer">{t("common.createMyWill")} <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </div>
      <EstatePaperwork />
    </section>
  );
}

export { Hero };