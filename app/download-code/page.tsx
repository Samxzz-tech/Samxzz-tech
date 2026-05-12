"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Download, FileCode, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { jsPDF } from "jspdf"

const codeFiles = [
  {
    name: "app/layout.tsx",
    code: `import type { Metadata } from 'next'
import { DM_Sans, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Ganga Tissues Pvt Ltd | Premium Tissue Manufacturers Chennai',
  description: 'Premium tissue manufacturers in Chennai. Quality tissue napkins, face tissues, and kitchen towels. Bulk orders welcome. T Nagar manufacturing unit with Chennai-wide delivery.',
  generator: 'v0.app',
  keywords: ['tissue manufacturer', 'Chennai', 'tissue napkins', 'face tissues', 'kitchen towels', 'bulk orders', 'T Nagar'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={\`\${dmSans.variable} \${inter.variable} bg-background\`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}`
  },
  {
    name: "app/page.tsx",
    code: `import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { About } from "@/components/about"
import { BulkOrders } from "@/components/bulk-orders"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Clients } from "@/components/clients"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Clients />
      <Products />
      <About />
      <BulkOrders />
      <WhyChooseUs />
      <ContactForm />
      <Footer />
    </main>
  )
}`
  },
  {
    name: "components/header.tsx",
    code: `"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

const navigation = [
  { name: "Products", href: "#products" },
  { name: "About", href: "#about" },
  { name: "Bulk Orders", href: "#bulk-orders" },
  { name: "Contact", href: "#contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
            <div className="size-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">G</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground leading-tight">Ganga Tissues</span>
              <span className="text-xs text-muted-foreground">Pvt Ltd</span>
            </div>
          </Link>
        </div>
        
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
        
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
        
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-3">
          <Button variant="outline" size="sm" asChild>
            <a href="tel:+917358169846">
              <Phone className="size-4" />
              Call Now
            </a>
          </Button>
          <Button size="sm" asChild>
            <a 
              href="https://wa.me/917358169846?text=Hi%2C%20I%27m%20interested%20in%20your%20tissue%20products" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background px-4 py-4 sm:max-w-sm sm:ring-1 sm:ring-border">
            <div className="flex items-center justify-between">
              <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
                <div className="size-10 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">G</span>
                </div>
                <span className="font-bold text-lg text-foreground">Ganga Tissues</span>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-border">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-medium text-foreground hover:bg-muted"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="py-6 flex flex-col gap-3">
                  <Button variant="outline" asChild className="w-full">
                    <a href="tel:+917358169846">
                      <Phone className="size-4" />
                      Call Now
                    </a>
                  </Button>
                  <Button asChild className="w-full">
                    <a 
                      href="https://wa.me/917358169846?text=Hi%2C%20I%27m%20interested%20in%20your%20tissue%20products" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}`
  },
  {
    name: "components/hero.tsx",
    code: `import { Button } from "@/components/ui/button"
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
              Where softness meets strength for everyday hygiene. Quality tissue products manufactured locally in Chennai, delivered across the city.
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
                  <div className="size-32 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <span className="text-6xl font-bold text-primary">G</span>
                  </div>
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
}`
  },
  {
    name: "components/clients.tsx",
    code: `export function Clients() {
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
}`
  },
  {
    name: "components/products.tsx",
    code: `import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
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
                    href={\`https://wa.me/917358169846?text=Hi%2C%20I%27m%20interested%20in%20your%20\${encodeURIComponent(product.title)}\`}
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
}`
  },
  {
    name: "components/about.tsx",
    code: `import { Badge } from "@/components/ui/badge"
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
}`
  },
  {
    name: "components/bulk-orders.tsx",
    code: `import { Button } from "@/components/ui/button"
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
}`
  },
  {
    name: "components/why-choose-us.tsx",
    code: `import { Badge } from "@/components/ui/badge"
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
            Chennai's Preferred Choice for Quality Tissues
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
}`
  },
  {
    name: "components/contact-form.tsx",
    code: `"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, MessageSquare, Send } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Construct WhatsApp message with form data
    const message = \`Hi, I'm \${formData.name}.%0A%0A\${formData.message}%0A%0AContact: \${formData.phone}\${formData.email ? \`%0AEmail: \${formData.email}\` : ""}\`
    window.open(\`https://wa.me/917358169846?text=\${message}\`, "_blank")
  }

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div>
            <Badge variant="outline" className="mb-4">Contact Us</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Visit Us at T Nagar
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Ready to upgrade your hygiene supplies? Get in touch with Ganga Tissues Pvt Ltd today. Our T Nagar unit is ready to handle your custom and bulk requirements.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="size-12 flex-shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MapPin className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Address</h3>
                  <p className="text-muted-foreground">
                    No. 42, North Boag Road,<br />
                    T Nagar, Chennai - 600017
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="size-12 flex-shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Phone className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                  <a href="tel:+917358169846" className="text-muted-foreground hover:text-primary transition-colors">
                    +91 73581 69846
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="size-12 flex-shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Mail className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <a href="mailto:info@softtissues.com" className="text-muted-foreground hover:text-primary transition-colors">
                    info@softtissues.com
                  </a>
                </div>
              </div>
            </div>

            {/* Quick action buttons */}
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild>
                <a 
                  href="https://wa.me/917358169846?text=Hi%2C%20I%27m%20interested%20in%20your%20tissue%20products" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="size-4" />
                  WhatsApp Now
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="tel:+917358169846">
                  <Phone className="size-4" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>

          {/* Form */}
          <Card className="bg-card">
            <CardContent className="p-6 lg:p-8">
              <h3 className="text-xl font-semibold text-foreground mb-6">Send us a message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your requirements..."
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full" size="lg">
                  <Send className="size-4" />
                  Send via WhatsApp
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Your message will be sent via WhatsApp for faster response.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}`
  },
  {
    name: "components/footer.tsx",
    code: `import Link from "next/link"
import { Package, Truck, MapPin } from "lucide-react"

const quickLinks = [
  { name: "Products", href: "#products" },
  { name: "About Us", href: "#about" },
  { name: "Bulk Orders", href: "#bulk-orders" },
  { name: "Contact", href: "#contact" },
]

const products = [
  "Tissue Napkins",
  "Face Tissues",
  "Kitchen Towels",
  "Custom Orders",
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="size-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">G</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-background leading-tight">Ganga Tissues</span>
                <span className="text-xs text-background/60">Pvt Ltd</span>
              </div>
            </Link>
            <p className="text-sm text-background/70 leading-relaxed">
              Premium tissue manufacturers in Chennai. Quality products, competitive pricing, and reliable delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-background mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-background mb-4">Products</h3>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product} className="text-sm text-background/70">
                  {product}
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold text-background mb-4">Why Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-2 text-sm text-background/70">
                <Package className="size-4 text-primary" />
                Bulk Savings
              </li>
              <li className="flex items-center gap-2 text-sm text-background/70">
                <Truck className="size-4 text-primary" />
                Fast Delivery
              </li>
              <li className="flex items-center gap-2 text-sm text-background/70">
                <MapPin className="size-4 text-primary" />
                Chennai Based
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Ganga Tissues Pvt Ltd. All rights reserved.
          </p>
          <p className="text-sm text-background/60">
            T Nagar, Chennai - 600017
          </p>
        </div>
      </div>
    </footer>
  )
}`
  },
  {
    name: "app/globals.css",
    code: `@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(0.985 0.002 90);
  --foreground: oklch(0.25 0.02 250);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.25 0.02 250);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.25 0.02 250);
  --primary: oklch(0.55 0.15 160);
  --primary-foreground: oklch(0.99 0 0);
  --secondary: oklch(0.96 0.01 90);
  --secondary-foreground: oklch(0.25 0.02 250);
  --muted: oklch(0.96 0.005 90);
  --muted-foreground: oklch(0.5 0.01 250);
  --accent: oklch(0.92 0.03 160);
  --accent-foreground: oklch(0.35 0.08 160);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);
  --border: oklch(0.92 0.005 90);
  --input: oklch(0.92 0.005 90);
  --ring: oklch(0.55 0.15 160);
  --radius: 0.75rem;
}

@theme inline {
  --font-sans: var(--font-dm-sans), 'DM Sans', system-ui, sans-serif;
  --font-mono: var(--font-inter), 'Inter', monospace;
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}`
  }
]

