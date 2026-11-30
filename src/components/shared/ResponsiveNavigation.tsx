import { AnimatedNavigation } from "./AnimatedNavigation";
import { MobileNavigation } from "./MobileNavigation";

export function ResponsiveNavigation() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-foreground/[0.08] bg-background/90 backdrop-blur">
      <div className="xl:hidden">
        <MobileNavigation />
      </div>
      <div className="hidden xl:block">
        <AnimatedNavigation />
      </div>
    </header>
  );
}
