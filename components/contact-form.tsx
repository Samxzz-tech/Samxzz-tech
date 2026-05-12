"use client"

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
    const message = `Hi, I'm ${formData.name}.%0A%0A${formData.message}%0A%0AContact: ${formData.phone}${formData.email ? `%0AEmail: ${formData.email}` : ""}`
    window.open(`https://wa.me/917358169846?text=${message}`, "_blank")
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
}
