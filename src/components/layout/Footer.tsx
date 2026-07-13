import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faYoutube, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-3">
              <img src="/logo.svg" alt="SkyLens" className="h-8 w-auto" />
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              Professional drone photography and aerial cinematography for real estate, construction, events, and more.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faInstagram} className="size-4" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faYoutube} className="size-4" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faLinkedinIn} className="size-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/services" className="hover:text-primary transition-colors">All Services</Link></li>
              <li><Link href="/services/aerial-photography" className="hover:text-primary transition-colors">Aerial Photography</Link></li>
              <li><Link href="/services/real-estate-drone" className="hover:text-primary transition-colors">Real Estate Drone</Link></li>
              <li><Link href="/services/construction-monitoring" className="hover:text-primary transition-colors">Construction Monitoring</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/projects" className="hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Get in Touch</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>hello@skylensdrone.com</li>
              <li>(555) 123-4567</li>
              <li>San Francisco, CA</li>
              <li>Mon–Sat, 7am–7pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} SkyLens Drone Photography. All rights reserved. FAA Part 107 Certified.
        </div>
      </div>
    </footer>
  );
}
