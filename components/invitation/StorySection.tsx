import React from "react";
import SectionReveal from "@/components/ui/SectionReveal";
import DecorativeDivider from "@/components/ui/DecorativeDivider";

export default function StorySection() {
  return (
    <section className="px-6 py-8 text-center">
      <SectionReveal>
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#8c6f3d] font-semibold block mb-2">
          Our Journey
        </span>
        <h2 className="font-serif text-3xl text-[#342621] font-normal tracking-wide">
          How It All Began
        </h2>

        <DecorativeDivider variant="diamond" className="my-5" />

        <div className="space-y-4 max-w-[320px] mx-auto text-left">
          <p className="font-serif italic text-sm leading-relaxed text-[#4e3a33]">
            What started with a chance meeting in the autumn rain turned into endless conversations beneath starry horizons. We found in each other a kindred spirit, an unwavering confidant, and our sweetest home.
          </p>
          <p className="font-serif italic text-sm leading-relaxed text-[#4e3a33]">
            Through seasons of laughter, quiet moments of understanding, and thousands of little adventures, love grew quietly and steadily.
          </p>
          <p className="font-serif italic text-sm leading-relaxed text-[#4e3a33]">
            Now, surrounded by the family and friends who have shaped who we are, we embark on the greatest chapter of our lives.
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="w-6 h-px bg-[#b59560]/40" />
          <span className="font-serif italic text-base text-[#b59560]">
            Forever & Always
          </span>
          <div className="w-6 h-px bg-[#b59560]/40" />
        </div>
      </SectionReveal>
    </section>
  );
}
