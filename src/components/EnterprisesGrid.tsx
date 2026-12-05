import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface EnterpriseCardData {
  id: string;
  title: string;
  description: string;
  link: string;
  image: string;
  badge?: string;
}

export const ENTERPRISES_DATA: EnterpriseCardData[] = [
  {
    id: 'it-digital',
    title: 'IT & Digital Solutions',
    description: 'Software Development, Web Applications, Mobile Apps & Enterprise Cloud Infrastructure.',
    link: '/it-digital',
    image: '/img-it.jpg',
  },
  {
    id: 'realty-construction',
    title: 'Realty, Construction & Turnkey Interiors',
    description: 'Complete Turnkey Construction Starting @ ₹1,900/sq.ft, RCC Foundation & Modular Interiors.',
    link: '/realty-infrastructure',
    image: '/img-realty.jpg',
    badge: 'From ₹1,900/sq.ft',
  },
  {
    id: 'events-hospitality',
    title: 'Events & Entertainment (Hospitality)',
    description: 'Event planning and coordination for corporate and private occasions.',
    link: '/events-hospitality',
    image: '/img-events.jpg',
  },
  {
    id: 'healthcare-pharma',
    title: 'Healthcare & Pharma',
    description: 'Pharmaceutical Wholesale Distribution, Temperature-Controlled Logistics & Supplies.',
    link: '/ventures',
    image: '/img-healthcare.jpg',
  },
  {
    id: 'building-materials',
    title: 'General Sourcing & Building Materials',
    description: '550D TMT Steel, 53-Grade Cement, Kiln Bricks, River Sand & Industrial Procurement.',
    link: '/realty-infrastructure#materials',
    image: '/img-materials.jpg',
  },
  {
    id: 'manpower-staffing',
    title: 'Manpower & Workforce Solutions',
    description: 'Housekeeping staff for offices, residential properties and commercial facilities.',
    link: '/manpower-staffing',
    image: '/img-manpower.jpg',
  },
  {
    id: 'facility-maintenance',
    title: 'Facility Maintenance (RO, AC, Electrical, AMC)',
    description: 'Daily maintenance services and routine upkeep for buildings and facilities.',
    link: '/bentra-facility',
    image: '/img-facility.jpg',
    badge: '< 60 Mins Dispatch',
  },
  {
    id: 'fresh-fmcg',
    title: 'Fresh Food & FMCG Supply',
    description: 'Daily Farm-Fresh Eggs Wholesale, Processed Poultry, Bihar River Fish & Gourmet Ice Cream.',
    link: '/fmcg-beverages',
    image: '/img-fmcg.jpg',
  },
];

export const EnterprisesGrid: React.FC = () => {
  return (
    <section 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16"
      aria-label="Our Conglomerate Enterprises and Services"
    >
      <div className="mb-7 border-b border-slate-200 pb-5 sm:mb-9">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-[#0E2442] sm:text-4xl">
          Explore our businesses
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Construction, technology, facility management and more across Bihar and Eastern India.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ENTERPRISES_DATA.map((card) => (
          <Link
            key={card.id}
            to={card.link}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E2442]"
          >
            <div className="aspect-[16/9] overflow-hidden bg-slate-100">
              <img
                src={card.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="font-heading text-lg font-bold leading-snug text-[#0E2442]">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">{card.description}</p>
              {card.badge && <p className="text-xs font-semibold text-teal-800">{card.badge}</p>}
              <ArrowRight aria-hidden="true" className="mt-auto h-5 w-5 text-teal-800" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default EnterprisesGrid;

