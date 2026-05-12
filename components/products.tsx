import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Layers, Sparkles, Droplets } from "lucide-react"

const products = [
  {
    title: "Tissue Napkins",
    description: "Premium absorbent napkins for hospitality, corporate events, and household use. Available in various sizes and custom branding options.",
    badge: "Best Seller",
    badgeVariant: "default" as const,
    icon: Layers,
    features: ["Multiple sizes", "Custom branding", "High absorbency"],
  },
  {
    title: "Face Tissues",
    description: "Ultra-soft, skin-friendly facial tissues designed for hygiene and comfort. Multilayered for extra strength without sacrificing gentleness.",
    badge: "Premium",
    badgeVariant: "secondary" as const,
    icon: Sparkles,
    features: ["Skin-friendly", "Multilayered", "Hygienic packaging"],
  },
  {
    title: "Kitchen Towels",
    description: "High-absorbent paper towels perfect for heavy-duty kitchen cleaning and industrial applications. Built to handle tough jobs.",
    badge: "Industrial Grade",
    badgeVariant: "outline" as const,
    icon: Droplets,
    features: ["Heavy-duty", "High absorbency", "Industrial strength"],
  },
]

export function Products() {
  return (
    <section id="products" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">Our Products</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Quality Products for Every Need
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From everyday household use to industrial applications, we have the right tissue solution for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <Card key={product.title} className="group hover:shadow-lg transition-shadow duration-300 bg-card">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <product.icon className="size-6 text-primary" />
                  </div>
                  <Badge variant={product.badgeVariant}>{product.badge}</Badge>
                </div>
                <CardTitle className="text-xl">{product.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="size-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full" asChild>
                  <a 
                    href={`https://wa.me/917358169846?text=Hi%2C%20I%27m%20interested%20in%20your%20${encodeURIComponent(product.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Enquire Now
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
