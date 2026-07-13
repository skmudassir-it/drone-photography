import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome, faPhone } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-xl px-4 text-center">
        <div className="text-8xl font-bold text-slate-200 mb-4">404</div>
        <h1 className="text-2xl font-bold tracking-tight mb-2">Altitude Lost</h1>
        <p className="text-muted-foreground mb-8">
          Looks like this page flew out of range. Let&apos;s get you back on course.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="inline-flex">
            <Button>
              <FontAwesomeIcon icon={faHome} className="size-4 mr-2" /> Back Home
            </Button>
          </Link>
          <Link href="/contact" className="inline-flex">
            <Button variant="outline">
              <FontAwesomeIcon icon={faPhone} className="size-4 mr-2" /> Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
