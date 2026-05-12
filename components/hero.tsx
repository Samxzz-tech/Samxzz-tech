import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Truck, Award } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/40 via-background to-background" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/30 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <Badge variant="secondary" className="mb-6 px-4 py-1.5">
              <MapPin className="size-3.5 mr-1.5" />
              Manufacturing in T Nagar, Chennai
            </Badge>
            
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Premium Tissue
              <span className="block text-primary mt-1">Manufacturers</span>
            </h1>
            
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              <span className="font-semibold text-primary">Quality Tissues, Care in Every Sheet.</span> Premium tissue products manufactured locally in Chennai, delivered across the city.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" asChild>
                <a 
                  href="https://wa.me/917358169846?text=Hi%2C%20I%27m%20interested%20in%20your%20tissue%20products" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Get a Quote
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#products">
                  View Products
                </a>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 grid grid-cols-3 gap-4 lg:gap-8">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-primary mb-1">
                  <MapPin className="size-4" />
                </div>
                <div className="text-2xl font-bold text-foreground">T Nagar</div>
                <div className="text-sm text-muted-foreground">Local Unit</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-primary mb-1">
                  <Truck className="size-4" />
                </div>
                <div className="text-2xl font-bold text-foreground">Same Day</div>
                <div className="text-sm text-muted-foreground">Delivery</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-primary mb-1">
                  <Award className="size-4" />
                </div>
                <div className="text-2xl font-bold text-foreground">Premium</div>
                <div className="text-sm text-muted-foreground">Quality</div>
              </div>
            </div>
          </div>

          {/* Visual element */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Main visual container */}
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-card to-accent/20 border border-border shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <Image 
                    src="/images/logo.png" 
                    alt="Ganga Tissues Pvt Ltd" 
                    width={280} 
                    height={200} 
                    className="mx-auto mb-4"
                  />
                  <h3 className="text-2xl font-bold text-foreground mb-2">Quality First</h3>
                  <p className="text-muted-foreground">Rigorous hygiene standards</p>
                </div>
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-card rounded-2xl shadow-lg border border-border p-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Truck className="size-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">Fast Delivery</div>
                    <div className="text-xs text-muted-foreground">Chennai-wide</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-lg border border-border p-4">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="size-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">Bulk Orders</div>
                    <div className="text-xs text-muted-foreground">Special pricing</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
