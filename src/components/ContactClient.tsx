"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faPhone, faEnvelope, faMapPin, faClock } from "@fortawesome/free-solid-svg-icons";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Phone required"),
  service: z.string().min(1, "Select a service"),
  message: z.string().min(10, "Tell us about your project"),
});

type FormData = z.infer<typeof formSchema>;

const contactInfo = [
  { icon: faPhone, label: "Phone", value: "(555) 123-4567" },
  { icon: faEnvelope, label: "Email", value: "hello@skylensdrone.com" },
  { icon: faMapPin, label: "Location", value: "San Francisco, CA" },
  { icon: faClock, label: "Hours", value: "Mon–Sat, 7am–7pm" },
];

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { service: "" },
  });

  const onSubmit = async (data: FormData) => {
    setSending(true);
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setSubmitted(true);
    } catch {
      // silently handle
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-3">Get in Touch</h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Tell us about your project. We&apos;ll respond within 2 hours with a custom quote.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Request a Quote</CardTitle>
                  <CardDescription>Fill out the form and we&apos;ll get back to you quickly.</CardDescription>
                </CardHeader>
                <CardContent>
                  {submitted ? (
                    <div className="text-center py-8">
                      <div className="flex size-16 items-center justify-center rounded-full bg-accent/20 text-accent mx-auto mb-4">
                        <FontAwesomeIcon icon={faPaperPlane} className="size-6" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">Message Received!</h3>
                      <p className="text-muted-foreground">
                        Thanks! We&apos;ll review your request and respond within 2 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Input placeholder="Full Name" {...register("name")} />
                          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <Input placeholder="Email Address" type="email" {...register("email")} />
                          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                        </div>
                      </div>
                      <div>
                        <Input placeholder="Phone Number" type="tel" {...register("phone")} />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                      </div>
                      <div>
                        <Select onValueChange={(v: string | null) => setValue("service", v || "", { shouldValidate: true })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a Service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="aerial-photography">Aerial Photography</SelectItem>
                            <SelectItem value="real-estate-drone">Real Estate Drone</SelectItem>
                            <SelectItem value="construction-monitoring">Construction Monitoring</SelectItem>
                            <SelectItem value="event-coverage">Event Coverage</SelectItem>
                            <SelectItem value="industrial-inspection">Industrial Inspection</SelectItem>
                            <SelectItem value="mapping-surveying">Mapping & Surveying</SelectItem>
                          </SelectContent>
                        </Select>
                        <input type="hidden" {...register("service")} />
                        {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                      </div>
                      <div>
                        <Textarea placeholder="Tell us about your project..." rows={4} {...register("message")} />
                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                      </div>
                      <Button type="submit" disabled={sending} className="w-full">
                        {sending ? "Sending..." : "Send Request"} <FontAwesomeIcon icon={faPaperPlane} className="size-3.5 ml-2" />
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact info */}
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <Card key={info.label} className="glass-card">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <FontAwesomeIcon icon={info.icon} className="size-4" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{info.label}</p>
                      <p className="text-sm font-medium">{info.value}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
