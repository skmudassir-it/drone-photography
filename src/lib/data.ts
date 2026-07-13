import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faCamera, faHardHat, faRing, faRulerCombined, faHouse, faIndustry
} from "@fortawesome/free-solid-svg-icons";

export interface ServiceItem {
  title: string;
  slug: string;
  description: string;
  icon: IconDefinition;
  image: string;
  features: string[];
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export const services: ServiceItem[] = [
  {
    title: "Aerial Photography",
    slug: "aerial-photography",
    description: "High-resolution aerial images for real estate, commercial properties, and marketing materials. Captured with professional-grade drones and cameras.",
    icon: faCamera,
    image: "/images/services/aerial-photography.jpg",
    features: [
      "4K and 8K resolution images",
      "Multiple angles and elevations",
      "RAW + JPEG delivery",
      "48-hour standard turnaround",
      "Cloud gallery with unlimited downloads",
      "Licensed for commercial use"
    ]
  },
  {
    title: "Real Estate Drone",
    slug: "real-estate-drone",
    description: "Stunning aerial photos and videos that showcase properties from a unique perspective. Proven to help listings sell faster and at higher prices.",
    icon: faHouse,
    image: "/images/services/real-estate-drone.jpg",
    features: [
      "Twilight & golden hour shoots",
      "Interactive 360° panoramas",
      "Neighborhood flyover videos",
      "Quick 24-hour turnaround",
      "MLS-compliant formatting",
      "Virtual tour integration ready"
    ]
  },
  {
    title: "Construction Monitoring",
    slug: "construction-monitoring",
    description: "Regular aerial progress documentation for construction sites. Track development, identify issues, and create compelling progress reports.",
    icon: faHardHat,
    image: "/images/services/construction-monitoring.jpg",
    features: [
      "Weekly or monthly schedules",
      "Orthomosaic site maps",
      "Progress comparison overlays",
      "3D point cloud models",
      "Safety compliance documentation",
      "Stakeholder-ready reports"
    ]
  },
  {
    title: "Event Coverage",
    slug: "event-coverage",
    description: "Capture weddings, festivals, corporate events, and sports from above. Add dramatic aerial perspectives to your event video.",
    icon: faRing,
    image: "/images/services/event-coverage.jpg",
    features: [
      "Unobtrusive silent drones",
      "Cinematic highlight reels",
      "Live streaming capable",
      "Edited within 5 business days",
      "Music-licensed for social media",
      "Raw footage included"
    ]
  },
  {
    title: "Industrial Inspection",
    slug: "industrial-inspection",
    description: "Safe, efficient drone inspections for towers, roofs, pipelines, and infrastructure. Reduce risk and cut inspection time by up to 80%.",
    icon: faIndustry,
    image: "/images/services/industrial-inspection.jpg",
    features: [
      "Thermal imaging available",
      "Close-up detail capture",
      "Hazardous area access",
      "Detailed inspection reports",
      "Preventative maintenance data",
      "Insurance-grade documentation"
    ]
  },
  {
    title: "Mapping & Surveying",
    slug: "mapping-surveying",
    description: "High-precision aerial mapping and surveying with RTK-enabled drones. Ideal for land development, agriculture, and environmental projects.",
    icon: faRulerCombined,
    image: "/images/services/mapping-surveying.jpg",
    features: [
      "Centimeter-level accuracy",
      "Topographic & contour maps",
      "Volume calculations",
      "NDVI crop analysis",
      "CAD/GIS-compatible exports",
      "Large area coverage"
    ]
  }
];

export const projects: ProjectItem[] = [
  {
    title: "Oceanfront Estate Showcase",
    category: "Real Estate",
    description: "Full aerial package for a $12M Malibu estate, including twilight exteriors, 360° panoramas, and a 2-minute cinematic walkthrough video.",
    image: "/images/projects/oceanfront-estate.jpg",
    tags: ["Real Estate", "Aerial Photo", "Video"]
  },
  {
    title: "Highway 101 Expansion",
    category: "Construction",
    description: "18-month construction monitoring project with bi-weekly orthomosaic mapping and progress reports for Caltrans.",
    image: "/images/projects/highway-expansion.jpg",
    tags: ["Construction", "Mapping", "Long-term"]
  },
  {
    title: "Golden Gate Festival",
    category: "Events",
    description: "Aerial coverage of the 3-day music and arts festival with live drone feeds and a stunning event recap video.",
    image: "/images/projects/golden-gate-festival.jpg",
    tags: ["Events", "Video", "Live"]
  },
  {
    title: "Solar Farm Inspection",
    category: "Industrial",
    description: "Thermal drone inspection of 200-acre solar farm, identifying 47 faulty panels and saving $120K in potential losses.",
    image: "/images/projects/solar-farm.jpg",
    tags: ["Inspection", "Thermal", "Industrial"]
  },
  {
    title: "Napa Valley Vineyard Survey",
    category: "Mapping",
    description: "Precision NDVI mapping of 500 acres of vineyard to optimize irrigation, detect disease, and forecast yield.",
    image: "/images/projects/vineyard-survey.jpg",
    tags: ["Mapping", "Agriculture", "NDVI"]
  },
  {
    title: "Bay Bridge Aerial Documentary",
    category: "Cinematography",
    description: "Cinematic aerial footage of the Bay Bridge for a PBS documentary. Filmed over 4 days at golden hour and blue hour.",
    image: "/images/projects/bay-bridge.jpg",
    tags: ["Cinematography", "Documentary", "Landmark"]
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Chen",
    role: "Real Estate Agent",
    company: "Compass",
    quote: "SkyLens completely transformed our listings. Properties with their aerial photos are selling 30% faster. The twilight shots are absolutely breathtaking.",
    avatar: "/images/team/avatar-1.jpg"
  },
  {
    name: "Marcus Rivera",
    role: "Construction Manager",
    company: "Turner Construction",
    quote: "The orthomosaic maps and progress reports are invaluable. We caught a grading issue on week 3 that would have cost six figures to fix later.",
    avatar: "/images/team/avatar-2.jpg"
  },
  {
    name: "Emily Park",
    role: "Event Director",
    company: "Golden Gate Events",
    quote: "The aerial footage from our festival was the highlight of our marketing campaign. Their team was professional, punctual, and the results were cinematic.",
    avatar: "/images/team/avatar-3.jpg"
  },
  {
    name: "David Kim",
    role: "Facilities Director",
    company: "SolTech Energy",
    quote: "SkyLens inspected our entire solar farm in one day — a job that used to take two weeks with manual crews. The thermal imaging caught issues we'd never have found.",
    avatar: "/images/team/avatar-4.jpg"
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Essential",
    price: "$299",
    description: "Perfect for single-property real estate shoots or small projects.",
    features: [
      "Up to 1 hour on site",
      "20 edited high-res photos",
      "1 property video (60s)",
      "Online gallery delivery",
      "Social media optimized",
      "Standard 48-hour turnaround"
    ]
  },
  {
    name: "Professional",
    price: "$599",
    description: "Ideal for commercial projects, events, and detailed inspections.",
    features: [
      "Up to 3 hours on site",
      "50 edited high-res photos",
      "Full cinematic video (2–3min)",
      "360° panoramic views",
      "RAW files included",
      "24-hour priority turnaround"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For construction monitoring, mapping, and ongoing commercial needs.",
    features: [
      "Flexible scheduling",
      "Unlimited photos & video",
      "Orthomosaic mapping",
      "3D point cloud models",
      "Thermal imaging option",
      "Dedicated project manager"
    ]
  }
];

export const servicesMap = Object.fromEntries(services.map((s) => [s.slug, s]));
