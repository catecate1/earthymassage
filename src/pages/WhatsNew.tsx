import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Sparkles, Calendar } from "lucide-react";

const updates = [
  {
    date: "December 2026",
    title: "Shower Is Back as an Option",
    body: "The shower is back as an option for your visit.  You can take one when you arrive, after your session, or both.  $6.00 each.",
  },
  {
    date: "August 2026",
    title: "Credit Cards Now Accepted In-Office",
    body: "I now accept credit and debit cards right in the office at the time of your session, in addition to cash.  Online card payments through booking are still available too.",
  },
];

const WhatsNew = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader title="What's New" subtitle="The latest updates, offerings, and announcements" />

      <section className="py-16">
        <div className="container max-w-3xl">
          <div className="space-y-8">
            {updates.map((u, i) => (
              <div key={i} className="bg-card rounded-lg p-6 shadow-soft border border-border/40">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="font-body text-xs text-primary font-semibold uppercase tracking-wider">{u.date}</span>
                </div>
                <h3 className="font-display text-xl text-foreground mb-2">{u.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{u.body}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 bg-petal rounded-lg p-8">
            <Sparkles className="w-6 h-6 text-primary mx-auto mb-3" />
            <p className="font-display text-lg text-foreground mb-2">Stay in the Loop</p>
            <p className="font-body text-sm text-muted-foreground">Check back often for new services, seasonal specials, and wellness tips.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WhatsNew;
