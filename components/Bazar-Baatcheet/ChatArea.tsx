"use client";

import React, { useState, useRef, useEffect } from "react";

// Three Dots Menu Icon
const MoreIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 12C7 13.1046 6.10457 14 5 14C3.89543 14 3 13.1046 3 12C3 10.8954 3.89543 10 5 10C6.10457 10 7 10.8954 7 12Z" fill="#010409" />
        <path d="M14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12Z" fill="#010409" />
        <path d="M21 12C21 13.1046 20.1046 14 19 14C17.8954 14 17 13.1046 17 12C17 10.8954 17.8954 10 19 10C20.1046 10 21 10.8954 21 12Z" fill="#010409" />
    </svg>
);

// File/Attachment Icon (square with plus)
const FileIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M21 19C21 20.6569 19.6569 22 18 22H6C4.34315 22 3 20.6569 3 19V5C3 3.34315 4.34315 2 6 2H16L16.0107 2.01071C16.7136 2.07025 17.3761 2.3761 17.8787 2.87868L20.1213 5.12132C20.6239 5.6239 20.9297 6.28645 20.9893 6.98929L21 7V19ZM18 20H6C5.44772 20 5 19.5523 5 19V5C5 4.44772 5.44771 4 6 4H15V6C15 7.10457 15.8954 8 17 8H19V19C19 19.5523 18.5523 20 18 20Z" fill="#80868B"/>
    <path d="M13 10C13 9.44772 12.5523 9 12 9C11.4477 9 11 9.44772 11 10L11 12H9C8.44772 12 8 12.4477 8 13C8 13.5523 8.44772 14 9 14H11L11 16C11 16.5523 11.4477 17 12 17C12.5523 17 13 16.5523 13 16L13 14H15C15.5523 14 16 13.5523 16 13C16 12.4477 15.5523 12 15 12H13L13 10Z" fill="#80868B"/>
    </svg>
    

);

// Smiley/Emoji Icon
const SmileyIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#80868B"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M7.0159 13.0839C7.52198 12.8628 8.1115 13.0938 8.33262 13.5999C8.95078 15.0147 10.3615 16.0003 12.0002 16.0003C13.6389 16.0003 15.0497 15.0147 15.6678 13.5999C15.8889 13.0938 16.4785 12.8628 16.9846 13.0839C17.4906 13.305 17.7217 13.8945 17.5005 14.4006C16.5756 16.5176 14.4622 18.0003 12.0002 18.0003C9.53829 18.0003 7.42487 16.5176 6.49992 14.4006C6.2788 13.8945 6.50981 13.305 7.0159 13.0839Z" fill="#80868B"/>
    <path d="M9 9C9 9.55228 8.55228 10 8 10C7.44772 10 7 9.55228 7 9C7 8.44772 7.44772 8 8 8C8.55228 8 9 8.44772 9 9Z" fill="#80868B"/>
    <path d="M17 9C17 9.55228 16.5523 10 16 10C15.4477 10 15 9.55228 15 9C15 8.44772 15.4477 8 16 8C16.5523 8 17 8.44772 17 9Z" fill="#80868B"/>
    </svg>
);

// Document Icon for attachments
const DocumentIcon = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="16" fill="#F2E9FD"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M16 9.25V9.25C19.7283 9.25 22.75 12.2717 22.75 16V16C22.75 19.7283 19.7283 22.75 16 22.75V22.75C12.2717 22.75 9.25 19.7283 9.25 16V16C9.25 12.2717 12.2717 9.25 16 9.25Z" stroke="#010409" strokeWidth="1.125" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 16.375V12.625" stroke="#010409" strokeWidth="1.125" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.9993 19C15.8958 19 15.8118 19.084 15.8125 19.1875C15.8125 19.291 15.8965 19.375 16 19.375C16.1035 19.375 16.1875 19.291 16.1875 19.1875C16.1875 19.084 16.1035 19 15.9993 19" stroke="#010409" strokeWidth="1.125" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

// Check Icon
const CheckIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8" cy="8" r="8" fill="#22C55E"/>
        <path d="M5 8L7 10L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

