import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShield, faCertificate, faUsers, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description: "SkyLens Drone Photography — FAA-certified pilots delivering cinematic aerial imagery across the Bay Area since 2018.",
};

const values = [
  {
    icon: faShield,
    title: "Safety First",
    description: "Every flight is meticulously planned with comprehensive pre-flight checks. We're fully insured and 100% safety compliant with zero incidents."
  },
  {
    icon: faCertificate,
    title: "Certified Excellence",
    description: "All our pilots hold FAA Part 107 certification and undergo continuous training on the latest drone technology and regulations."
  },
  {
    icon: faUsers,
    title: "Client Partnership",
    description: "We don't just deliver files — we partner with you to understand your goals and create visuals that achieve your specific objectives."
  }
];

export default function AboutPage() {
  return (
    <>
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight mb-4">About SkyLens</h1>
            <p className="text-lg text-muted-foreground">
              We&apos;re a team of FAA-certified drone pilots, photographers, and storytellers on a mission to transform how the world is seen from above.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  SkyLens Drone Photography was founded in 2018 by aerospace engineer and photographer James Torres. What started as a passion project — filming Bay Area sunsets from a DJI Phantom — quickly grew into a full-service aerial imaging company when a local real estate agent saw the footage and asked, "Can you do this for my listings?"
                </p>
                <p>
                  Since then, we&apos;ve completed over 500 projects across real estate, construction, events, and industrial sectors. Our team of six FAA-certified pilots brings together backgrounds in cinematography, engineering, and data science to deliver visuals that are as precise as they are beautiful.
                </p>
                <p>
                  We use the latest drone technology — including RTK-enabled mapping drones, thermal imaging payloads, and cinema-grade cameras — to give our clients perspectives that were once only possible with helicopters and cranes.
                </p>
              </div>
              <div className="mt-6">
                <Link href="/contact" className="inline-flex">
                  <Button>Work With Us <FontAwesomeIcon icon={faArrowRight} className="size-3.5 ml-2" /></Button>
                </Link>
              </div>
            </div>
            <div className="w-full h-80 sm:h-96 bg-muted rounded-2xl flex items-center justify-center overflow-hidden">
              <img src="/images/hero/hero-bg.jpg" alt="SkyLens team piloting a drone" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Our Values</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {values.map((v) => (
              <Card key={v.title} className="glass-card text-center">
                <CardContent className="p-6 pt-6">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
                    <FontAwesomeIcon icon={v.icon} className="size-5" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
