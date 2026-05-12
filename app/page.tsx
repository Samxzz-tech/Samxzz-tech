import { Header } from "@/components/header"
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
}