// Edit Icon
const EditIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.53999 19.5201C4.92999 19.5201 4.35999 19.31 3.94999 18.92C3.42999 18.43 3.17999 17.69 3.26999 16.89L3.63999 13.65C3.70999 13.04 4.07999 12.23 4.50999 11.79L12.72 3.10005C14.77 0.930049 16.91 0.870049 19.08 2.92005C21.25 4.97005 21.31 7.11005 19.26 9.28005L11.05 17.97C10.63 18.42 9.84999 18.84 9.23999 18.9401L6.01999 19.49C5.84999 19.5 5.69999 19.5201 5.53999 19.5201ZM15.93 2.91005C15.16 2.91005 14.49 3.39005 13.81 4.11005L5.59999 12.8101C5.39999 13.0201 5.16999 13.5201 5.12999 13.8101L4.75999 17.05C4.71999 17.38 4.79999 17.65 4.97999 17.82C5.15999 17.99 5.42999 18.05 5.75999 18L8.97999 17.4501C9.26999 17.4001 9.74999 17.14 9.94999 16.93L18.16 8.24005C19.4 6.92005 19.85 5.70005 18.04 4.00005C17.24 3.23005 16.55 2.91005 15.93 2.91005Z" fill="#010409"/>
        <path d="M17.3404 10.9498C17.3204 10.9498 17.2904 10.9498 17.2704 10.9498C14.1504 10.6398 11.6404 8.26985 11.1604 5.16985C11.1004 4.75985 11.3804 4.37985 11.7904 4.30985C12.2004 4.24985 12.5804 4.52985 12.6504 4.93985C13.0304 7.35985 14.9904 9.21985 17.4304 9.45985C17.8404 9.49985 18.1404 9.86985 18.1004 10.2798C18.0504 10.6598 17.7204 10.9498 17.3404 10.9498Z" fill="#010409"/>
        <path d="M21 22.75H3C2.59 22.75 2.25 22.41 2.25 22C2.25 21.59 2.59 21.25 3 21.25H21C21.41 21.25 21.75 21.59 21.75 22C21.75 22.41 21.41 22.75 21 22.75Z" fill="#010409"/>
    </svg>
);

// Copy Icon
const CopyIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.1 22.75H6.9C2.99 22.75 1.25 21.01 1.25 17.1V12.9C1.25 8.99 2.99 7.25 6.9 7.25H11.1C15.01 7.25 16.75 8.99 16.75 12.9V17.1C16.75 21.01 15.01 22.75 11.1 22.75ZM6.9 8.75C3.8 8.75 2.75 9.8 2.75 12.9V17.1C2.75 20.2 3.8 21.25 6.9 21.25H11.1C14.2 21.25 15.25 20.2 15.25 17.1V12.9C15.25 9.8 14.2 8.75 11.1 8.75H6.9Z" fill="#010409"/>
        <path d="M17.1 16.75H16C15.59 16.75 15.25 16.41 15.25 16V12.9C15.25 9.8 14.2 8.75 11.1 8.75H8C7.59 8.75 7.25 8.41 7.25 8V6.9C7.25 2.99 8.99 1.25 12.9 1.25H17.1C21.01 1.25 22.75 2.99 22.75 6.9V11.1C22.75 15.01 21.01 16.75 17.1 16.75ZM16.75 15.25H17.1C20.2 15.25 21.25 14.2 21.25 11.1V6.9C21.25 3.8 20.2 2.75 17.1 2.75H12.9C9.8 2.75 8.75 3.8 8.75 6.9V7.25H11.1C15.01 7.25 16.75 8.99 16.75 12.9V15.25Z" fill="#010409"/>
    </svg>
);

// Chevron Down Icon
const ChevronDownIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.66602 8.3335L9.99935 11.6668L13.3327 8.3335" stroke="#010409" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);



