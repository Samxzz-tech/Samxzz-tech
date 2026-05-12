import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Percent, Package, CalendarClock, ArrowRight } from "lucide-react"

const benefits = [
  {
    title: "Wholesale Pricing",
    description: "Significant discounts for high-volume orders, helping you reduce operational costs.",
    icon: Percent,
  },
  {
    title: "Custom Packing",
    description: "Bulk orders can be packed according to your specific requirements and branding needs.",
    icon: Package,
  },
  {
    title: "Scheduled Delivery",
    description: "Never run out with our automated weekly or monthly bulk delivery schedules.",
    icon: CalendarClock,
  },
]

export function BulkOrders() {
  return (
    <section id="bulk-orders" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-primary/5 via-accent/20 to-primary/5 border border-border p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <Badge className="mb-4">Bulk Orders</Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Save More on Larger Quantities
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Get premium quality tissues at unbeatable wholesale prices. Perfect for hotels, restaurants, hospitals, and corporate offices.
              </p>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <a 
                    href="https://wa.me/917358169846?text=Hi%2C%20I%27d%20like%20to%20request%20a%20bulk%20order%20quote" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Request Bulk Quote
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="tel:+917358169846">
                    Talk to Sales
                  </a>
                </Button>
              </div>
            </div>

            {/* Benefits cards */}
            <div className="space-y-4">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="bg-card/80 backdrop-blur-sm">
                  <CardContent className="flex items-start gap-4 p-5">
                    <div className="flex-shrink-0">
                      <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <benefit.icon className="size-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
