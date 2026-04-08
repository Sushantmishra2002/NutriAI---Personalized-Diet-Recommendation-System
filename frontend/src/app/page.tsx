"use client";
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Brain, Activity, Utensils, ShieldCheck, Zap, Target, TrendingUp, Star } from 'lucide-react';

/* ─── Floating Food Emoji ─── */
function FloatingFood({ emoji, style, animClass }: { emoji: string; style: React.CSSProperties; animClass: string }) {
  return (
    <span
      className={`absolute select-none pointer-events-none text-4xl ${animClass}`}
      style={{ opacity: 0.18, ...style }}
    >
      {emoji}
    </span>
  );
}

/* ─── Animated Counter ─── */
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const duration = 2000;
        const step = (ts: number) => {
          if (!start) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── Data ─── */
const foods = [
  { emoji: '🥑', top: '10%', left: '5%',  delay: '0s',   anim: 'animate-float'  },
  { emoji: '🍎', top: '20%', right: '8%', delay: '1s',   anim: 'animate-float2' },
  { emoji: '🥦', top: '55%', left: '3%',  delay: '2s',   anim: 'animate-float3' },
  { emoji: '🍋', bottom:'15%',right: '5%',delay: '0.5s', anim: 'animate-float'  },
  { emoji: '🫐', top: '75%', left: '8%',  delay: '1.5s', anim: 'animate-float2' },
  { emoji: '🥕', top: '35%', right: '4%', delay: '3s',   anim: 'animate-float3' },
  { emoji: '🍇', bottom:'30%',left: '2%', delay: '2.5s', anim: 'animate-float'  },
  { emoji: '🌿', top: '5%',  right: '20%',delay: '1.2s', anim: 'animate-float3' },
];

const features = [
  { icon: Brain,     color: '#22c55e', bg: 'rgba(34,197,94,0.08)',   tag: 'ML Powered',   title: 'Intelligent Macro Prediction',   desc: 'Advanced ML models analyze your biometrics, lifestyle, and goals to calculate your perfect macro distribution — protein, carbs, and fats calibrated just for you.' },
  { icon: Utensils,  color: '#2dd4bf', bg: 'rgba(45,212,191,0.08)',  tag: 'Real Recipes',  title: 'Spoonacular Recipe Engine',        desc: 'Discover thousands of real, delicious recipes matched to your exact caloric needs, allergies, and dietary preferences like Keto, Vegan, Mediterranean, and more.' },
  { icon: Activity,  color: '#fbbf24', bg: 'rgba(251,191,36,0.08)',  tag: 'Daily Tracking',title: 'Precision Nutrition Tracking',     desc: 'Log every meal with a beautiful dashboard. Watch your macros stack up in real time with animated progress rings and weekly trend charts.' },
  { icon: Target,    color: '#f87171', bg: 'rgba(248,113,113,0.08)', tag: 'Goal-Driven',   title: 'BMR & TDEE Calculation',           desc: 'We compute your Basal Metabolic Rate and Total Daily Energy Expenditure using the Mifflin-St Jeor formula, adjusting for your activity level and fitness goal.' },
  { icon: ShieldCheck,color:'#a78bfa', bg: 'rgba(167,139,250,0.08)', tag: 'Safe & Secure', title: 'Allergy-Aware Planning',           desc: 'All meal recommendations are filtered against your allergy profile. We ensure you never encounter foods that could harm you.' },
  { icon: TrendingUp, color:'#fb923c', bg: 'rgba(251,146,60,0.08)',  tag: 'Analytics',     title: 'Weekly Progress Insights',         desc: 'Visualize your nutritional journey with interactive bar charts and trend lines. Celebrate consistency and spot patterns with at-a-glance analytics.' },
];

const steps = [
  { num: '01', title: 'Create Your Profile',   desc: 'Enter your age, height, weight, activity level, and fitness goals. Our system processes your biometrics instantly.' },
  { num: '02', title: 'AI Generates Your Plan', desc: "Our ML model predicts your ideal macro split. Spoonacular's recipe engine assembles your personalized daily meal plan." },
  { num: '03', title: 'Eat & Track Daily',      desc: 'Follow your plan, log everything you eat, and watch your nutrition data populate in real-time on your dashboard.' },
  { num: '04', title: 'Adapt & Progress',       desc: 'Regenerate plans as your body changes. Your recommendations evolve with you — week by week, goal by goal.' },
];

/* ══════════════════════════════════════════
   PAGE
══════════════════════════════════════════ */
export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ background: 'var(--bg)', fontFamily: "'DM Sans', sans-serif", minHeight: '100vh' }}>

      {/* ══ NAV ══ */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          padding: scrolled ? '12px 0' : '20px 0',
          background: scrolled ? 'rgba(7,13,10,0.94)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(34,197,94,0.1)' : 'none',
        }}
      >
        {/* ↓ max-w-7xl + px-6 centres content and adds side padding */}
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div style={{ width:36, height:36, background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Utensils size={18} color="white" />
            </div>
            <span style={{ fontSize:20, fontWeight:800, color:'var(--text-primary)', fontFamily:"'Syne',sans-serif" }}>
              Nutri<span style={{ color:'var(--green-bright)' }}>AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {['Features','How It Works','About'].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g,'-')}`} className="nav-link">{item}</a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login"    className="btn-ghost" style={{ padding:'10px 22px', fontSize:14 }}>Sign In</Link>
            <Link href="/register" className="btn-primary" style={{ padding:'10px 22px', fontSize:14 }}>Get Started →</Link>
          </div>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section className="relative min-h-screen flex items-center overflow-hidden" id="hero">
        {/* Mesh background */}
        <div style={{ position:'absolute', inset:0, background:`
          radial-gradient(ellipse 80% 60% at 50% -10%, rgba(34,197,94,0.15) 0%, transparent 70%),
          radial-gradient(ellipse 40% 50% at 80% 60%, rgba(45,212,191,0.06) 0%, transparent 60%),
          radial-gradient(ellipse 30% 40% at 10% 80%, rgba(34,197,94,0.05) 0%, transparent 60%)
        ` }} />

        {/* Grid lines */}
        <div style={{ position:'absolute', inset:0, backgroundImage:`linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)`, backgroundSize:'80px 80px' }} />

        {/* Floating foods */}
        {foods.map((f, i) => (
          <FloatingFood key={i} emoji={f.emoji}
            style={{ top:(f as any).top, bottom:(f as any).bottom, left:(f as any).left, right:(f as any).right, animationDelay:f.delay }}
            animClass={f.anim}
          />
        ))}

        {/* Pulsing orb */}
        <div style={{ position:'absolute', top:'20%', right:'15%', width:400, height:400, pointerEvents:'none' }}>
          <div style={{ position:'absolute', inset:0, borderRadius:'50%', background:'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)', animation:'blob 8s ease-in-out infinite' }} />
          {[0,1,2].map(i => (
            <div key={i} style={{ position:'absolute', inset:`${i*40}px`, borderRadius:'50%', border:'1px solid rgba(34,197,94,0.06)', animation:`pulse-ring ${2+i}s ease-out infinite`, animationDelay:`${i*0.6}s` }} />
          ))}
        </div>

        {/* Hero content — pt-32 clears fixed nav, px-6 adds side padding */}
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
          <div style={{ maxWidth: 680 }}>
            {/* Tag */}
            <div className="section-tag animate-fade-in" style={{ animationFillMode:'both' }}>
              <Zap size={10} /> AI + Nutrition Science
            </div>

            {/* Headline */}
            <h1
              className="animate-slide-up"
              style={{
                fontFamily:"'Syne',sans-serif",
                fontSize:'clamp(40px,7vw,86px)',
                fontWeight:800,
                lineHeight:1.05,
                letterSpacing:'-0.03em',
                color:'var(--text-primary)',
                marginBottom:28,
                animationDelay:'0.1s',
                animationFillMode:'both',
                opacity:0,
              }}
            >
              Get Your<br />
              <span className="grad-text glow-text">AI-Powered</span><br />
              Personalized<br />Diet Plan
            </h1>

            <p className="animate-slide-up" style={{ fontSize:18, lineHeight:1.7, color:'var(--text-muted)', maxWidth:520, marginBottom:48, animationDelay:'0.25s', animationFillMode:'both', opacity:0 }}>
              Stop guessing your macros. Our machine learning model analyzes your unique biometrics
              and fitness goals to craft perfectly calibrated meal plans — in seconds.
            </p>

            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay:'0.4s', animationFillMode:'both', opacity:0 }}>
              <Link href="/register" className="btn-primary" style={{ fontSize:16, padding:'16px 40px' }}>Generate My Diet Plan</Link>
              <a href="#how-it-works" className="btn-ghost"  style={{ fontSize:16 }}>See How It Works</a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-6 mt-12 animate-fade-in" style={{ animationDelay:'0.6s', animationFillMode:'both', opacity:0 }}>
              <div style={{ display:'flex', marginLeft:0 }}>
                {['🧑‍💻','👩‍🍳','🏃‍♂️','💪'].map((e, i) => (
                  <div key={i} style={{ width:36, height:36, borderRadius:'50%', background:`hsl(${130+i*20},40%,20%)`, border:'2px solid var(--bg)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, marginLeft: i===0?0:-10 }}>{e}</div>
                ))}
              </div>
              <div>
                <div style={{ display:'flex', gap:2, marginBottom:4 }}>
                  {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="#fbbf24" color="#fbbf24" />)}
                </div>
                <p style={{ fontSize:13, color:'var(--text-muted)' }}>Loved by health-conscious users</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS ══ */}
      <section style={{ padding:'80px 0', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val:50,    suffix:'+', label:'Diet Profiles Supported' },
              { val:98,    suffix:'%', label:'ML Prediction Accuracy'  },
              { val:10000, suffix:'+', label:'Recipes in Database'      },
              { val:3,     suffix:'s', label:'Plan Generated In'        },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(36px,5vw,56px)', fontWeight:800, color:'var(--green-bright)', lineHeight:1 }}>
                  <AnimatedCounter target={stat.val} suffix={stat.suffix} />
                </div>
                <p style={{ color:'var(--text-muted)', fontSize:14, marginTop:8 }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section id="features" style={{ padding:'120px 0' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign:'center', marginBottom:80 }}>
            <div className="section-tag" style={{ justifyContent:'center' }}><Zap size={10} /> Core Features</div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(32px,4vw,52px)', fontWeight:800, letterSpacing:'-0.02em', color:'var(--text-primary)' }}>
              Everything you need to<br /><span className="grad-text">eat smarter</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="glass" style={{ borderRadius:20, padding:'32px', transition:'all .4s cubic-bezier(.16,1,.3,1)', cursor:'default' }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform='translateY(-8px)'; el.style.boxShadow=`0 24px 80px rgba(0,0,0,.4),0 0 0 1px ${f.color}30`; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform=''; el.style.boxShadow=''; }}
                >
                  <div style={{ width:52, height:52, borderRadius:14, background:f.bg, border:`1px solid ${f.color}30`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:20 }}>
                    <Icon size={24} color={f.color} />
                  </div>
                  <div style={{ display:'inline-block', fontSize:10, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:f.color, background:`${f.color}15`, borderRadius:99, padding:'3px 10px', marginBottom:12 }}>{f.tag}</div>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:700, color:'var(--text-primary)', marginBottom:10 }}>{f.title}</h3>
                  <p style={{ fontSize:14, lineHeight:1.7, color:'var(--text-muted)' }}>{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section id="how-it-works" style={{ padding:'120px 0', background:'linear-gradient(180deg,transparent,rgba(34,197,94,0.02),transparent)', borderTop:'1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div style={{ textAlign:'center', marginBottom:80 }}>
            <div className="section-tag" style={{ justifyContent:'center' }}><Zap size={10} /> How It Works</div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(32px,4vw,52px)', fontWeight:800, letterSpacing:'-0.02em', color:'var(--text-primary)' }}>
              From signup to results<br /><span className="grad-text">in four steps</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} style={{ position:'relative' }}>
                <div className="glass" style={{ borderRadius:20, padding:'28px', height:'100%' }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontSize:48, fontWeight:800, lineHeight:1, color:'transparent', WebkitTextStroke:'1px rgba(34,197,94,0.2)', marginBottom:16 }}>{step.num}</div>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:17, fontWeight:700, color:'var(--text-primary)', marginBottom:10 }}>{step.title}</h3>
                  <p style={{ fontSize:14, lineHeight:1.7, color:'var(--text-muted)' }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section id="about" style={{ padding:'120px 0' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div style={{ position:'relative', borderRadius:32, padding:'80px 40px', background:'linear-gradient(135deg,rgba(34,197,94,0.08),rgba(45,212,191,0.04))', border:'1px solid rgba(34,197,94,0.15)', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:-60, right:-60, width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle,rgba(34,197,94,0.08),transparent 70%)' }} />
            <div style={{ position:'absolute', bottom:-60, left:-60, width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle,rgba(45,212,191,0.05),transparent 70%)' }} />

            <div className="section-tag" style={{ justifyContent:'center', position:'relative' }}><Zap size={10} /> Start Today</div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:'clamp(28px,4vw,48px)', fontWeight:800, color:'var(--text-primary)', marginBottom:20, position:'relative' }}>
              Your optimal diet plan<br /><span className="grad-text">starts with one click</span>
            </h2>
            <p style={{ color:'var(--text-muted)', fontSize:16, marginBottom:40, position:'relative' }}>
              Join the community of health-conscious individuals who've taken control<br />of their nutrition with AI-powered precision.
            </p>
            <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap', position:'relative' }}>
              <Link href="/register" className="btn-primary" style={{ fontSize:16, padding:'16px 48px' }}>Generate My Diet Plan</Link>
              <Link href="/login"    className="btn-ghost"   style={{ fontSize:16 }}>Already have an account</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ borderTop:'1px solid var(--border)', padding:'60px 0 40px' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
                <div style={{ width:32, height:32, background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Utensils size={16} color="white" />
                </div>
                <span style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, color:'var(--text-primary)' }}>Nutri<span style={{ color:'var(--green-bright)' }}>AI</span></span>
              </div>
              <p style={{ fontSize:14, color:'var(--text-muted)', lineHeight:1.7, maxWidth:300 }}>AI-powered personalized diet planning. Eat smarter. Live healthier.</p>
            </div>
            {[
              { title:'Product', links:['Dashboard','Meal Plans','Tracking','Analytics'] },
              { title:'Company', links:['About','Features','How It Works','Privacy'] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:700, color:'var(--text-secondary)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:16 }}>{col.title}</h4>
                <ul style={{ display:'flex', flexDirection:'column', gap:10 }}>
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" style={{ fontSize:14, color:'var(--text-muted)', transition:'color .2s' }}
                        onMouseEnter={e => (e.currentTarget.style.color='var(--green-bright)')}
                        onMouseLeave={e => (e.currentTarget.style.color='var(--text-muted)')}
                      >{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ borderTop:'1px solid var(--border)', paddingTop:24, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
            <p style={{ fontSize:13, color:'var(--text-muted)' }}>© {new Date().getFullYear()} NutriAI System. All rights reserved.</p>
            <p style={{ fontSize:13, color:'var(--text-muted)' }}>Built with Next.js · Spoonacular API · ML-powered</p>
          </div>
        </div>
      </footer>
    </div>
  );
}