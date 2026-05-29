"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  interest: z.string().min(1, "Select area of interest"),
  budget: z.string().min(1, "Select your budget"),
  message: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

const inputClass = "w-full font-inter text-sm text-white placeholder-white/20 px-4 py-3 rounded-lg transition-all outline-none";
const inputStyle = { background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" };

export function ContactSection() {
  const { register, handleSubmit, reset,
    formState: { errors, isSubmitting, isSubmitSuccessful }
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    console.log("Lead:", data);
    await new Promise((r) => setTimeout(r, 1000));
  };

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden bg-dark-surface">
      {/* Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[400px] rounded-full blur-[120px] opacity-[0.05]"
          style={{ background: "#a855f7" }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-start">
          {/* Left */}
          <div className="lg:col-span-2">
            <p className="section-label mb-5">Talk to an Expert</p>
            <h2 className="section-heading mb-4">
              Secure Your <span className="text-gradient-neon">Future</span>
            </h2>
            <div className="neon-rule" />
            <p className="section-subtext mt-2 mb-10">
              Stop guessing. Let our data-driven experts guide you to the perfect investment across Bangalore.
            </p>

            <div className="space-y-5">
              {[
                { icon: "📞", label: "Call", v: "+91 99999 99999" },
                { icon: "✉️", label: "Email", v: "advisory@diggajrealty.com" },
                { icon: "📍", label: "Office", v: "Bangalore, Karnataka" },
                { icon: "🕐", label: "Hours", v: "Mon–Sat  9am – 7pm" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 bg-cyan/10 border border-cyan/20">
                    {c.icon}
                  </div>
                  <div>
                    <p className="font-inter text-[9px] text-white/30 uppercase tracking-widest">{c.label}</p>
                    <p className="font-inter text-white/70 text-sm">{c.v}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-2xl p-8 card-base"
          >
            {isSubmitSuccessful ? (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-playfair text-2xl font-bold text-white mb-2">Request Received!</h3>
                <p className="font-inter text-white/40 mb-8">A senior consultant will contact you within 2 hours.</p>
                <button onClick={() => reset()} className="btn-outline-neon">Submit Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <h3 className="font-playfair text-xl font-bold text-white mb-6">Request Callback</h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="font-inter text-[9px] text-white/40 uppercase tracking-widest block mb-1.5">Full Name *</label>
                    <input {...register("name")} placeholder="Your name" className={inputClass} style={inputStyle} />
                    {errors.name && <p className="text-red-400 text-[10px] mt-1">{errors.name.message}</p>}
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="font-inter text-[9px] text-white/40 uppercase tracking-widest block mb-1.5">Mobile *</label>
                    <div className="flex gap-2">
                      <span className="font-inter text-white/30 text-sm flex items-center px-3 rounded-lg"
                        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}>+91</span>
                      <input {...register("phone")} placeholder="9876543210" maxLength={10}
                        className={`${inputClass} flex-1`} style={inputStyle} />
                    </div>
                    {errors.phone && <p className="text-red-400 text-[10px] mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="font-inter text-[9px] text-white/40 uppercase tracking-widest block mb-1.5">Email (Optional)</label>
                  <input {...register("email")} type="email" placeholder="you@email.com" className={inputClass} style={inputStyle} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-inter text-[9px] text-white/40 uppercase tracking-widest block mb-1.5">Interest Area *</label>
                    <select {...register("interest")} className={inputClass} style={{ ...inputStyle, appearance: "none" }}>
                      <option value="" className="bg-dark text-white">Select area</option>
                      <option value="north" className="bg-dark text-white">North Bangalore</option>
                      <option value="east" className="bg-dark text-white">East Bangalore (Whitefield/Sarjapur)</option>
                      <option value="south" className="bg-dark text-white">South Bangalore</option>
                    </select>
                    {errors.interest && <p className="text-red-400 text-[10px] mt-1">{errors.interest.message}</p>}
                  </div>
                  <div>
                    <label className="font-inter text-[9px] text-white/40 uppercase tracking-widest block mb-1.5">Budget *</label>
                    <select {...register("budget")} className={inputClass} style={{ ...inputStyle, appearance: "none" }}>
                      <option value="" className="bg-dark text-white">Select budget</option>
                      <option value="under-1Cr" className="bg-dark text-white">Under ₹1Cr</option>
                      <option value="1Cr-2Cr" className="bg-dark text-white">₹1 – ₹2Cr</option>
                      <option value="2Cr-3Cr" className="bg-dark text-white">₹2 – ₹3Cr</option>
                      <option value="above-3Cr" className="bg-dark text-white">₹3Cr+</option>
                    </select>
                    {errors.budget && <p className="text-red-400 text-[10px] mt-1">{errors.budget.message}</p>}
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-neon w-full justify-center py-4 mt-2">
                  {isSubmitting
                    ? <span className="flex items-center gap-2"><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" opacity=".3"/><path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>Processing...</span>
                    : "Get Expert Advice"}
                </button>
                <p className="text-center font-inter text-white/20 text-[10px] pt-3">🔒 100% confidential. No spam, ever.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