export default function DownloadCodePage() {
  const generatePDF = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    })

    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    const margin = 15
    const lineHeight = 4
    const codeLineHeight = 3.5
    const maxWidth = pageWidth - margin * 2

    // Title page
    doc.setFontSize(24)
    doc.setFont("helvetica", "bold")
    doc.text("Ganga Tissues Pvt Ltd", pageWidth / 2, 60, { align: "center" })
    
    doc.setFontSize(16)
    doc.setFont("helvetica", "normal")
    doc.text("Website Source Code", pageWidth / 2, 75, { align: "center" })
    
    doc.setFontSize(12)
    doc.text("Premium Tissue Manufacturers Chennai", pageWidth / 2, 90, { align: "center" })
    
    doc.setFontSize(10)
    doc.setTextColor(100)
    doc.text(`Generated on ${new Date().toLocaleDateString("en-IN", { 
      year: "numeric", 
      month: "long", 
      day: "numeric" 
    })}`, pageWidth / 2, 110, { align: "center" })

    // Table of contents
    doc.addPage()
    doc.setTextColor(0)
    doc.setFontSize(18)
    doc.setFont("helvetica", "bold")
    doc.text("Table of Contents", margin, 25)
    
    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    let tocY = 40
    codeFiles.forEach((file, index) => {
      doc.text(`${index + 1}. ${file.name}`, margin, tocY)
      tocY += 8
    })

    // Code pages
    codeFiles.forEach((file) => {
      doc.addPage()
      
      // File header
      doc.setFillColor(34, 34, 34)
      doc.rect(0, 0, pageWidth, 20, "F")
      doc.setTextColor(255)
      doc.setFontSize(12)
      doc.setFont("helvetica", "bold")
      doc.text(file.name, margin, 13)
      
      // Code content
      doc.setTextColor(30)
      doc.setFontSize(8)
      doc.setFont("courier", "normal")
      
      const lines = file.code.split("\n")
      let y = 30
      
      lines.forEach((line) => {
        if (y > pageHeight - margin) {
          doc.addPage()
          // Continuation header
          doc.setFillColor(34, 34, 34)
          doc.rect(0, 0, pageWidth, 15, "F")
          doc.setTextColor(255)
          doc.setFontSize(10)
          doc.setFont("helvetica", "normal")
          doc.text(`${file.name} (continued)`, margin, 10)
          doc.setTextColor(30)
          doc.setFontSize(8)
          doc.setFont("courier", "normal")
          y = 25
        }
        
        // Handle long lines by wrapping
        const wrappedLines = doc.splitTextToSize(line || " ", maxWidth)
        wrappedLines.forEach((wrappedLine: string) => {
          if (y > pageHeight - margin) {
            doc.addPage()
            doc.setFillColor(34, 34, 34)
            doc.rect(0, 0, pageWidth, 15, "F")
            doc.setTextColor(255)
            doc.setFontSize(10)
            doc.setFont("helvetica", "normal")
            doc.text(`${file.name} (continued)`, margin, 10)
            doc.setTextColor(30)
            doc.setFontSize(8)
            doc.setFont("courier", "normal")
            y = 25
          }
          doc.text(wrappedLine, margin, y)
          y += codeLineHeight
        })
      })
    })

    // Footer page
    doc.addPage()
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(0)
    doc.text("Contact Information", margin, 30)
    
    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    doc.text("Ganga Tissues Pvt Ltd", margin, 45)
    doc.text("No. 42, North Boag Road", margin, 53)
    doc.text("T Nagar, Chennai - 600017", margin, 61)
    doc.text("Phone: +91 73581 69846", margin, 75)
    doc.text("Email: info@softtissues.com", margin, 83)
    
    doc.setFontSize(10)
    doc.setTextColor(100)
    doc.text("This document contains the complete source code for the Ganga Tissues website.", margin, 100)
    doc.text("Built with Next.js, React, Tailwind CSS, and shadcn/ui components.", margin, 108)

    doc.save("ganga-tissues-website-code.pdf")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-lg w-full">
        <CardHeader className="text-center">
          <div className="size-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <FileCode className="size-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Download Source Code</CardTitle>
          <CardDescription className="text-base">
            Get the complete source code for the Ganga Tissues website as a PDF document.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-muted/50 rounded-xl p-4 space-y-2">
            <p className="text-sm font-medium text-foreground">Included Files:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              {codeFiles.map((file) => (
                <li key={file.name} className="flex items-center gap-2">
                  <div className="size-1.5 rounded-full bg-primary" />
                  {file.name}
                </li>
              ))}
            </ul>
          </div>

          <Button size="lg" className="w-full" onClick={generatePDF}>
            <Download className="size-5" />
            Download PDF
          </Button>

          <div className="flex justify-center">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="size-4" />
                Back to Website
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
