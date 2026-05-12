import { Badge } from "@/components/ui/badge"
import { Factory, ShieldCheck, Clock } from "lucide-react"

const values = [
  {
    step: "01",
    title: "Local Manufacturing",
    description: "Proudly manufactured in our T Nagar facility, ensuring fresh supply and supporting local business.",
    icon: Factory,
  },
  {
    step: "02",
    title: "High-Quality Standards",
    description: "Every product meets rigorous hygiene and softness criteria before reaching our customers.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Prompt Delivery",
    description: "Quick and reliable delivery across every corner of Chennai, from residential to industrial areas.",
    icon: Clock,
  },
]

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <Badge variant="outline" className="mb-4">About Us</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Bridging Quality and Affordability
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Ganga Tissues Pvt Ltd is a dedicated tissue manufacturer focused on high-quality standards. From our centrally located manufacturing unit in T Nagar, we ensure that every product meets rigorous hygiene and softness criteria before reaching our customers.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We bridge the gap between quality and affordability, operating from our T Nagar unit to serve businesses across all of Chennai with premium paper products.
            </p>
          </div>

          {/* Values */}
          <div className="space-y-6">
            {values.map((value) => (
              <div
                key={value.step}
                className="flex gap-4 p-6 rounded-2xl bg-card border border-border hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <value.icon className="size-6 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-primary">{value.step}</span>
                    <h3 className="font-semibold text-foreground">{value.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
