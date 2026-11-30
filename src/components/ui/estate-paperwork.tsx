// Decorative, fictional paperwork, not a legal document or a completed service.
export function EstatePaperwork() {
  return (
    <div aria-hidden="true" lang="en" className="relative mx-auto hidden h-[480px] w-full max-w-[500px] md:block">
      <div className="absolute right-2 top-0 w-[70%] rotate-[3deg] rounded-xl border border-forest/10 bg-sand/60 p-7 shadow-elegant">
        <p className="font-mono text-xs text-muted-foreground">Mokoena Family Trust</p>
        <div className="relative ml-[48%] mt-7 pl-5">
          <svg className="absolute left-0 top-0 h-full w-6 text-forest/60" viewBox="0 0 24 204" fill="none" preserveAspectRatio="none">
            <path d="M3 0V170Q3 180 13 180H24M3 102Q3 112 13 112H24M3 34Q3 44 13 44H24" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {["Naledi Mokoena", "Lethabo Mokoena", "Ayanda Mokoena"].map((name) => (
            <div key={name} className="flex min-h-[68px] flex-col justify-center border-b border-forest/10 py-3 last:border-0">
              <span className="text-xs font-medium text-foreground">{name}</span>
              <span className="mt-1 text-xs text-muted-foreground">Beneficiary</span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-3 left-0 w-[64%] -rotate-2 rounded-xl border border-foreground/10 bg-paper p-7 shadow-elegant">
        <p className="font-mono text-xs text-muted-foreground">Last will and testament</p>
        <p className="mt-6 font-newsreader text-3xl font-normal leading-tight text-foreground">Thandiwe Mokoena</p>
        <div className="mt-6 space-y-3">
          <div className="h-1 w-full rounded-full bg-foreground/10" />
          <div className="h-1 w-[94%] rounded-full bg-foreground/10" />
          <div className="h-1 w-[83%] rounded-full bg-foreground/10" />
          <div className="h-1 w-[90%] rounded-full bg-foreground/10" />
        </div>
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">Guardian for minor children:<br /><span className="text-foreground">Sipho Mokoena</span></p>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-3 border-t border-foreground/10 pt-5">
          <div className="border-b border-foreground/20 pb-1">
            <svg className="h-9 w-24 text-foreground/60" viewBox="0 0 96 36" fill="none">
              <path d="M4 28C13 20 27 5 31 8C35 11 15 32 17 32C22 33 34 13 39 16C43 18 35 29 37 29C41 30 49 15 52 19C55 23 46 29 53 26L62 21L59 27L68 22L72 25L90 20M10 9L46 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="rounded-sm border border-forest/40 px-2 py-1.5 font-mono text-[10px] text-forest">Signed · Johannesburg</span>
        </div>
      </div>
    </div>
  );
}