"use client";

import React, { useState } from "react";
import { SphereIcon } from "@components/Svgs/Ai-Svg/AiChatIcons";
import BazaarAIChatModal from "@components/Bazar-Podcasts/BazaarAIChatModal";

export default function FloatingAIButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white border-2 border-primary rounded-full px-4 py-3 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
        onClick={() => setIsModalOpen(!isModalOpen)}
      >
        {/* Sphere Icon */}
        <div className="shrink-0">
          <SphereIcon width={35} height={35} />
        </div>
        
        {/* Text */}
        <span className="text-sm font-medium text-black whitespace-nowrap">
          Ask Bazaar AI
        </span>
      </button>

      {/* Bazaar AI Chat Modal */}
      <BazaarAIChatModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        podcast={null}
        inline={false}
        placeholder="Say Hi"
        noFooterBackground={true}
      />
    </>
  );
}

