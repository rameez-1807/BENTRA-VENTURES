const directors = [
  { role: 'Managing Director', name: 'ER Md Basit Perwaiz' },
  { role: 'Finance & Administration Director', name: 'Shivam' },
  { role: 'Business Development Director', name: 'Piyush Singh' },
  { role: 'Technology & Operations Director', name: 'MD Rameez Ahmad' }
];

const team = [
  { role: 'Lead Generation', name: 'Arnab Sarkar' },
  { role: 'Senior Developer', name: 'Heba Ramadan' }
];

export function DirectorsQuad() {
  return (
    <div className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <section id="directors" aria-labelledby="directors-heading" className="scroll-mt-24">
          <h2 id="directors-heading" className="mb-8 font-heading text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
            Board of Directors
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {directors.map(({ role, name }) => (
              <li key={name} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-heading text-lg font-bold text-[#0A192F]">{name}</h3>
                <p className="mt-2 text-sm text-slate-600">{role}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="team" aria-labelledby="team-heading" className="scroll-mt-24">
          <h2 id="team-heading" className="mb-6 font-heading text-2xl font-bold tracking-tight text-[#0A192F] sm:text-3xl">
            Our Team
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {team.map(({ role, name }) => (
              <li key={name} className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="font-heading text-lg font-bold text-[#0A192F]">{name}</h3>
                <p className="mt-2 text-sm text-slate-600">{role}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
