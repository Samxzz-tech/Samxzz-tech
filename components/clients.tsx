export function Clients() {
  const clientTypes = [
    "Hotels",
    "Restaurants",
    "Hospitals",
    "Corporate Offices",
    "Catering Services",
    "Event Planners",
  ]

  return (
    <section className="py-12 border-y border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-6">
          Trusted by businesses across Chennai
        </p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          {clientTypes.map((client) => (
            <div
              key={client}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border"
            >
              <div className="size-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-foreground">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
