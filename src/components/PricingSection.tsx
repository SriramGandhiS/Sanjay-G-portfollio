import React from "react";
import { Button } from "./Button";
import { useInViewAnimation } from "../hooks/useInViewAnimation";

export const PricingSection: React.FC = () => {
  const { ref, isInView } = useInViewAnimation<HTMLDivElement>(0.1);

  return (
    <section ref={ref} className="w-full py-12 px-6 flex justify-center md:justify-end">
      <div className="w-full md:max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card 1: Dark */}
        <div
          className={`bg-[#051A24] rounded-[40px] pl-10 pr-10 md:pr-20 pt-8 pb-10 text-[#F6FCFF] flex flex-col justify-between shadow-[inset_0_2px_8px_0_rgba(255,255,255,0.08)] ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          <div>
            <h3 className="text-[22px] font-medium text-[#F6FCFF] mb-2">Monthly Partnership</h3>
            <p className="text-sm text-[#E0EBF0]/80 leading-relaxed mb-6">
              A dedicated creative design team. <br /> You work directly with Viktor.
            </p>
          </div>

          <div>
            <div className="mb-6">
              <div className="text-3xl font-semibold text-[#F6FCFF]">$5,000</div>
              <div className="text-xs text-[#E0EBF0]/60 uppercase tracking-wider mt-0.5">Monthly</div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button href="https://halaskastudio.com/./book" variant="primary">
                Start a chat
              </Button>
              <Button href="https://halaskastudio.com/./book" variant="secondary">
                How it works
              </Button>
            </div>
          </div>
        </div>

        {/* Card 2: Light */}
        <div
          className={`bg-white rounded-[40px] pl-10 pr-10 md:pr-20 pt-8 pb-10 text-[#0D212C] flex flex-col justify-between shadow-[0_4px_16px_rgba(0,0,0,0.08)] ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.2s" }}
        >
          <div>
            <h3 className="text-[22px] font-medium text-[#0D212C] mb-2">Custom Project</h3>
            <p className="text-sm text-[#273C46]/80 leading-relaxed mb-6">
              Fixed scope, fixed timeline. <br /> Same team, same standards.
            </p>
          </div>

          <div>
            <div className="mb-6">
              <div className="text-3xl font-semibold text-[#0D212C]">$5,000</div>
              <div className="text-xs text-[#273C46]/60 uppercase tracking-wider mt-0.5">Minimum</div>
            </div>

            <div>
              <Button href="https://halaskastudio.com/./book" variant="tertiary">
                Start a chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
