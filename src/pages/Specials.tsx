import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import santaSleighBanner from "@/assets/services-santa-sleigh.png.asset.json";
import rainCheckTicket from "@/assets/rain-check-dated.png.asset.json";
import DiscountWheel from "@/components/DiscountWheel";
import { isWheelLive } from "@/lib/discount-wheel";
import {
  HOLIDAY_SPECIAL_DATES,
  HOLIDAY_SPECIAL_OFFERS,
  isHolidaySpecialLive,
} from "@/lib/holiday-special";
import {
  PRICE_MATCH_PRICE,
  PRICE_MATCH_TERMS,
  PRICE_MATCH_TITLE,
  isPriceMatchLive,
} from "@/lib/price-match-special";
import {
  EARLY_BIRD_PRICE,
  EARLY_BIRD_TERMS,
  EARLY_BIRD_TITLE,
  isEarlyBirdLive,
} from "@/lib/early-bird-special";
import {
  THANKSGIVING_PRICE,
  THANKSGIVING_TERMS,
  THANKSGIVING_TITLE,
  isThanksgivingLive,
} from "@/lib/thanksgiving-special";
import {
  BLACK_FRIDAY_PRICE,
  BLACK_FRIDAY_TERMS,
  BLACK_FRIDAY_TITLE,
  isBlackFridayLive,
} from "@/lib/black-friday-special";



const Specials = () => {

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        title="Current Specials"
        subtitle="Take advantage of these limited-time offers and treat yourself."
        dividerSrc={new URL(santaSleighBanner.url, "https://earthymassage.lovable.app").href}
        artClassName="max-w-3xl md:max-w-4xl"
      />

      <section className="py-16 bg-background">
        <div className="container">
          {isHolidaySpecialLive() && (
            <div className="max-w-xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-lg p-8 shadow-soft border border-border/30 text-center">
                <h3 className="font-display text-xl text-foreground mb-2">Holiday Specials</h3>
                <p className="text-muted-foreground font-body text-sm mb-6">
                  {HOLIDAY_SPECIAL_DATES}
                </p>
                <div className="divide-y divide-border/30">
                  {HOLIDAY_SPECIAL_OFFERS.map((offer) => (
                    <div key={offer.code} className="py-5 first:pt-0 last:pb-0">
                      <h4 className="font-display text-lg text-foreground mb-2">
                        {offer.service}
                      </h4>
                      <p className="font-display text-2xl text-[hsl(var(--patriotic-red))] mb-2">${offer.discount.toFixed(2)} Off</p>
                      <p className="text-muted-foreground font-body text-sm leading-relaxed">
                        Use promo code <span className="font-bold text-foreground">{offer.code}</span> when booking online.
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          <div className="max-w-xl mx-auto mb-12">
            <div className="bg-card rounded-lg p-8 shadow-soft border border-border/30 text-center">
              <img
                src={new URL(rainCheckTicket.url, "https://earthymassage.lovable.app").href}
                alt="Old-fashioned Rain Check ticket — Good until Jan 14 2027"
                className="w-full max-w-sm mx-auto mb-6 rounded-md"
                width={1536}
                height={1024}
              />
              <p className="text-muted-foreground font-body text-base leading-relaxed mb-6">
                Missed the holiday specials?  Here's your Rain Check for the same discounts.
              </p>
              <div className="divide-y divide-border/30">
                {HOLIDAY_SPECIAL_OFFERS.map((offer) => (
                  <div key={offer.service} className="py-5 first:pt-0 last:pb-0">
                    <h4 className="font-display text-lg text-foreground mb-2">{offer.service}</h4>
                    <p className="font-display text-2xl text-[hsl(var(--patriotic-red))]">${offer.discount.toFixed(2)} Off</p>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed mt-2">
                      Use promo code <span className="font-bold text-foreground">{offer.code}</span> when booking online.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-1 gap-8 max-w-xl mx-auto">
            <div
              className="bg-card rounded-lg p-8 shadow-soft border border-border/30 text-center">
              
              <span className="inline-block bg-petal text-primary font-body px-3 py-1 rounded-full mb-4 text-sm">
                Loyalty Reward
              </span>
              <div className="w-10 h-10 rounded-full bg-petal flex items-center justify-center mb-4 mx-auto">
                <Gift className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-2">Every 3rd Consecutive Standard Rate Service Of Equal Value</h3>
              <p className="font-display text-2xl text-primary mb-4">50% Off Standard Rate</p>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                 I'll keep track! No codes to enter.
              </p>
            </div>
          </div>

          {isWheelLive() && (
            <div className="grid md:grid-cols-1 gap-8 max-w-xl mx-auto mb-12">
              <DiscountWheel />
            </div>
          )}

          {isEarlyBirdLive() && (
            <div className="grid md:grid-cols-1 gap-8 max-w-xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-lg p-8 shadow-soft border border-border/30 text-center">

                <span className="inline-block bg-petal text-primary font-body px-3 py-1 rounded-full mb-4 text-sm">
                  Early Bird Special
                </span>
                <h3 className="font-display text-xl text-foreground mb-2">{EARLY_BIRD_TITLE}</h3>
                <p className="font-display text-2xl text-primary mb-4">{EARLY_BIRD_PRICE}</p>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {EARLY_BIRD_TERMS}
                </p>
              </motion.div>
            </div>
          )}

          {isThanksgivingLive() && (
            <div className="grid md:grid-cols-1 gap-8 max-w-xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-lg p-8 shadow-soft border border-border/30 text-center">

                <span className="inline-block bg-petal text-primary font-body px-3 py-1 rounded-full mb-4 text-sm">
                  Thanksgiving Special
                </span>
                <h3 className="font-display text-xl text-foreground mb-2">{THANKSGIVING_TITLE}</h3>
                <p className="font-display text-2xl text-primary mb-4">{THANKSGIVING_PRICE}</p>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {THANKSGIVING_TERMS}
                </p>
              </motion.div>
            </div>
          )}

          {isBlackFridayLive() && (
            <div className="grid md:grid-cols-1 gap-8 max-w-xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-lg p-8 shadow-soft border border-border/30 text-center">

                <span className="inline-block bg-petal text-primary font-body px-3 py-1 rounded-full mb-4 text-sm">
                  Thanksgiving &amp; Black Friday Special
                </span>
                <h3 className="font-display text-xl text-foreground mb-2">{BLACK_FRIDAY_TITLE}</h3>
                <p className="font-display text-2xl text-primary mb-4">{BLACK_FRIDAY_PRICE}</p>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {BLACK_FRIDAY_TERMS}
                </p>
              </motion.div>
            </div>
          )}

          {isPriceMatchLive() && (
            <div className="grid md:grid-cols-1 gap-8 max-w-xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-lg p-8 shadow-soft border border-border/30 text-center">

                <span className="inline-block bg-petal text-primary font-body px-3 py-1 rounded-full mb-4 text-sm">
                  This Week Only
                </span>
                <h3 className="font-display text-xl text-foreground mb-2">{PRICE_MATCH_TITLE}</h3>
                <p className="font-display text-2xl text-primary mb-4">{PRICE_MATCH_PRICE}</p>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {PRICE_MATCH_TERMS}
                </p>
              </motion.div>
            </div>
          )}



        </div>
      </section>

      <Footer />
    </div>);

};

export default Specials;
