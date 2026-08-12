"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Activity,
  AtSign,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Dumbbell,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Star,
  Timer,
  Trophy,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const navItems = [
  ["Training", "#training"],
  ["Coaches", "#coaches"],
  ["Facilities", "#facilities"],
  ["Membership", "#membership"],
  ["Contact", "#contact"],
] as const;

const features: Array<{
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  icon: LucideIcon;
}> = [
  {
    title: "Strength training",
    eyebrow: "01 / Build",
    description: "Precision equipment, Olympic platforms, and room to move serious weight.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=85",
    icon: Dumbbell,
  },
  {
    title: "Functional training",
    eyebrow: "02 / Move",
    description: "Athletic conditioning that transfers beyond the gym floor.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85",
    icon: Zap,
  },
  {
    title: "Cardio zone",
    eyebrow: "03 / Endure",
    description: "Performance cardio with immersive metrics and zero waiting.",
    image:
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=85",
    icon: Activity,
  },
  {
    title: "Personal coaching",
    eyebrow: "04 / Progress",
    description: "A plan built around your body, your data, and your ambition.",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1600&q=85",
    icon: Trophy,
  },
  {
    title: "Recovery suite",
    eyebrow: "05 / Restore",
    description: "Cold, heat, and compression therapies designed for the next session.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85",
    icon: HeartPulse,
  },
  {
    title: "Group classes",
    eyebrow: "06 / Together",
    description: "Small-format sessions. Big-room energy. Coaching that knows your name.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=85",
    icon: Users,
  },
];

const coaches = [
  {
    name: "Mara Reyes",
    specialty: "Strength & performance",
    experience: "12 years coaching",
    description: "Former national powerlifter helping athletes find sustainable strength.",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Julian Park",
    specialty: "Movement & conditioning",
    experience: "9 years coaching",
    description: "Hybrid training specialist turning better movement into real performance.",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Nia Carter",
    specialty: "Mobility & recovery",
    experience: "10 years coaching",
    description: "Recovery strategist pairing mobility, breathwork, and resilient training.",
    image:
      "https://images.unsplash.com/photo-1609899537878-88d5ba429bdb?auto=format&fit=crop&w=900&q=85",
  },
];

const gallery = [
  ["Strength floor", "https://images.unsplash.com/photo-1689877020200-403d8542d95d?auto=format&fit=crop&w=1600&q=85"],
  ["Free weights", "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=85"],
  ["Cardio lab", "https://images.unsplash.com/photo-1570829460005-c840387bb1ca?auto=format&fit=crop&w=1200&q=85"],
  ["Locker rooms", "https://images.unsplash.com/photo-1637666062717-1c6bcfa4a4df?auto=format&fit=crop&w=1200&q=85"],
  ["Recovery", "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85"],
  ["Functional arena", "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=85"],
] as const;

const plans = [
  {
    name: "Essential",
    price: 79,
    description: "Everything you need to train on your terms.",
    features: ["24/7 gym access", "Premium locker access", "Four classes monthly"],
  },
  {
    name: "Performance",
    price: 129,
    description: "Structure, variety, and feedback for faster progress.",
    features: ["Everything in Essential", "Unlimited classes", "Quarterly fitness assessment", "Adaptive training programs"],
    popular: true,
  },
  {
    name: "Elite",
    price: 219,
    description: "High-touch coaching for your highest standard.",
    features: ["Everything in Performance", "Two personal sessions monthly", "Full recovery suite", "Nutrition consultation"],
  },
];

