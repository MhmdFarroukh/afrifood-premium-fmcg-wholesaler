import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Section from '../components/Section';
import TextReveal from '../components/TextReveal';
import Button from '../components/Button';
import ImagePlaceholder from '../components/ImagePlaceholder';
import GlobeAnimation from '../components/GlobeAnimation';
import { PRODUCTS_DATA, CITIES, RoutePath } from '../constants';

const Home: React.FC = () => {
  // Hero Scroll Parallax
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(heroScroll, [0, 1], ['0%', '50%']);
  const heroOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);

  // Horizontal Scroll Setup
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);

  // ✅ Remove cards by position (2nd, 3rd, 5th)
  const visibleProducts = useMemo(() => {
    const firstEight = PRODUCTS_DATA.slice(0, 8);
    return firstEight.filter((_, index) => ![1, 2, 4].includes(index));
  }, []);

  useEffect(() => {
    const updateScrollRange = () => {
      if (!cardsContainerRef.current) return;

      const containerWidth = cardsContainerRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      const paddingLeft = window.innerWidth >= 768 ? 80 : 24; // md:pl-20 vs pl-6

      const range = containerWidth - viewportWidth + paddingLeft;
      setScrollRange(Math.max(0, range));
    };

    updateScrollRange();
    window.addEventListener('resize', updateScrollRange);
    return () => window.removeEventListener('resize', updateScrollRange);
  }, [visibleProducts.length]);

  const { scrollYProgress: horizontalProgress } = useScroll({
    target: horizontalSectionRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(horizontalProgress, [0, 1], ['0px', `-${scrollRange}px`]);

  // Logistics Line Draw
  const logisticsRef = useRef(null);
  const { scrollYProgress: logisticsProgress } = useScroll({
    target: logisticsRef,
    offset: ['start center', 'end center'],
  });
  const lineHeight = useTransform(logisticsProgress, [0, 0.8], ['0%', '100%']);

  return (
    <>
      {/* 2) HERO SECTION */}
      <Section className="pt-32 md:pt-48 pb-20 relative min-h-screen flex items-center overflow-hidden" id="hero">
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute right-0 top-0 w-full md:w-2/3 h-full z-0 opacity-40 pointer-events-none"
        >
          <GlobeAnimation />
        </motion.div>

        <motion.div
          ref={heroRef}
          style={{ y: heroY }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full"
        >
          <div className="lg:col-span-9 space-y-10">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="w-12 h-[1px] bg-afri-green"></div>
                <span className="text-afri-green font-bold tracking-widest text-xs uppercase">
                  Premium FMCG Commerce
                </span>
              </motion.div>

              <TextReveal
                as="h1"
                className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter text-afri-black"
              >
                Global Trade. <br />
                <span className="text-afri-black/90">Local Trust.</span>
              </TextReveal>

              <div className="pt-4 max-w-3xl">
                <TextReveal delay={0.4} className="text-xl md:text-3xl text-stone-600 font-light leading-snug">
                  Established in DR Congo in 2017, AFRIFOOD remains the market leader in bridging global manufacturers with
                  local needs.
                </TextReveal>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="pt-8 flex flex-wrap gap-6 items-center"
            >
              <Link to={RoutePath.CONTACT}>
                <Button className="!py-5 !px-10 text-base">Start Partnering</Button>
              </Link>
              <Link
                to={RoutePath.PRODUCTS}
                className="group flex items-center gap-3 text-sm font-bold tracking-widest uppercase hover-trigger px-4 py-2"
              >
                <span>Explore Products</span>
                <span className="w-8 h-[1px] bg-afri-black group-hover:w-16 transition-all duration-300" />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-6 md:left-20 flex items-center gap-6"
        >
          <div className="w-[1px] h-32 bg-stone-300 relative overflow-hidden">
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className="absolute top-0 left-0 w-full h-1/2 bg-afri-green"
            />
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 -rotate-90 origin-left translate-x-4 font-medium">
            Scroll to explore
          </span>
        </motion.div>
      </Section>

      {/* 3) QUALITY COMMITMENT BANNER */}
      <div className="bg-stone-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-afri-green/10"></div>
        <Section className="!py-0 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Quality is our <span className="text-afri-green-light">Commitment</span>
              </h2>
              <p className="text-stone-400 max-w-md">
                We are always expanding our business with new products and categories of goods.
              </p>
            </div>
            <div className="lg:text-right">
              <Link to={RoutePath.ABOUT}>
                <Button variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-afri-black">
                  Read More
                </Button>
              </Link>
            </div>
          </div>
        </Section>
      </div>

      {/* 4) PINNED CATEGORIES STORY */}
      <div ref={horizontalSectionRef} className="relative h-[360vh] bg-afri-gray/30">
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
          <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 lg:px-20 mb-12 flex justify-between items-end">
            <div>
              <TextReveal as="h2" className="text-4xl md:text-6xl font-bold mb-4">
                Market Superior Products
              </TextReveal>
              <p className="text-stone-500 max-w-md">
                To fulfill the consumer&apos;s satisfaction with basic food products and hygiene care.
              </p>
            </div>
            <div className="hidden md:block">
              <span className="text-xs uppercase tracking-widest text-afri-green border-b border-afri-green pb-1">
                Drag to explore
              </span>
            </div>
          </div>

          <div className="w-full overflow-hidden pl-6 md:pl-20">
            <motion.div ref={cardsContainerRef} style={{ x }} className="flex gap-8 w-max pr-20">
              {/* ✅ FIXED: removed 2nd, 3rd, 5th + numbering stays correct */}
              {visibleProducts.map((product, idx) => (
                <div key={product.id} className="w-[85vw] md:w-[450px] flex-shrink-0 group view-trigger cursor-none">
                  <div className="aspect-[4/5] overflow-hidden relative mb-6 bg-white shadow-sm">
                    <ImagePlaceholder
                      label={product.imageLabel}
                      height="h-full"
                      className="transition-transform duration-1000 group-hover:scale-105"
                    />
                  </div>

                  <div className="border-t border-afri-black pt-6 flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-afri-green mb-2 block">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-3xl font-medium">{product.category}</h3>
                    </div>
                    <div className="text-right text-xs text-stone-500 space-y-1 pt-1">
                      {product.items.map((i) => (
                        <div key={i} className="uppercase tracking-wide">
                          {i}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              <div className="w-[85vw] md:w-[450px] flex-shrink-0 flex items-center justify-center bg-afri-green text-white relative overflow-hidden group">
                <div className="absolute inset-0 bg-afri-green-light scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                <div className="text-center relative z-10 p-12">
                  <h3 className="text-4xl font-bold mb-8">Full Catalog</h3>
                  <Link to={RoutePath.PRODUCTS}>
                    <Button variant="outline" className="!text-white !border-white hover:!bg-white hover:!text-afri-green">
                      View All Products
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 5) KEY BENEFITS & MAP */}
      <Section className="py-24 md:py-32 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <div className="bg-stone-50 p-8 rounded-2xl h-full flex flex-col">
              <h3 className="text-2xl font-bold mb-2">Stores Locations</h3>
              <p className="text-stone-500 text-sm mb-8">A 55+ stores located across the country and 7+ warehouses.</p>
              <div className="flex-grow rounded-xl overflow-hidden relative min-h-[300px]">
                <ImagePlaceholder label="USE AFRIFOOD IMAGE: DRC Map with Dots" height="h-full" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="mb-12">
              <TextReveal as="h2" className="text-4xl md:text-5xl font-bold mb-6">
                High Quality at an <span className="text-[#A04030]">Affordable Price</span>
              </TextReveal>
              <p className="text-stone-600 leading-relaxed max-w-2xl">
                We are particularly careful about the quality of all our products which come from around the world. The
                products are chosen for their superior quality and the suppliers for their accuracy and seriousness.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div whileHover={{ y: -10 }} className="p-8 border border-stone-100 shadow-lg rounded-2xl">
                <ImagePlaceholder label="USE AFRIFOOD IMAGE: Happy Family" height="h-40" className="mb-6 rounded-lg" />
                <h3 className="text-xl font-bold mb-3">Satisfaction & Loyalty</h3>
                <p className="text-stone-500 text-sm">Providing people with the essentials for a quality life.</p>
              </motion.div>

              <motion.div whileHover={{ y: -10 }} className="p-8 border border-stone-100 shadow-lg rounded-2xl">
                <ImagePlaceholder label="USE AFRIFOOD IMAGE: Trucks/Logistics" height="h-40" className="mb-6 rounded-lg" />
                <h3 className="text-xl font-bold mb-3">Warehousing & Distribution</h3>
                <p className="text-stone-500 text-sm">We have One of the most efficient distribution networks in DRC.</p>
              </motion.div>

              <motion.div whileHover={{ y: -10 }} className="p-8 border border-stone-100 shadow-lg rounded-2xl md:col-span-2">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-full md:w-1/2">
                    <ImagePlaceholder label="USE AFRIFOOD IMAGE: Global Shipping" height="h-40" className="rounded-lg" />
                  </div>
                  <div className="w-full md:w-1/2">
                    <h3 className="text-xl font-bold mb-3">Supply chain management</h3>
                    <p className="text-stone-500 text-sm">A wide range of products from around the world.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </Section>

      {/* 6) SPLIT CTA SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
        <div className="bg-[#A04030] text-white p-12 md:p-24 flex flex-col justify-center items-start relative overflow-hidden group">
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Become a Supplier</h2>
            <p className="text-white/80 text-lg mb-8 font-light">Expand your market reach in Africa</p>
            <Link
              to={RoutePath.CONTACT}
              className="inline-flex items-center gap-3 text-sm font-bold tracking-widest uppercase border-b border-white/30 pb-2 hover:border-white transition-colors"
            >
              Connect <span className="group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </div>
        </div>

        <div className="bg-[#1A2A3A] text-white p-12 md:p-24 flex flex-col justify-center items-start relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Become a Distributor</h2>
            <p className="text-white/80 text-lg mb-8 font-light">Source quality goods reliably</p>
            <Link
              to={RoutePath.CONTACT}
              className="inline-flex items-center gap-3 text-sm font-bold tracking-widest uppercase border-b border-white/30 pb-2 hover:border-white transition-colors"
            >
              Apply Now <span className="group-hover:translate-x-2 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 7) LOGISTICS SCROLLTALE */}
      <Section className="py-32" id="logistics">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16" ref={logisticsRef}>
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32">
              <TextReveal as="h2" className="text-4xl md:text-6xl font-bold mb-6">
                Integrated Logistics Chain
              </TextReveal>
              <p className="text-stone-500 text-lg mb-12">From Manufacturers to customers.</p>

              <div className="space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-afri-black">Key Distribution Hubs</h4>
                <div className="flex flex-wrap gap-2">
                  {CITIES.map((city, i) => (
                    <motion.span
                      key={city}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="px-4 py-2 bg-white border border-stone-200 rounded-full text-sm text-stone-600"
                    >
                      {city}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <Link to={RoutePath.LOGISTICS}>
                  <Button variant="outline">Learn More</Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative pl-8 lg:pl-16 border-l border-stone-200/30">
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-stone-200">
              <motion.div style={{ height: lineHeight }} className="w-full bg-afri-green origin-top" />
            </div>

            <div className="space-y-32">
              {[
                { title: 'Sourcing', desc: 'Selecting premium manufacturers globally.' },
                { title: 'Quality Check', desc: 'Rigorous standards verification before shipment.' },
                { title: 'Warehousing', desc: 'Secure, climate-controlled storage in key cities.' },
                { title: 'Distribution', desc: 'Efficient nationwide delivery network.' },
              ].map((step, idx) => (
                <div key={idx} className="relative group">
                  <span className="absolute -left-[3.2rem] lg:-left-[5.2rem] top-2 w-3 h-3 rounded-full bg-afri-bg border-2 border-afri-green z-10 transition-transform duration-500 group-hover:scale-150" />
                  <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
                  <p className="text-stone-500 text-lg mb-8">{step.desc}</p>
                  <div className="overflow-hidden rounded-xl">
                    <ImagePlaceholder
                      label={`USE AFRIFOOD IMAGE: Logistics Step ${idx + 1}`}
                      height="h-[300px]"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 8) CONTACT CTA FORM */}
      <Section>
        <div className="bg-afri-black rounded-[2rem] p-8 md:p-20 text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-afri-green rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/3 group-hover:opacity-30 transition-opacity duration-700" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Have a specific inquiry?</h2>
              <p className="text-stone-400 mb-12 text-lg">Send us a direct message.</p>
              <ul className="space-y-6 text-stone-300">
                {['Request a quote for bulk orders', 'Become a supplier partner', 'Logistics inquiries'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-afri-green shadow-[0_0_10px_rgba(27,60,41,0.8)]" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center">
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full p-5 bg-white/5 rounded-xl border border-white/10 focus:outline-none focus:border-afri-green transition-colors text-white placeholder:text-white/30 hover:bg-white/10"
                  />
                  <input
                    type="text"
                    placeholder="Company"
                    className="w-full p-5 bg-white/5 rounded-xl border border-white/10 focus:outline-none focus:border-afri-green transition-colors text-white placeholder:text-white/30 hover:bg-white/10"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-5 bg-white/5 rounded-xl border border-white/10 focus:outline-none focus:border-afri-green transition-colors text-white placeholder:text-white/30 hover:bg-white/10"
                />
                <textarea
                  placeholder="Message"
                  rows={3}
                  className="w-full p-5 bg-white/5 rounded-xl border border-white/10 focus:outline-none focus:border-afri-green transition-colors text-white placeholder:text-white/30 resize-none hover:bg-white/10"
                />
                <Button fullWidth className="!bg-white !text-afri-black hover:!bg-stone-200">
                  Send Request
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Home;
