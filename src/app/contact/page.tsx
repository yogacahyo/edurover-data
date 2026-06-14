import type { Metadata } from "next";
import { MapPin, Mail, Phone, Quote } from "lucide-react";
import Jumbotron from "@/components/ui/Jumbotron";
import ContactForm from "@/components/features/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with our team for support, sales inquiries, or partnership opportunities.",
};

const offices = [
  {
    city: "San Francisco",
    address: "100 Market Street, Suite 300",
    state: "CA 94105, USA",
  },
  {
    city: "London",
    address: "71 Queen Victoria Street",
    state: "EC4V 4AY, UK",
  },
];

const contacts = [
  {
    icon: <Mail className="h-5 w-5" />,
    label: "Email",
    value: "contact@eduroverdata.com",
  },
  {
    icon: <Phone className="h-5 w-5" />,
    label: "Phone",
    value: "+1 (415) 555-0132",
  },
];

export default function ContactPage() {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Jumbotron
          title="Get in Touch"
          description="Have a question, need a demo, or want to partner with us? We'd love to hear from you."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />
      </section>

      {/* Split Screen Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — Info */}
          <div className="space-y-10 order-2 lg:order-1">
            {/* Offices */}
            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Our Offices
              </h2>
              <div className="space-y-4">
                {offices.map((office) => (
                  <div key={office.city} className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600 mt-0.5">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {office.city}
                      </p>
                      <p className="text-sm text-slate-500">{office.address}</p>
                      <p className="text-sm text-slate-500">{office.state}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Contact Information
              </h2>
              <div className="space-y-3">
                {contacts.map((c) => (
                  <div key={c.label} className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">{c.label}</p>
                      <p className="text-sm font-medium text-slate-900">
                        {c.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div className="relative bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <Quote className="h-8 w-8 text-blue-200 mb-3" />
              <p className="text-sm text-slate-600 leading-relaxed italic mb-4">
                &ldquo;Edurover Data transformed the way our team analyzes
                market data. The real-time insights and intuitive dashboards
                have been a game-changer for our strategy team.&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Sarah Chen
                </p>
                <p className="text-xs text-slate-400">
                  VP of Strategy, TechCorp Inc.
                </p>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="order-1 lg:order-2">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900 mb-1">
                Send us a message
              </h2>
              <p className="text-sm text-slate-500 mb-6">
                Fill out the form below and we&apos;ll get back to you within 24
                hours.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
