import {
  ArrowRight,
  CloudRain,
  Drill,
  Droplets,
  Factory,
  Filter,
  FlaskConical,
  Gauge,
  Recycle,
  Sparkles,
  Sprout,
  Truck,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui';
import { cn } from '@/utils/cn';

const CATEGORY_ICONS = {
  Truck,
  Drill,
  Wrench,
  Gauge,
  Sparkles,
  Filter,
  FlaskConical,
  Droplets,
  CloudRain,
  Factory,
  Recycle,
  Sprout,
};

export function ServiceCard({ category, to, showImage = false, className }) {
  const IconComponent = CATEGORY_ICONS[category.icon] || Droplets;
  const target = to || `/services/${category.slug}`;

  return (
    <Link to={target} className="group block h-full focus-visible:outline-none">
      <Card
        className={cn(
          'flex h-full flex-col justify-between overflow-hidden transition-all duration-150 group-hover:border-[#2495D0]/50 group-hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-[#2495D0]',
          className,
        )}
      >
        {showImage && category.image && (
          <div className="relative h-32 w-full overflow-hidden border-b border-slate-100 bg-slate-100">
            <img
              src={category.image}
              alt={category.imageAlt || category.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute top-2.5 right-2.5 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-medium text-[#123B5D] shadow-xs tabular-nums">
              {category.providerCount} providers
            </span>
          </div>
        )}

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="mb-3.5 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#2495D0]/15 bg-[#EDF7FC] text-[#2495D0] transition-colors group-hover:bg-[#123B5D] group-hover:text-white">
                <IconComponent className="h-5 w-5" aria-hidden="true" />
              </div>
              {(!showImage || !category.image) && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-[#64748B] tabular-nums">
                  {category.providerCount} providers
                </span>
              )}
            </div>

            <h3 className="text-sm font-semibold text-[#172B3A] group-hover:text-[#123B5D]">
              {category.name}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
              {category.shortDescription}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#2495D0] group-hover:text-[#123B5D]">
            <span>Explore category</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
