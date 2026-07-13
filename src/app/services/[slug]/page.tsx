import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { servicesMap, services } from "@/lib/data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesMap[slug];
  if (!service) return { title: "Service Not Found" };
  return { title: service.title, description: service.description };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesMap[slug];

  if (!service) {
    return (
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services" className="inline-flex">
            <Button variant="outline">View All Services</Button>
          </Link>
        </div>
      </section>
    );
  }

  const idx = services.findIndex((s) => s.slug === slug);
  const prev = idx > 0 ? services[idx - 1] : null;
  const next = idx < services.length - 1 ? services[idx + 1] : null;

  return (
    <>
      {/* Hero */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6">
            <FontAwesomeIcon icon={faArrowLeft} className="size-3" /> Back to Services
          </Link>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                <FontAwesomeIcon icon={service.icon} className="size-5" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{service.title}</h1>
              <p className="text-muted-foreground text-lg mb-6">{service.description}</p>
              <Link href="/contact" className="inline-flex">
                <Button size="lg">Request This Service</Button>
              </Link>
            </div>
            <div className="w-full h-64 sm:h-80 bg-muted rounded-2xl flex items-center justify-center overflow-hidden">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">What&apos;s Included</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.features.map((f) => (
              <Card key={f} className="glass-card">
                <CardContent className="p-4 flex items-center gap-3">
                  <FontAwesomeIcon icon={faCheck} className="size-4 text-accent shrink-0" />
                  <span className="text-sm">{f}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card className="glass-card text-center p-10 sm:p-14">
            <h2 className="text-2xl font-bold mb-3">Interested in {service.title}?</h2>
            <p className="text-muted-foreground mb-8">
              Get a personalized quote tailored to your needs
            </p>
            <Link href="/contact" className="inline-flex">
              <Button size="lg">Get a Free Quote <FontAwesomeIcon icon={faArrowRight} className="size-4 ml-2" /></Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Prev/Next */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between gap-4">
            {prev ? (
              <Link href={`/services/${prev.slug}`} className="inline-flex">
                <Button variant="ghost" className="gap-2">
                  <FontAwesomeIcon icon={faArrowLeft} className="size-3.5" /> {prev.title}
                </Button>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/services/${next.slug}`} className="inline-flex">
                <Button variant="ghost" className="gap-2">
                  {next.title} <FontAwesomeIcon icon={faArrowRight} className="size-3.5" />
                </Button>
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </>
  );
}
