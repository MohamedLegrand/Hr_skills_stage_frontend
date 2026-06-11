export default function Stats() {
  const stats = [
    { valeur: '500+', label: 'Stagiaires inscrits', icone: '🎓' },
    { valeur: '50+',  label: 'Entreprises partenaires', icone: '🏢' },
    { valeur: '98%',  label: 'Taux de satisfaction', icone: '⭐' },
    { valeur: '3 mois', label: 'Durée standard', icone: '📅' },
  ]

  return (
    <section id="stats" className="py-12 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl mb-2">{stat.icone}</div>
              <p className="text-3xl font-bold text-white">{stat.valeur}</p>
              <p className="text-primary-200 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}