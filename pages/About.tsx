
import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import ImagePlaceholder from '../components/ImagePlaceholder';
import TextReveal from '../components/TextReveal';
import Button from '../components/Button';
import { RoutePath } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-32">
       {/* Hero */}
       <Section>
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
           <div>
             <h2 className="text-afri-green font-bold tracking-widest text-xs uppercase mb-4">Wholesaler Provider Distributor</h2>
             <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
               AFRIFOOD Understand People Inspire Growth.
             </h1>
             <div className="w-20 h-1 bg-afri-green mb-8"></div>
           </div>
           <div>
             <p className="text-xl text-stone-600 leading-relaxed font-light">
               We are particularly careful about the quality of the products we choose from around the world. We ensure our suppliers' seriousness and accuracy, working closely with leading brands and their global networks to bring the best to DR Congo.
             </p>
           </div>
         </div>
         <ImagePlaceholder label="USE AFRIFOOD IMAGE: About / Team or Office" height="h-[60vh]" className="rounded-2xl" />
       </Section>

       {/* Key Strengths & Stats */}
       <Section className="bg-white">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
            <div>
               <h3 className="text-sm font-bold uppercase tracking-widest text-afri-black mb-6">Our Key Strengths</h3>
               <p className="text-stone-600 mb-6 leading-relaxed">
                  Established in DRC in 2017, AFRIFOOD remains the market leader in global Fast Moving Consumer Goods (FMCG) - commerce such as basic food products, beverages, Candles, Biscuits and sweets, Oil and Margarine, as well as hygiene and personal care products.
               </p>
               <p className="text-stone-600 mb-6 leading-relaxed">
                  We are developing a brand policy. Therefore, we are particularly careful about the quality of all our products which come from around the world. The products are chosen for their superior quality and the suppliers for their accuracy and seriousness.
               </p>
               <p className="text-stone-600 leading-relaxed font-medium">
                  AFRIFOOD is by far the main supplier and therefore the market leader in all Kinshasa markets and across DRC cities.
               </p>
            </div>
            
            <div className="bg-stone-50 p-10 rounded-2xl">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center h-full items-center">
                  <div className="border-b md:border-b-0 md:border-r border-stone-200 pb-8 md:pb-0 md:pr-8">
                     <div className="w-32 h-32 rounded-full border-4 border-[#A04030] flex items-center justify-center mx-auto mb-4 bg-white">
                        <span className="text-3xl font-bold text-afri-black">72%</span>
                     </div>
                     <p className="text-xs uppercase font-bold text-stone-500">Market Share</p>
                     <p className="text-[10px] text-stone-400 mt-2">Recognition & Reputation</p>
                  </div>
                  <div className="border-b md:border-b-0 md:border-r border-stone-200 pb-8 md:pb-0 md:pr-8">
                     <div className="w-32 h-32 rounded-full border-4 border-afri-green flex items-center justify-center mx-auto mb-4 bg-white">
                        <span className="text-3xl font-bold text-afri-black">87%</span>
                     </div>
                     <p className="text-xs uppercase font-bold text-stone-500">Products Visibility</p>
                     <p className="text-[10px] text-stone-400 mt-2">Availability on the Markets</p>
                  </div>
                   <div>
                     <div className="w-32 h-32 rounded-full border-4 border-[#A04030] flex items-center justify-center mx-auto mb-4 bg-white">
                        <span className="text-3xl font-bold text-afri-black">97%</span>
                     </div>
                     <p className="text-xs uppercase font-bold text-stone-500">Field Marketers</p>
                     <p className="text-[10px] text-stone-400 mt-2">Sales & Marketing Teams</p>
                  </div>
               </div>
            </div>
         </div>
       </Section>
       
       {/* Reliability Section */}
       <Section className="bg-stone-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div>
                <h3 className="text-3xl font-bold mb-6">A Reliable FMCG Distribution & Trading Company.</h3>
                <p className="text-stone-600 mb-6">
                   We have established a particularly strong market presence, simply because - proximity to customers - is of importance to us and know-how as well as maintain a good reputation among our customers.
                </p>
                <p className="text-stone-600 text-sm italic mb-8">
                   Please do not hesitate to contact us.
                </p>
                <div className="flex gap-4">
                   <div className="w-1/2 aspect-video bg-white p-2 shadow-sm">
                      <ImagePlaceholder label="Team Meeting" height="h-full" />
                   </div>
                   <div className="w-1/2 bg-[#FF6B6B] text-white p-6 flex flex-col justify-center items-center text-center cursor-pointer hover:bg-[#ff5252] transition-colors">
                      <Link to={RoutePath.CONTACT}>
                         <span className="block text-2xl mb-2">📞</span>
                         <span className="font-bold text-xs uppercase tracking-widest">Contact Us</span>
                         <span className="text-xs mt-1">Do business with us</span>
                      </Link>
                   </div>
                </div>
             </div>
             
             <div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                   <h4 className="font-bold text-afri-green text-sm uppercase mb-4 tracking-widest">AFRIFOOD Stores Locations</h4>
                   <ImagePlaceholder label="USE AFRIFOOD IMAGE: Map with Red Dots" height="h-[400px]" />
                </div>
             </div>
          </div>
       </Section>
       
       {/* Bottom CTA */}
       <Section className="text-center py-32">
          <h2 className="text-4xl font-bold mb-6">Partner with the Market Leader</h2>
          <Link to={RoutePath.CONTACT}>
            <Button>Do business with us</Button>
          </Link>
       </Section>
    </div>
  );
};

export default About;
