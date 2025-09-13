"use client"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/hero"
import { ServicesSection } from "@/components/agency/services-section"
import { SectionReveal } from "@/components/motion/section-reveal"
import { AnimatedHeroBg } from "@/components/hero/animated-bg"
import { Tilt } from "@/components/motion/tilt"
import TestimonialSection  from "@/app/TestimonialSection"
import { StatsSection } from "@/components/home/stats-section"
import { FeaturesSection } from "@/components/home/features-section"
import { CTASection } from "@/components/home/cta-section"
   import CardSwap, { Card } from '@/components/CardSwap'
    import ShapeBlur from '@/components/ShapeBlur';
import TextPressure from '@/components/TextPressure';
import SparkleNavbar from "@/components/SparkleNavbar"
import { HamburgerMenuOverlay } from "@/components/HamburgerMenuOverlay"
import { SlidingLogoMarquee } from "@/components/sliding-logo-marquee"
import SplashCursor from "@/components/SplashCursor"
import Carousel from '@/components/Carousel'
import { TestimonialsSection } from "@/components/home/testimonials-section"


export default function Page() {
  return (  
    <>
    {/* <SparkleNavbar items={['Home', 'About', 'Services', 'Contact']} /> */}
      {/* <SiteHeader /> */}
      <HamburgerMenuOverlay items={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Services', href: '/services' }, { label: 'Contact', href: '/contact' }]} />
      <main>
        {/* Hero Section */}
        <SectionReveal>
          {/* <SplashCursor /> */}
  <section className="relative  h-screen flex items-center justify-center overflow-hidden">
    {/* ShapeBlur background */}
    <ShapeBlur
      variation={0}
      pixelRatioProp={typeof window !== "undefined" ? window.devicePixelRatio : 1}
      shapeSize={0.5}
      roundness={0.5}
      borderSize={0.05}
      circleSize={0.5}
      circleEdge={1}
      className="absolute inset-0 w-full h-full"
    />
    

    {/* Full-section overlay */}
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0" />

    {/* Content */}
    <div className="relative z-10 text-center px-6 max-w-3xl">
     <div style={{position: 'relative', height: '300px'}}>
  <TextPressure
    text="IZBAND"
    flex={true}
    alpha={false}
    stroke={false}
    width={true}
    weight={true}
    italic={true}
    textColor="#ffffff"
    strokeColor="#ff0000"
    minFontSize={36}
  />
</div>
<p className="mt-4 text-lg md:text-xl text-zinc-200">
  From apps to web, we blend creativity with engineering to craft solutions that matter.
</p>

    </div>
    
  </section>
</SectionReveal>



<SectionReveal>
  <section className="mx-auto max-w-6xl px-4 py-16">
  <div className="text-center mb-12">
    <h2 className="text-3xl font-semibold md:text-4xl lg:text-5xl">
      Our Tech Stack
    </h2>
    <p className="mt-4 text-zinc-400 max-w-3xl mx-auto text-lg">
      We leverage industry-leading tools across web, mobile, UI/UX, graphics, and video to power your projects.
    </p>
  </div>

  <SlidingLogoMarquee
    items={[
      // --- Web Development ---
      {
        id: "1",
        content: (
          <div className="flex items-center justify-center h-full">
            <img
              src="https://images.seeklogo.com/logo-png/27/1/react-logo-png_seeklogo-273845.png"
              alt="React"
              className="max-h-12 w-auto object-contain"
            />
          </div>
        ),
      },
      {
        id: "2",
        content: (
          <div className="flex items-center justify-center h-full">
            {/* ✅ Inline Next.js SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 180 180"
              className="max-h-12 w-auto object-contain"
            >
              <mask
                id="next-mask"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="180"
                height="180"
                style={{ maskType: "alpha" } as React.CSSProperties}
              >
                <circle cx="90" cy="90" r="90" fill="black" />
              </mask>
              <g mask="url(#next-mask)">
                <circle cx="90" cy="90" r="90" fill="black" />
                <path
                  d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
                  fill="url(#next-paint0)"
                />
                <rect
                  x="115"
                  y="54"
                  width="12"
                  height="72"
                  fill="url(#next-paint1)"
                />
              </g>
              <defs>
                <linearGradient
                  id="next-paint0"
                  x1="109"
                  y1="116.5"
                  x2="144.5"
                  y2="160.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="white" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id="next-paint1"
                  x1="121"
                  y1="54"
                  x2="120.799"
                  y2="106.875"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="white" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        ),
      },
      {
        id: "3",
        content: (
          <div className="flex items-center justify-center h-full">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg"
              alt="Node"
              className="max-h-12 w-auto object-contain"
            />
          </div>
        ),
      },

      // --- Mobile Development ---
      {
        id: "4",
        content: (
          <div className="flex items-center justify-center h-full">
            <img
              src="/flutterlogo.jpg"
              alt="Flutter"
              className="max-h-12 w-auto object-contain"
            />
          </div>
        ),
      },
      {
        id: "5",
        content: (
          <div className="flex items-center justify-center h-full">
            <img
              src="/swiftlogo.jpg"
              alt="Swift"
              className="max-h-12 w-auto object-contain"
            />
          </div>
        ),
      },

      // --- UI/UX & Design ---
      {
        id: "6",
        content: (
          <div className="flex items-center justify-center h-full">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg"
              alt="Figma"
              className="max-h-12 w-auto object-contain"
            />
          </div>
        ),
      },
      {
        id: "7",
        content: (
          <div className="flex items-center justify-center h-full">
            <img
              src="/adobestock.jpg"
              alt="Adobe XD"
              className="max-h-12 w-auto object-contain"
            />
          </div>
        ),
      },

      // --- Graphics & Video Editing ---
      {
        id: "8",
        content: (
          <div className="flex items-center justify-center h-full">
            <img
              src="/phroshoplogo.jpg"
              alt="Photoshop"
              className="max-h-12 w-auto object-contain"
            />
          </div>
        ),
      },
      {
        id: "9",
        content: (
          <div className="flex items-center justify-center h-full">
            <img
              src="/premereprologo.jpg"
              alt="Premiere Pro"
              className="max-h-12 w-auto object-contain"
            />
          </div>
        ),
      },
    ]}
    speed={40}
    pauseOnHover={true}
    enableBlur={true}
    blurIntensity={1.2}
    gap="3rem"
    direction="horizontal"
    autoPlay={true}
    showControls={false}
    className="my-10"
  />
</section>
</SectionReveal>



        


        {/* Services Section */}
        <SectionReveal delay={0.08}>
          <ServicesSection />
        </SectionReveal>


{/* <TestimonialsSection /> */}

        {/* Features Section */}
        <SectionReveal delay={0.1}>
          <FeaturesSection />
        </SectionReveal>

        {/* Process Section */}
        <SectionReveal delay={0.12}>
          <section className="mx-auto max-w-6xl px-4 py-16">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-wider text-primary/80">Our Process</p>
              <h2 className="text-balance text-3xl font-semibold md:text-4xl lg:text-5xl mt-2">
                From idea to launch
              </h2>
              <p className="mt-4 text-zinc-400 max-w-3xl mx-auto text-lg">
                We collaborate closely to move fast without breaking craft—balancing design, engineering, and iteration.
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3">
              <Tilt>
                <div className="group rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 will-change-transform hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/20 text-primary text-2xl font-bold">
                    1
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Discover</h3>
                  <p className="text-zinc-400 mb-4 leading-relaxed">
                    Clarify goals, users, and constraints. Define success metrics and the smallest useful version.
                  </p>
                  <ul className="space-y-2 text-sm text-zinc-400/90">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      Requirements & scope
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      Information architecture
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      Roadmap & milestones
                    </li>
                  </ul>
                </div>
              </Tilt>
              
              <Tilt>
                <div className="group rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 will-change-transform hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/20 text-primary text-2xl font-bold">
                    2
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Design</h3>
                  <p className="text-zinc-400 mb-4 leading-relaxed">
                    Rapid iteration from wireframes to hi‑fi, ensuring accessibility, clarity, and delight.
                  </p>
                  <ul className="space-y-2 text-sm text-zinc-400/90">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      Wireframes & prototypes
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      Design system & tokens
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      Usability validation
                    </li>
                  </ul>
                </div>
              </Tilt>
              
              <Tilt>
                <div className="group rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 will-change-transform hover:-translate-y-2 hover:shadow-[0_20px_60px_-12px_rgba(20,184,166,0.4)]">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/20 text-primary text-2xl font-bold">
                    3
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Build & Launch</h3>
                  <p className="text-zinc-400 mb-4 leading-relaxed">
                    Ship production-ready code with performance, monitoring, and a plan for iteration.
                  </p>
                  <ul className="space-y-2 text-sm text-zinc-400/90">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      Next.js App Router
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      CI/CD on Vercel
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      Analytics & A/B testing
                    </li>
                  </ul>
                </div>
              </Tilt>
            </div>
          </section>
        </SectionReveal>

        {/* Testimonials Section */}
        <SectionReveal delay={0.15}>
          <TestimonialsSection />
        </SectionReveal>

        {/* Why Choose Us Section */}
        <SectionReveal delay={0.18}>
          <section className="mx-auto max-w-6xl px-4 py-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold md:text-4xl lg:text-5xl mb-4">
                Why choose us?
              </h2>
              <p className="text-zinc-400 max-w-3xl mx-auto text-lg">
                We blend strategy, design, and engineering to ship experiences that are fast, accessible, and
                delightful—without unnecessary complexity.
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "Clear communication", desc: "Transparent process and regular updates" },
                { title: "Performance budgets", desc: "Fast loading and optimal user experience" },
                { title: "Motion with purpose", desc: "Meaningful animations that enhance UX" },
                { title: "Accessibility first", desc: "WCAG compliant and inclusive design" }
              ].map((item, index) => (
                <Tilt key={item.title}>
                  <div className="group rounded-xl border border-zinc-800/70 bg-zinc-950 p-6 transition-all duration-300 will-change-transform hover:-translate-y-1 hover:shadow-[0_10px_40px_-12px_rgba(20,184,166,0.28)]">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                    </div>
                    <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-zinc-400">{item.desc}</p>
                  </div>
                </Tilt>
              ))}
            </div>
          </section>
        </SectionReveal>

        {/* CTA Section */}
        <SectionReveal delay={0.2}>
          <CTASection />
        </SectionReveal>
      </main>
      <SiteFooter />
    </>
  )
}
