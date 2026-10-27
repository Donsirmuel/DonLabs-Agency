import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { breadcrumbItems, type RouteMeta } from '@/lib/seo';

type BreadcrumbsProps = {
  meta: RouteMeta;
  className?: string;
};

const Breadcrumbs = ({ meta, className = '' }: BreadcrumbsProps) => {
  const items = breadcrumbItems(meta);
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={`${item.name}-${item.path}`} className="flex items-center gap-2">
              {index > 0 && <ChevronRight className="h-3 w-3 text-muted-foreground/60" aria-hidden />}
              {isCurrent ? (
                <span aria-current="page" className="text-foreground/80">
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className="transition-colors hover:text-primary">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
