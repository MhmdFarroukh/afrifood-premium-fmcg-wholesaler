import React, { useState } from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import TextReveal from '../components/TextReveal';
import { CONTACT_INFO, PRODUCTS_DATA } from '../constants';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 min-h-screen flex flex-col justify-center">
       <Section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
             {/* Left Info */}
             <div className="lg:col-span-5 space-y-12">
                <div>
                  <TextReveal as="h1" className="text-5xl font-bold mb-6">Contact Us</TextReveal>
                  <div className="w-16 h-1 bg-afri-green mb-8" />
                  <p className="text-xl text-stone-500">
                    Doing business with Us. <br/>
                    Wholesaler Provider / Market Leader.
                  </p>
                </div>

                <div className="space-y-8">
                   <div>
                     <h3 className="text-xs font-bold uppercase tracking-widest text-afri-green mb-2">Address</h3>
                     <p className="text-lg font-medium max-w-xs">{CONTACT_INFO.address}</p>
                   </div>
                   
                   <div>
                     <h3 className="text-xs font-bold uppercase tracking-widest text-afri-green mb-2">Email</h3>
                     <a href={`mailto:${CONTACT_INFO.email}`} className="text-lg font-medium hover:text-afri-green transition-colors">{CONTACT_INFO.email}</a>
                   </div>

                   <div>
                     <h3 className="text-xs font-bold uppercase tracking-widest text-afri-green mb-2">Phone</h3>
                     <p className="text-lg font-medium">{CONTACT_INFO.phone}</p>
                   </div>
                </div>
             </div>

             {/* Right Form */}
             <div className="lg:col-span-7">
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full bg-afri-green text-white rounded-3xl p-12 flex flex-col justify-center items-center text-center"
                  >
                     <h2 className="text-3xl font-bold mb-4">Thank you!</h2>
                     <p className="text-white/80">Your request has been received. We will contact you shortly.</p>
                     <button onClick={() => setSubmitted(false)} className="mt-8 text-sm underline opacity-60 hover:opacity-100">Send another</button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-3xl border border-stone-200 shadow-lg">
                     <h3 className="text-2xl font-bold mb-8">Send us a message</h3>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                           <label className="text-xs uppercase font-bold text-stone-500">Name</label>
                           <input required type="text" className="w-full p-4 bg-stone-50 rounded-lg border border-stone-200 focus:outline-none focus:border-afri-green transition-colors" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-xs uppercase font-bold text-stone-500">Company</label>
                           <input type="text" className="w-full p-4 bg-stone-50 rounded-lg border border-stone-200 focus:outline-none focus:border-afri-green transition-colors" />
                        </div>
                     </div>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                           <label className="text-xs uppercase font-bold text-stone-500">Email</label>
                           <input required type="email" className="w-full p-4 bg-stone-50 rounded-lg border border-stone-200 focus:outline-none focus:border-afri-green transition-colors" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-xs uppercase font-bold text-stone-500">Phone</label>
                           <input type="tel" className="w-full p-4 bg-stone-50 rounded-lg border border-stone-200 focus:outline-none focus:border-afri-green transition-colors" />
                        </div>
                     </div>

                     <div className="mb-6 space-y-2">
                        <label className="text-xs uppercase font-bold text-stone-500">Product Interest</label>
                        <select className="w-full p-4 bg-stone-50 rounded-lg border border-stone-200 focus:outline-none focus:border-afri-green transition-colors appearance-none">
                           <option value="">Select a category...</option>
                           {PRODUCTS_DATA.map(p => (
                             <option key={p.id} value={p.id}>{p.category}</option>
                           ))}
                           <option value="logistics">Logistics Service</option>
                           <option value="other">Other</option>
                        </select>
                     </div>

                     <div className="mb-8 space-y-2">
                        <label className="text-xs uppercase font-bold text-stone-500">Message</label>
                        <textarea required rows={4} className="w-full p-4 bg-stone-50 rounded-lg border border-stone-200 focus:outline-none focus:border-afri-green transition-colors resize-none"></textarea>
                     </div>

                     <Button fullWidth>Submit Request</Button>
                  </form>
                )}
             </div>
          </div>
       </Section>
    </div>
  );
};

export default Contact;