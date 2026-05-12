import Link from "next/link"
import Image from "next/image"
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
              <Image 
                src="/images/logo.png" 
                alt="Ganga Tissues Pvt Ltd" 
                width={160} 
                height={50} 
                className="h-14 w-auto brightness-0 invert"
              />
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
            &copy; {new Date().getFullYear()} Ganga Tissues Pvt Ltd. All rights reserved.
          </p>
          <p className="text-sm text-background/60">
            T Nagar, Chennai - 600017
          </p>
        </div>
      </div>
    </footer>
  )
}
