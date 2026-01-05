"use client";

import ChatPanel from "./ChatPanel";
import AiChat from "./AiChat";

interface BazaarAIChatWrapperProps {
    hideSidebar?: boolean;
}

export default function BazaarAIChatWrapper({ hideSidebar = false }: BazaarAIChatWrapperProps) {
    return (
        <div className="flex-1 flex h-full overflow-hidden">
            {!hideSidebar && <ChatPanel />}
            <AiChat />
        </div>
    );
}

