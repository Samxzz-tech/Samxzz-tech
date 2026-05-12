import { Badge } from "@/components/ui/badge"
import { Factory, MapPin, IndianRupee, Truck } from "lucide-react"

const reasons = [
  {
    title: "Local Manufacturing",
    description: "Proudly manufactured in T Nagar, Chennai, ensuring fresh supply and supporting local business.",
    icon: Factory,
  },
  {
    title: "Chennai-wide Reach",
    description: "Quick and reliable delivery across every corner of Chennai, from residential to industrial areas.",
    icon: MapPin,
  },
  {
    title: "Competitive Pricing",
    description: "Direct factory pricing, eliminating middlemen costs to provide you the best wholesale rates.",
    icon: IndianRupee,
  },
  {
    title: "Fast Turnaround",
    description: "Same-day delivery available for orders placed before noon within Chennai city limits.",
    icon: Truck,
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">Why Choose Us</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Chennai&apos;s Preferred Choice for Quality Tissues
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our commitment to quality, local manufacturing, and competitive pricing sets us apart.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="text-center p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow"
            >
              <div className="size-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                <reason.icon className="size-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{reason.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
