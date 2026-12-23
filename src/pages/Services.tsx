import { motion } from "framer-motion";
import { Clock, Droplets, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";

import hotTowelsImage from "@/assets/services-head-near.png.asset.json";
import santaSleighBanner from "@/assets/services-santa-sleigh.png.asset.json";

const services = [
  {
    title: "Swedish Body-Work",
    duration: "60 min",
    price: "$60",
    description: "Signature full-body Swedish body-work.  Flowing strokes promote deep relaxation and improved circulation.",
    popular: true,
  },
  {
    title: "Extended Swedish Body-Work",
    duration: "75 min",
    price: "$75",
    description: "Signature full-body Swedish body-work with a tad more work on the hamstrings, calves and feet.  Flowing strokes promote deep relaxation and improved circulation.",
    popular: false,
  },
  {
    title: "Restorative Swedish Body-Work",
    duration: "90 min",
    price: "$105",
    description: "An indulgent session allowing extra time for each section of the body including the feet.",
    popular: false,
  },
  {
    title: "Soft Touch Body-Work",
    duration: "60 min",
    price: "$60",
    description: "A quiet, no-talking session of whisper-soft touch and gentle, rhythmic sounds to settle the nervous system and invite deep, dreamy relaxation.",
    popular: false,
  },
  {
    title: "Foot Reflexology",
    duration: "30 min",
    price: "$30",
    description: "A focused session for the feet using gentle pressure on reflex points to encourage relaxation and whole-body balance.",
    popular: false,
  },
];

const enhancements = [
  { title: "Shower", price: "$6.00 each", description: "Take one when you arrive, after your session, or both." },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        title="Services"
        subtitle="Swedish body-work sessions crafted for your comfort and healing."
        dividerSrc={new URL(santaSleighBanner.url, "https://earthymassage.lovable.app").href}
        artClassName="max-w-3xl md:max-w-4xl"
      />

      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-[1fr_1.5fr] gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="space-y-6">
                <img
                  src={new URL(hotTowelsImage.url, "https://earthymassage.lovable.app").href}
                  alt="Man resting face down with a towel covering his hips and steaming hot towels on his back and legs"
                  className="rounded-lg shadow-card w-full object-cover"
                />
                <p className="text-center text-lg font-body text-muted-foreground">
                  Optional Hot Towels
                </p>
              </div>
            </motion.div>

            <div key="services-by-duration" className="space-y-4">
              {services.map((s, i) => (
                <motion.div
                  key={`${s.title}-${s.duration}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-card rounded-lg p-6 shadow-soft border border-border/30 relative"
                >
                  {s.popular && (
                    <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-body px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-display text-xl text-foreground mb-1">{s.title}</h3>
                  <div className="flex items-center gap-3 text-sm font-body mb-3">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" /> {s.duration}
                    </span>
                    <span className="text-primary font-semibold">{s.price}</span>
                  </div>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{s.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Enhancements */}
          <div className="max-w-5xl mx-auto mt-20">
            <h2 className="font-display text-3xl text-foreground text-center mb-10">Enhancements</h2>
            <div className="flex justify-center">
              {enhancements.map((e, i) => (
                <motion.div
                  key={e.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-card rounded-lg p-6 shadow-soft border border-border/30 text-center"
                >
                  <h3 className="font-display text-xl text-foreground mb-1">{e.title}</h3>
                  <p className="text-primary font-body font-semibold text-sm mb-2">{e.price}</p>
                  {e.description && <p className="text-muted-foreground font-body text-sm">{e.description}</p>}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <Link to="/book">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body tracking-wide text-base px-10 py-6">
                Book Your Session
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
