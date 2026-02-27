"use client";

import {
    ShareHolder, ShareHolderDark,
    Filter, FilterDark,
    ShareHolderMobileLight, FilterMobileLight,
    ShareHolderMobileDark, FilterMobileDark,
} from "@components/Landing-Page/Svgs/Svg";

interface ShareHolderSectionProps { isDark?: boolean; }

export default function ShareHolderSection({ isDark = false }: ShareHolderSectionProps) {
    return (
        <section className="relative z-10 px-4 md:px-8 lg:px-12 py-6">
            {/* Desktop */}
            <div className="hidden md:flex max-w-8xl mx-auto flex-row items-end">
                <div style={{ flex: "830 830 0", minWidth: 0 }}>
                    {isDark ? <ShareHolderDark /> : <ShareHolder />}
                </div>
                <div style={{ flex: "400 400 0", minWidth: 0, marginLeft: "20px" }}>
                    {isDark ? <FilterDark /> : <Filter />}
                </div>
            </div>

            {/* Mobile */}
            <div className="flex md:hidden flex-col w-full gap-4">
                <div className="w-full [&_svg]:w-full [&_svg]:h-auto">
                    {isDark ? <ShareHolderMobileDark /> : <ShareHolderMobileLight />}
                </div>
                <div className="w-full [&_svg]:w-full [&_svg]:h-auto">
                    {isDark ? <FilterMobileDark /> : <FilterMobileLight />}
                </div>
            </div>
        </section>
    );
}