const testimonials = [
  {
    quote: "Daily Grind changed the way I train. Every detail makes it easier to show up focused and leave stronger.",
    name: "Sofia M.",
    meta: "Member since 2022",
  },
  {
    quote: "The coaching is direct, personal, and backed by data. I hit a five-year strength goal in four months.",
    name: "Eli T.",
    meta: "Performance member",
  },
  {
    quote: "It feels more like a private athletic club than a gym. The energy is serious, never intimidating.",
    name: "Amara L.",
    meta: "Elite member",
  },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Counter({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      const frame = requestAnimationFrame(() => setValue(end));
      return () => cancelAnimationFrame(frame);
    }
    let frame = 0;
    const startedAt = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / 1300, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, inView, reduceMotion]);

  return (
    <span ref={ref}>
      {prefix}{value.toLocaleString()}{suffix}
    </span>
  );
}

function ButtonLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" }) {
  return (
    <a
      href={href}
      className={`button button--${variant}`}
    >
      <span>{children}</span>
      <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
    </a>
  );
}

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Daily Grind Athletics home">
      <span className="logo__mark"><span /></span>
      <span>DAILY GRIND<small>ATHLETICS</small></span>
    </a>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <motion.header className="site-nav" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className="nav-cta" href="#membership">Join now <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" type="button" onClick={() => setOpen(true)} aria-label="Open navigation menu" aria-expanded={open}>
          <Menu size={23} />
        </button>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, clipPath: "circle(0% at 90% 8%)" }} animate={{ opacity: 1, clipPath: "circle(150% at 90% 8%)" }} exit={{ opacity: 0, clipPath: "circle(0% at 90% 8%)" }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
            <div className="mobile-menu__top">
              <Logo />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close navigation menu"><X size={25} /></button>
            </div>
            <nav aria-label="Mobile navigation">
              {navItems.map(([label, href], index) => (
                <motion.a href={href} key={href} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + index * 0.06 }}>
                  <span>0{index + 1}</span>{label}<ArrowUpRight size={24} />
                </motion.a>
              ))}
            </nav>
            <a className="mobile-menu__cta" href="#membership" onClick={() => setOpen(false)}>Start your membership <ArrowRight size={20} /></a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="hero__image" style={{ y: imageY }} aria-hidden="true">
        <img src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=2200&q=90" alt="" fetchPriority="high" />
      </motion.div>
      <div className="hero__grain" aria-hidden="true" />
      <div className="hero__content shell">
        <motion.p className="eyebrow hero__eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.7 }}>
          <span /> One standard. No ceiling.
        </motion.p>
        <h1 aria-label="Build your strongest self">
          <span className="hero-line"><motion.span initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>Build your</motion.span></span>
          <span className="hero-line hero-line--accent"><motion.span initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}>strongest self.</motion.span></span>
        </h1>
        <motion.div className="hero__lower" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8 }}>
          <p>Elite coaching. Next-level equipment. A community built to push you further.</p>
          <div className="hero__actions">
            <ButtonLink href="#membership">Join now</ButtonLink>
            <ButtonLink href="#training" variant="secondary">Explore the gym</ButtonLink>
          </div>
        </motion.div>
      </div>
      <motion.div className="hero__stats shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        <div><strong><Counter end={2500} suffix="+" /></strong><span>Active members</span></div>
        <div><strong><Counter end={20} suffix="+" /></strong><span>Expert coaches</span></div>
        <div><strong>24/7</strong><span>Always open</span></div>
      </motion.div>
      <a className="scroll-cue" href="#training"><span>Scroll to move</span><ArrowDown size={16} /></a>
    </section>
  );
}

