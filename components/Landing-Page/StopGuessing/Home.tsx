"use client";

interface StopGuessingProps { isDark?: boolean; }

export default function StopGuessing({ isDark = false }: StopGuessingProps) {
    return (
        <section className="relative z-10 w-full py-10 md:py-14">
            <div className={`3xl:max-w-8xl mx-auto px-4 md:px-8 lg:px-12 3xl:rounded-2xl py-10 md:py-20 ${isDark ? "bg-[#0F0F0F]" : "bg-white"}`}>
                <div className="max-w-4xl xl:max-w-5xl mx-auto text-center">

                    {/* Quote */}
                    <p className={`text-[22px] md:text-[38px] lg:text-[44px] font-semibold leading-tight tracking-tight`}>
                        <span className={isDark ? "text-[#555555]" : "text-[#717171]"}>&ldquo;Stop guessing.</span>
                        {" "}
                        <span className={isDark ? "text-white" : "text-[#161616]"}>
                            Start trading with clarity &mdash;<br className="hidden md:block" />
                            {" "}powered by Bazaar AI and live market<br className="hidden md:block" />
                            {" "}intelligence.&rdquo; Share Bazaar
                        </span>
                    </p>

                    {/* Author */}
                    <p className={`text-xl md:text-xl font-bold mt-8 ${isDark ? "text-white" : "text-[#161616]"}`}>Share Bazaar</p>
                    <p className={`text-base md:text-md pb-2 mt-1 ${isDark ? "text-[#555555]" : "text-[#717171]"}`}>Market Ki Samajh Foran</p>

                </div>
            </div>
        </section>
    );
}
