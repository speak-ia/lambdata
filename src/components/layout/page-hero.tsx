import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  badge?: string;
  title: string;
  description: string;
  className?: string;
};

export function PageHero({ badge, title, description, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-white/5 pt-28 pb-16 lg:pt-36 lg:pb-24",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,200,150,0.1),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {badge && (
          <Badge variant="outline" className="mb-4 border-emerald-500/30 text-emerald-400">
            {badge}
          </Badge>
        )}
        <h1 className="font-heading max-w-4xl text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  );
}
