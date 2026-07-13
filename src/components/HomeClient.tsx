"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight, faCheck, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { services, testimonials } from "@/lib/data";

const heroHighlights = [
  "FAA Part 107 Certified",
  "4K/8K Ultra HD",
  "Licensed & Insured",
  "48-Hour Turnaround",
];

export default function HomeClient() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(true); }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-primary/40 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4 bg-white/10 text-white border-white/20">
              FAA Part 107 Certified
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              See Your World<br />From Above
            </h1>
            <p className="text-lg sm:text-xl text-white/70 mb-8 max-w-xl">
              Professional drone photography and aerial cinematography that elevates your real estate, construction, and commercial projects.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              {heroHighlights.map((h) => (
                <div key={h} className="flex items-center gap-2 text-sm text-white/60">
                  <FontAwesomeIcon icon={faCheck} className="size-3.5 text-accent" />
                  {h}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex">
                <Button size="lg">Get a Free Quote</Button>
              </Link>
              <Link href="/projects" className="inline-flex">
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Portfolio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About strip */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
            We bring the sky&apos;s perspective to the ground
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed max-w-2xl mx-auto">
            SkyLens Drone Photography delivers cinematic aerial imagery that transforms how properties, projects, and events are seen. Our FAA-certified pilots use the latest drone technology to capture stunning visuals — safely, efficiently, and creatively. From luxury real estate to industrial inspections, we help our clients see what matters most.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-3">Our Services</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Professional aerial solutions tailored to your industry
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group">
                <Card className="glass-card transition-shadow hover:shadow-lg h-full overflow-hidden">
                  <div className="w-full h-44 bg-muted flex items-center justify-center overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  </div>
                  <CardHeader>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-2">
                      <FontAwesomeIcon icon={service.icon} className="size-4" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex">
              <Button variant="outline">
                All Services <FontAwesomeIcon icon={faArrowRight} className="size-3.5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Projects Completed" },
              { value: "150+", label: "Happy Clients" },
              { value: "6", label: "FAA-Certified Pilots" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl sm:text-4xl font-bold mb-1">{s.value}</div>
                <div className="text-sm text-primary-foreground/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-3">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Trusted by real estate agents, construction managers, and event planners across the Bay Area
            </p>
          </div>
          <TestimonialCarousel items={testimonials} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card className="glass-card text-center p-10 sm:p-14">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
              Ready to elevate your perspective?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Get a custom quote for your project. We&apos;ll respond within 2 hours.
            </p>
            <Link href="/contact" className="inline-flex">
              <Button size="lg">
                Get Your Free Quote <FontAwesomeIcon icon={faChevronRight} className="size-4 ml-2" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </>
  );
}