// PDF Icon - Red color for shared documents
const PDFIcon = () => (
    <svg width="67" height="83" viewBox="0 0 67 83" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.34961 0.0673828H48.2256C49.0885 0.067504 49.917 0.406655 50.5312 1.0127L65.9561 16.2314C66.5812 16.8483 66.9325 17.6901 66.9326 18.5684V79.0596C66.9326 80.8726 65.4634 82.3426 63.6504 82.3428H3.34961C1.53664 82.3426 0.0673828 80.8726 0.0673828 79.0596V3.34961C0.0675949 1.53677 1.53677 0.0675941 3.34961 0.0673828Z" fill="url(#paint0_linear_495_51313)" stroke="#E4E4E4" strokeWidth="0.134" />
        <path d="M0 56.2812H67V79.0612C67 80.9114 65.5002 82.4112 63.65 82.4112H3.35C1.49984 82.4112 0 80.9114 0 79.0612V56.2812Z" fill="#FF2116" />
        <path d="M29.0273 14.4554C29.2218 10.9402 33.5651 10.5123 34.6995 14.4554C35.607 17.61 34.1476 22.678 33.2185 26.2968C34.1477 28.4246 37.1829 32.3678 38.9919 34.1101C45.032 33.1931 48.4353 33.2953 50.6735 34.3547C53.7089 35.7913 53.0651 39.3259 50.1217 39.6122C47.6075 39.8567 43.8975 39.6121 38.624 35.241C37.2544 35.4245 33.1725 36.2131 28.2914 37.9004C26.4212 40.896 23.815 44.993 21.6074 46.7649C17.9895 49.6688 15.2607 48.7212 14.4942 47.1317C13.4518 44.3195 17.6829 41.6907 25.3786 37.9004C26.5949 35.4958 29.4013 29.4822 30.8975 24.6648C30.2434 23.1059 28.782 18.8876 29.0273 14.4554ZM24.3362 39.551C13.8504 44.0622 14.341 47.1012 16.3032 47.4068C18.2655 47.7125 20.6877 45.2365 24.3362 39.551ZM49.9991 36.8611C49.8764 33.9878 45.4613 33.9878 39.6971 34.9659C46.4118 39.7344 49.9991 38.8786 49.9991 36.8611ZM32.7065 27.4464C31.0877 32.2149 29.5179 35.5672 28.9353 36.6472C33.3013 35.3023 36.7639 34.5788 37.9495 34.3852C35.5212 31.6464 33.4424 28.6181 32.7065 27.4464ZM31.4494 23.1364C33.9942 15.0362 33.1358 12.4686 31.2042 12.7436C29.1807 13.0799 29.4565 18.8265 31.4494 23.1364Z" fill="#FF2116" />
        <path d="M18.4775 77.9609V65.4185H23.5467C23.6686 65.4185 23.8196 65.4243 23.9996 65.436C24.1796 65.4418 24.3509 65.4592 24.5135 65.4882C25.2103 65.5985 25.791 65.8366 26.2555 66.2024C26.7258 66.5683 27.0771 67.0299 27.3094 67.5873C27.5417 68.1448 27.6578 68.7603 27.6578 69.4338C27.6578 70.1132 27.5417 70.7316 27.3094 71.2891C27.0771 71.8465 26.7258 72.3081 26.2555 72.674C25.791 73.0398 25.2103 73.2779 24.5135 73.3882C24.3509 73.4114 24.1767 73.4288 23.9909 73.4404C23.8109 73.4521 23.6628 73.4579 23.5467 73.4579H20.2979V77.9609H18.4775ZM20.2979 71.7333H23.477C23.5931 71.7333 23.7209 71.7275 23.8603 71.7159C24.0054 71.7043 24.1419 71.6839 24.2696 71.6549C24.6413 71.5678 24.9403 71.4081 25.1668 71.1758C25.3932 70.9378 25.5558 70.6649 25.6545 70.3571C25.7532 70.0494 25.8026 69.7416 25.8026 69.4338C25.8026 69.1261 25.7532 68.8212 25.6545 68.5193C25.5558 68.2115 25.3932 67.9415 25.1668 67.7093C24.9403 67.4712 24.6413 67.3086 24.2696 67.2215C24.1419 67.1867 24.0054 67.1634 23.8603 67.1518C23.7209 67.1402 23.5931 67.1344 23.477 67.1344H20.2979V71.7333ZM29.399 77.9609V65.4185H33.3272C33.4433 65.4185 33.6582 65.4214 33.9717 65.4272C34.2911 65.4331 34.596 65.4563 34.8863 65.4969C35.8676 65.6189 36.6922 65.9702 37.3599 66.5508C38.0335 67.1315 38.5416 67.869 38.8842 68.7632C39.2268 69.6516 39.3981 70.6271 39.3981 71.6897C39.3981 72.7582 39.2268 73.7395 38.8842 74.6337C38.5416 75.5221 38.0335 76.2567 37.3599 76.8373C36.6922 77.4122 35.8676 77.7606 34.8863 77.8825C34.596 77.9232 34.2911 77.9464 33.9717 77.9522C33.6582 77.958 33.4433 77.9609 33.3272 77.9609H29.399ZM31.2629 76.2276H33.3272C33.5246 76.2276 33.7598 76.2218 34.0327 76.2102C34.3056 76.1986 34.5466 76.1754 34.7556 76.1405C35.3944 76.0186 35.9112 75.7428 36.306 75.3131C36.7067 74.8776 36.9999 74.3434 37.1857 73.7105C37.3716 73.0775 37.4645 72.404 37.4645 71.6897C37.4645 70.9523 37.3686 70.27 37.177 69.6429C36.9854 69.01 36.6893 68.4816 36.2886 68.0577C35.8938 67.628 35.3828 67.3551 34.7556 67.2389C34.5466 67.1983 34.3027 67.1751 34.024 67.1692C33.7511 67.1576 33.5188 67.1518 33.3272 67.1518H31.2629V76.2276ZM41.4263 77.9609V65.4185H48.8559V67.2389H43.2467V70.7752H47.8107V72.6043H43.2467V77.9609H41.4263Z" fill="white" />
        <defs>
            <linearGradient id="paint0_linear_495_51313" x1="33.5" y1="-10.787" x2="33.5" y2="69.613" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F0F0F0" />
                <stop offset="1" stopColor="#F8F8F8" />
            </linearGradient>
        </defs>
    </svg>
);

import type { ChatData } from "./Home";
import { SphereIcon } from "@components/Svgs/Ai-Svg/AiChatIcons";

export interface ChatAreaProps {
    selectedChat: ChatData | null;
}

interface Message {
    id: number;
    type: 'text' | 'document' | 'user' | 'ai';
    content?: string;
    introText?: string; // Light gray intro text that appears above the main content
    documentName?: string;
    documentSize?: string;
    attachment?: {
        name: string;
        size: string;
    };
    timestamp?: string;
}

export default function ChatArea({ selectedChat }: ChatAreaProps) {
    const [message, setMessage] = useState("");
    const [chatMessages, setChatMessages] = useState<Message[]>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages are added
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [chatMessages]);

    // Default to first chat if none selected
    const displayChat = selectedChat || {
        id: 1,
        icon: <SphereIcon width={40} height={40} />,
        iconComponent: () => <SphereIcon width={40} height={40} />,
        title: "Bazaar AI",
        timestamp: "",
        description: "",
    };

    // Placeholder messages (initial load) - Original style with gray intro and black content
    const placeholderMessages: Message[] = [
        {
            id: 1,
            type: 'text',
            introText: "Welcome to the latest stock exchange update! Today, we're focusing on the Orval stock performance.",
            content: "When can we expect the latest updates on the Fleet - Travel stock release?",
        },
        {
            id: 2,
            type: 'text',
            introText: "In entertainment news, Britney's latest project is generating buzz in the community.",
            content: "Hello @orval, thank you for reaching out! I'm currently working on the stock release for Fleet - Travel, which is set to launch in the next two weeks. You can track the updates here: https://net/progress. Thank you for your patience! Best, Br.",
        },
        {
            id: 3,
            type: 'text',
            introText: "In entertainment news, Britney's latest project is generating buzz in the community.",
            content: "Hello @orval, thank you for reaching out! I'm currently working on the stock release for Fleet - Travel, which is set to launch in the next two weeks. You can track the updates here: https://net/progress. Thank you for your patience! Best, Br.",
        },
        {
            id: 4,
            type: 'document',
            documentName: 'Stock.pdf',
            documentSize: '2kb',
        },
    ];

    // Combine placeholder and chat messages
    const allMessages = [...placeholderMessages, ...chatMessages];

    const handleSend = () => {
        if (!message.trim()) return;

        const userMessage: Message = {
            id: Date.now(),
            type: 'user',
            content: message,
            timestamp: 'Just now',
        };

        const aiResponse: Message = {
            id: Date.now() + 1,
            type: 'ai',
            content: `Here's a summary of your query: ${message}\n\nI'm analyzing the information and will provide insights shortly.`,
            timestamp: 'Just now',
        };

        setChatMessages([...chatMessages, userMessage, aiResponse]);
        setMessage("");
    };

    return (
        <div className="w-full h-full flex flex-col bg-[#f8f9fa] rounded-t-xl">
            {/* Header - Aligned with left panel search input */}
            <div className="px-6 py-4 flex items-center justify-between bg-[#f1f3f4] rounded-t-xl ">
                <div className="flex items-center gap-3">
                    {/* Icon - Fixed size wrapper */}
                    <div className="w-10 h-10 shrink-0 flex items-center justify-center">
                        {displayChat.iconComponent ? (
                            <displayChat.iconComponent />
                        ) : (
                            displayChat.icon
                        )}
                    </div>
                    <h2 className="text-lg font-bold text-[#010409]">{displayChat.title}</h2>
                </div>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer">
                    <MoreIcon />
                </button>
            </div>

            {/* Chat Content Area - Scrollable with padding */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
                {/* Load Conversation Button - Centered at top */}
                <div className="flex justify-center mb-4">
                    <button className="px-4 py-2 bg-transparent border-2 border-[#F1F3F4] text-[#010409] rounded-lg text-xs font-semibold hover:bg-gray-200 transition-colors">
                        Load conversation
                    </button>
                </div>

                {/* Messages */}
                <div className="space-y-4">
                    {allMessages.map((msg) => {
                        // Render new user/AI messages with card structure from AiChat.tsx
                        if (msg.type === 'user' || msg.type === 'ai') {
                            return (
                                <div key={msg.id} className={`mb-6 ${msg.type === "user" ? "flex flex-col items-end" : ""}`}>
                                    {msg.type === "user" ? (
                                        /* User Message */
                                        <div className="max-w-md">
                                            <div className="bg-gray-100 rounded-2xl px-5 py-4">
                                                <p className="text-gray-900 text-sm">{msg.content}</p>
                                                {msg.attachment && (
                                                    <div className="mt-3 flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-200">
                                                        <DocumentIcon />
                                                        <div className="flex-1">
                                                            <p className="text-sm font-medium text-gray-900">{msg.attachment.name}</p>
                                                            <p className="text-xs text-gray-500">{msg.attachment.size}</p>
                                                        </div>
                                                        <CheckIcon />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex items-center justify-between mt-2">
                                                <span className="text-xs text-gray-400">{msg.timestamp}</span>
                                                <div className="flex items-center gap-3">
                                                    <button className="hover:opacity-70"><EditIcon /></button>
                                                    <button className="hover:opacity-70"><CopyIcon /></button>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        /* AI Message */
                                        <div className="max-w-lg">
                                            <div className="bg-[#F2E9FD] rounded-2xl px-5 py-4">
                                                <p className="text-gray-900 text-sm whitespace-pre-line">{msg.content}</p>
                                                <button className="flex items-center gap-2 mt-4 text-gray-500 text-xs hover:text-gray-700">
                                                    <span>Show More</span>
                                                    <ChevronDownIcon />
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-3 mt-2">
                                                <span className="text-xs text-gray-400">{msg.timestamp}</span>
                                                <button className="hover:opacity-70 ml-auto"><CopyIcon /></button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        }

                        // Render original placeholder messages with icons on left (gray intro + black content)
                        return (
                            <div key={msg.id} className="flex items-start gap-3">
                                <div className="w-10 h-10 shrink-0 flex items-center justify-center">
                                    {displayChat.iconComponent ? (
                                        <displayChat.iconComponent />
                                    ) : (
                                        displayChat.icon
                                    )}
                                </div>
                                <div className="flex-1">
                                    {msg.type === 'text' ? (
                                        <div className="bg-transparent rounded-lg p-3 max-w-2xl">
                                            {msg.introText && (
                                                <p className="text-xs text-gray-500 mb-1">
                                                    {msg.introText}
                                                </p>
                                            )}
                                            <p className="text-xs text-[#010409]">
                                                {msg.content}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="bg-transparent rounded-lg p-3 max-w-xs">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-xs font-semibold text-gray-600">Shared Document: {msg.documentSize}</span>
                                            </div>
                                            <div className="flex flex-col">
                                                <PDFIcon />
                                                <span className="text-xs font-medium text-[#010409] mt-2">{msg.documentName}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                    {/* Auto-scroll anchor */}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Bar - Fixed at bottom, matching the design exactly */}
            <div className="px-6 py-4">
                <div className="flex items-center gap-2">
                    {/* File/Attachment Icon - Outside input */}
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
                        <FileIcon />
                    </button>

                    {/* Emoji Icon - Outside input */}
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
                        <SmileyIcon />
                    </button>

                    {/* Input Field with Send button inside */}
                    <div className="flex items-center flex-1 bg-white border-2 border-[#E8EAED] rounded-xl px-4 py-3">
                        {/* Plus Icon */}
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7 2V12M2 7H12" stroke="#010409" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>

                         {/* Input Field */}
                         <input
                             type="text"
                             placeholder="Ask Bazaar AI"
                             value={message}
                             onChange={(e) => setMessage(e.target.value)}
                             onKeyDown={(e) => {
                                 if (e.key === "Enter" && !e.shiftKey) {
                                     e.preventDefault();
                                     handleSend();
                                 }
                             }}
                             className="outline-none py-2 px-3 text-sm flex-1 bg-transparent text-[#010409] placeholder:text-[#010409]"
                         />

                         {/* Send Button - Inside input field */}
                         <button 
                             onClick={handleSend}
                             className="px-5 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-[#7C3AED] transition-colors cursor-pointer"
                         >
                             Send
                         </button>
                    </div>
                </div>
            </div>
        </div>
    );
}