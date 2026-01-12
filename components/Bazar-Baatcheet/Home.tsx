"use client";

import React, { useState } from "react";
import ChatList from "./ChatList";
import ChatArea from "./ChatArea";

export interface ChatData {
    id: number;
    icon: React.ReactNode;
    iconComponent?: () => React.ReactNode;
    title: string;
    timestamp: string;
    description: string;
    isActive?: boolean;
}

export default function BazarBaatcheetHome() {
    const [selectedChat, setSelectedChat] = useState<ChatData | null>(null);

    return (
        <div className="w-full h-full flex flex-col bg-white p-4">
            {/* Title - Outside columns */}
            <div className="  pb-4 ">
                <h1 className="text-lg sm:text-xl font-bold text-[#010409]">Bazaar Baat Cheet</h1>
            </div>

            {/* Two Column Layout - Both columns aligned from top */}
            <div className="flex-1 space-x-4 flex overflow-hidden">
                {/* Left Column - Chat List */}
                <div className="w-full md:w-96 lg:w-[400px] shrink-0">
                    <ChatList 
                        selectedChatId={selectedChat?.id}
                        onChatSelect={setSelectedChat}
                    />
                </div>

                {/* Right Column - Chat Area */}
                <div className="flex-1 min-w-0">
                    <ChatArea selectedChat={selectedChat} />
                </div>
            </div>
        </div>
    );
}