function Training() {
  return (
    <section className="section training" id="training">
      <div className="shell">
        <Reveal className="section-heading">
          <div><p className="eyebrow">The Daily Grind experience</p><h2>Everything you need.<br /><em>Nothing you don’t.</em></h2></div>
          <p>Six purpose-built zones, one seamless training experience. Move freely between effort and recovery.</p>
        </Reveal>
        <div className="bento-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal className={`feature-card feature-card--${index + 1}`} key={feature.title} delay={(index % 2) * 0.08}>
                <motion.article whileHover="hover" initial="idle">
                  <motion.img src={feature.image} alt="" loading="lazy" variants={{ idle: { scale: 1 }, hover: { scale: 1.045 } }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
                  <div className="feature-card__veil" />
                  <div className="feature-card__top"><span>{feature.eyebrow}</span><span className="icon-disc"><Icon size={19} /></span></div>
                  <div className="feature-card__copy"><h3>{feature.title}</h3><p>{feature.description}</p></div>
                  <span className="feature-card__arrow"><ArrowUpRight size={21} /></span>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="statement">
      <div className="statement__track" aria-hidden="true"><span>MOVE WITH INTENT • MOVE WITH INTENT •&nbsp;</span><span>MOVE WITH INTENT • MOVE WITH INTENT •&nbsp;</span></div>
      <div className="shell">
        <Reveal><p className="eyebrow">More than a gym</p></Reveal>
        <h2>
          {[["This isn’t just", false], ["a gym. It’s where", false], ["limits get redefined.", true]].map(([line, accent], index) => (
            <span className={accent ? "accent" : ""} key={String(line)}><motion.span initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-20%" }} transition={{ duration: 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span></span>
          ))}
        </h2>
      </div>
    </section>
  );
}

function Coaches() {
  return (
    <section className="section coaches" id="coaches">
      <div className="shell">
        <Reveal className="section-heading section-heading--center">
          <div><p className="eyebrow">Meet your coaches</p><h2>Expert guidance.<br /><em>Human connection.</em></h2></div>
          <p>No hype. No one-size-fits-all plans. Just experienced coaches who understand how to get the best from you.</p>
        </Reveal>
        <div className="coach-grid">
          {coaches.map((coach, index) => (
            <Reveal className="coach-card" key={coach.name} delay={index * 0.08}>
              <motion.article whileHover="hover">
                <div className="coach-card__image"><motion.img src={coach.image} alt={`${coach.name}, ${coach.specialty} coach`} loading="lazy" variants={{ hover: { scale: 1.04 } }} transition={{ duration: 0.65 }} /><div className="coach-card__overlay" /></div>
                <div className="coach-card__details"><span>0{index + 1}</span><div><h3>{coach.name}</h3><p className="coach-card__specialty">{coach.specialty}</p></div><a href="mailto:coach@dailygrindathletics.com" aria-label={`Contact ${coach.name}`}><AtSign size={18} /></a></div>
                <div className="coach-card__bio"><span>{coach.experience}</span><p>{coach.description}</p></div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Facilities() {
  return (
    <section className="section facilities" id="facilities">
      <div className="shell">
        <Reveal className="section-heading"><div><p className="eyebrow">Built for performance</p><h2>Space that changes<br /><em>how you show up.</em></h2></div><p>19,000 square feet of considered design—so every session feels focused, fluid, and uncompromised.</p></Reveal>
        <div className="gallery-grid">
          {gallery.map(([label, image], index) => (
            <Reveal className={`gallery-item gallery-item--${index + 1}`} key={label} delay={(index % 3) * 0.05}>
              <motion.figure whileHover="hover"><motion.img src={image} alt={`${label} at Daily Grind Athletics`} loading="lazy" variants={{ hover: { scale: 1.05 } }} transition={{ duration: 0.7 }} /><div className="gallery-item__overlay" /><figcaption><span>0{index + 1}</span>{label}<ArrowUpRight size={18} /></figcaption></motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Membership() {
  return (
    <section className="section membership" id="membership">
      <div className="membership__glow" />
      <div className="shell">
        <Reveal className="membership__heading"><p className="eyebrow">Choose your commitment</p><h2>One membership.<br /><em>Zero limits.</em></h2><p>Transparent monthly pricing. No joining fee. Pause or cancel with 30 days’ notice.</p></Reveal>
        <div className="plan-grid">
          {plans.map((plan, index) => (
            <Reveal className={`plan ${plan.popular ? "plan--popular" : ""}`} key={plan.name} delay={index * 0.08}>
              {plan.popular && <span className="plan__badge"><Sparkles size={14} /> Most popular</span>}
              <div className="plan__number">0{index + 1}</div>
              <h3>{plan.name}</h3><p>{plan.description}</p>
              <div className="plan__price"><span>$</span><strong>{plan.price}</strong><small>/ month</small></div>
              <ul>{plan.features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}</ul>
              <a href="mailto:membership@dailygrindathletics.com?subject=Membership%20inquiry">Choose {plan.name}<ArrowRight size={17} /></a>
            </Reveal>
          ))}
        </div>
        <p className="membership__note">Need help choosing? <a href="mailto:membership@dailygrindathletics.com">Talk to our membership team <ArrowUpRight size={14} /></a></p>
      </div>
    </section>
  );
}

function Proof() {
  return (
    <section className="section proof">
      <div className="shell">
        <div className="proof__lead">
          <Reveal><p className="eyebrow">Results, not promises</p><div className="proof__big"><Counter end={94} suffix="%" /></div><h2>of members feel stronger within their first 90 days.</h2><p>Based on Daily Grind’s quarterly member progress survey.</p></Reveal>
          <Reveal className="proof__metrics"><div><strong><Counter end={4} suffix=".9" /></strong><span><Star size={14} fill="currentColor" /> Average member rating</span></div><div><strong><Counter end={68} suffix="%" /></strong><span><Timer size={14} /> More training consistency</span></div><div><strong><Counter end={9} suffix="/10" /></strong><span><Trophy size={14} /> Hit a personal milestone</span></div></Reveal>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item, index) => <Reveal className="testimonial" key={item.name} delay={index * 0.07}><div className="testimonial__stars">{Array.from({ length: 5 }).map((_, star) => <Star key={star} size={14} fill="currentColor" />)}</div><blockquote>“{item.quote}”</blockquote><div><span>{item.name.slice(0, 1)}</span><p><strong>{item.name}</strong><small>{item.meta}</small></p></div></Reveal>)}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final-cta" id="contact">
      <div className="final-cta__image" aria-hidden="true"><img src="https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=2200&q=90" alt="" loading="lazy" /></div>
      <div className="final-cta__overlay" />
      <div className="final-cta__outline" aria-hidden="true">NEXT LEVEL</div>
      <div className="shell"><Reveal><p className="eyebrow">Make your move</p><h2>Your next level<br /><em>starts here.</em></h2><p>One session can change your direction. Book a complimentary club tour and experience Daily Grind for yourself.</p><ButtonLink href="mailto:membership@dailygrindathletics.com?subject=Start%20training">Start training</ButtonLink></Reveal></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top"><Logo /><p>Performance, elevated.<br />Every day. Every rep.</p></div>
        <div className="footer__grid">
          <div><span>Explore</span>{navItems.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</div>
          <div><span>Visit</span><p><MapPin size={16} /> 128 Mercer Street<br />New York, NY 10012</p><p><Clock3 size={16} /> Open 24 hours<br />Staffed 6am–10pm</p></div>
          <div><span>Connect</span><a href="tel:+12125550184"><Phone size={16} /> +1 212 555 0184</a><a href="mailto:hello@dailygrindathletics.com"><Mail size={16} /> hello@dailygrindathletics.com</a></div>
          <div><span>Follow</span><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={14} /></a><a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={14} /></a></div>
        </div>
        <div className="footer__bottom"><span>© {new Date().getFullYear()} Daily Grind Athletics</span><span>Privacy</span><span>Terms</span><a href="#top">Back to top <ArrowUpRight size={14} /></a></div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="site-wrap">
        <Navigation />
        <main><Hero /><Training /><Statement /><Coaches /><Facilities /><Membership /><Proof /><FinalCta /></main>
        <Footer />
        <a className="floating-join" href="#membership"><span>Join now</span><ArrowUpRight size={18} /></a>
      </div>
    </MotionConfig>
  );
}
