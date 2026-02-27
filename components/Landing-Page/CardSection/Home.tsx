"use client";

import {
    RealMoney, RealMoneyDark,
    TechnicalAnalysis, TechnicalAnalysisDark,
    LiveChatBot, LiveChatBotDark,
} from "@components/Landing-Page/Svgs/Svg";

interface CardSectionProps { isDark?: boolean; }

const cards = [
    { Light: RealMoney, Dark: RealMoneyDark },
    { Light: TechnicalAnalysis, Dark: TechnicalAnalysisDark },
    { Light: LiveChatBot, Dark: LiveChatBotDark },
];

export default function CardSection({ isDark = false }: CardSectionProps) {
    return (
        <section className="relative z-10 px-4 md:px-8 lg:px-12 py-6">
            <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
                {cards.map(({ Light, Dark }, i) => (
                    <div key={i} className="w-full [&_svg]:w-full [&_svg]:h-auto">
                        {isDark ? <Dark /> : <Light />}
                    </div>
                ))}
            </div>
        </section>
    );
}
