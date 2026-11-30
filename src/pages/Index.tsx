import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, BookOpen, Calculator, ChevronRight, FileText, Shield, UsersRound } from "lucide-react";
import { ResponsiveNavigation } from "@/components/shared/ResponsiveNavigation";
import { Hero } from "@/components/ui/animated-hero";
import { Link } from "react-router-dom";
import { CALCULATOR_URL, WILL_URL } from "@/lib/trust-enquiry";
import { useI18n } from "@/components/i18n/I18nProvider";
import { usePublicPageTitle } from "@/hooks/usePublicPageTitle";

const Index = () => {
  const { t } = useI18n();
  usePublicPageTitle("meta.homeTitle");

  return (
    <div className="public-site min-h-screen bg-background">
      <ResponsiveNavigation />
      <Hero />

      <section className="container mx-auto max-w-6xl px-4 py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="rounded-2xl border-forest/10 bg-sand/25 shadow-elegant">
            <CardContent className="flex h-full flex-col p-8">
              <FileText className="h-6 w-6 text-forest" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="mt-5 break-words font-sans text-2xl font-medium text-forest">{t("paths.willTitle")}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{t("paths.willBody")}</p>
              <Button asChild className="mt-6 h-auto min-h-11 max-w-full w-fit whitespace-normal bg-forest text-sand hover:bg-forest/90">
                <a href={WILL_URL} target="_blank" rel="noopener noreferrer">
                  {t("common.createMyWill")} <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                </a>
              </Button>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-forest bg-forest shadow-elegant">
            <CardContent className="flex h-full flex-col p-8">
              <Shield className="h-6 w-6 text-sand" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="mt-5 break-words font-sans text-2xl font-medium text-sand">{t("paths.trustTitle")}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-sand/80">{t("paths.trustBody")}</p>
              <Button asChild className="mt-6 h-auto min-h-11 max-w-full w-fit whitespace-normal bg-sand text-forest hover:bg-sand/90">
                <Link to="/trust-enquiry">
                  {t("common.enquireTrust")} <ChevronRight strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="services" className="container mx-auto max-w-6xl scroll-mt-24 px-4 py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-newsreader text-3xl font-medium md:text-4xl">{t("services.heading")}</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">{t("services.intro")}</p>
        </div>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <Card className="bg-card">
            <CardContent className="flex h-full flex-col p-8">
              <FileText className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 break-words font-sans text-2xl font-medium">{t("services.willTitle")}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{t("services.willBody")}</p>
              <a href={WILL_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-medium text-primary hover:underline">
                {t("common.createMyWill")} <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </CardContent>
          </Card>
          <Card className="bg-card">
            <CardContent className="flex h-full flex-col p-8">
              <Shield className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 break-words font-sans text-2xl font-medium">{t("services.trustTitle")}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{t("services.trustBody")}</p>
              <Link to="/trust-enquiry" className="mt-6 inline-flex items-center gap-2 font-medium text-primary hover:underline">
                {t("common.enquireTrust")} <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
          <Card id="education" className="scroll-mt-28 bg-card">
            <CardContent className="flex h-full flex-col p-8">
              <BookOpen className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 break-words font-sans text-2xl font-medium">{t("services.educationTitle")}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{t("services.educationBody")}</p>
              <a href="#how-it-works" className="mt-6 inline-flex items-center gap-2 font-medium text-primary hover:underline">
                {t("services.educationLink")} <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="how-it-works" className="container mx-auto max-w-6xl scroll-mt-24 px-4 py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-newsreader text-3xl font-medium md:text-4xl">{t("how.heading")}</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">{t("how.intro")}</p>
        </div>
        <div className="relative mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          <div aria-hidden="true" className="absolute left-8 right-8 top-3.5 hidden h-px bg-forest/25 md:block" />
          {[1, 2, 3].map((step) => (
            <div key={step} className="relative min-w-0 px-8 pb-8">
              <div className="relative inline-flex min-h-7 items-center gap-3 bg-background pr-4">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                <span className="font-mono text-sm tabular-nums text-muted-foreground">{t(step === 1 ? "how.step1" : step === 2 ? "how.step2" : "how.step3")}</span>
              </div>
              <h3 className="mt-5 break-words font-sans text-2xl font-medium">{t(step === 1 ? "how.step1Title" : step === 2 ? "how.step2Title" : "how.step3Title")}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t(step === 1 ? "how.step1Body" : step === 2 ? "how.step2Body" : "how.step3Body")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-24" aria-labelledby="conversation-stories-heading">
        <h2 id="conversation-stories-heading" className="mb-12 text-center font-newsreader text-3xl font-medium md:text-4xl">{t("proof.storiesHeading")}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {(["services.trustTitle", "services.willTitle"] as const).map((title) => (
            <Card key={title} className="border-forest/10 bg-sand/20">
              <CardContent className="p-8">
                <h3 className="text-xl font-medium">{t(title)}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{t("proof.storyPending")}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="estate-calculator" className="container mx-auto max-w-6xl scroll-mt-24 px-4 py-24">
        <Card className="mx-auto max-w-6xl overflow-hidden border-forest/15 bg-sand/25 shadow-elegant">
          <CardContent className="flex flex-col gap-8 p-8 md:flex-row md:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-sand">
              <Calculator className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h2 className="font-newsreader text-3xl font-medium md:text-4xl text-forest">{t("calculator.title")}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{t("calculator.body")}</p>
            </div>
            <Button asChild className="h-auto min-h-11 max-w-full w-fit whitespace-normal bg-forest text-sand hover:bg-forest/90">
              <a href={CALCULATOR_URL} target="_blank" rel="noopener noreferrer">
                {t("calculator.cta")} <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
              </a>
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-24">
        <Card className="border-forest/10 bg-sand/30">
          <CardContent className="p-8 text-center">
            <UsersRound className="mx-auto mb-5 h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="mb-4 font-newsreader text-3xl font-medium md:text-4xl">{t("closing.title")}</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">{t("closing.body")}</p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal">
                <a href={WILL_URL} target="_blank" rel="noopener noreferrer">
                  {t("common.createMyWill")} <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-auto min-h-12 whitespace-normal">
                <Link to="/trust-enquiry">{t("common.enquireTrust")}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t border-foreground/[0.08] bg-background text-muted-foreground">
        <div className="container mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="md:col-span-2 lg:col-span-1">
              <p className="mb-3 font-sans text-xl font-medium text-forest">LegacyBuilder</p>
              <p className="mb-4 max-w-md text-muted-foreground">{t("footer.description")}</p>
            </div>
            <div>
              <h3 className="mb-4 font-medium">{t("footer.estatePlanning")}</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a className="hover:text-primary" href={WILL_URL} target="_blank" rel="noopener noreferrer">{t("nav.willCreation")}</a></li>
                <li><Link className="hover:text-primary" to="/trust-enquiry">{t("nav.trustEnquiry")}</Link></li>
                <li><a className="hover:text-primary" href={CALCULATOR_URL} target="_blank" rel="noopener noreferrer">{t("nav.estateCalculator")}</a></li>
                <li><a className="hover:text-primary" href="#how-it-works">{t("nav.howItWorks")}</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-medium">{t("footer.contactInfo")}</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a className="break-all hover:text-primary" href="mailto:mylegacy@legacybuilder.co.za">mylegacy@legacybuilder.co.za</a></li>
                <li><Link className="hover:text-primary" to="/trust-enquiry#privacy-information">{t("footer.privacy")}</Link></li>
                <li><a className="hover:text-primary" href="#education">{t("footer.education")}</a></li>
              </ul>
            </div>
          <div className="min-w-0">
            <h3 className="mb-5 font-medium text-foreground">{t("proof.organisationHeading")}</h3>
            <dl className="grid gap-6 text-sm leading-relaxed">
              {([
                ["proof.organisationLabel", "proof.organisationPending"],
                ["proof.relationshipLabel", "proof.relationshipPending"],
                ["proof.emailLabel", "proof.emailPending"],
                ["proof.credentialLabel", "proof.credentialPending"],
              ] as const).map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="font-medium text-foreground">{t(label)}</dt>
                  <dd className="mt-2 text-muted-foreground">{t(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
          </div>
          <div className="mt-8 border-t border-foreground/[0.08] pt-8 text-center text-muted-foreground">
            <p>{t("footer.rights", { year: new Date().getFullYear() })}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
