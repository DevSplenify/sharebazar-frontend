"use client";

import React, { useState } from 'react';
import { CNERGYIcon } from "@components/Svgs/StockName/StockName";
import StockDetails from "@components/Trading/Trading-View/StockOverview/StockDetails";
import RelatedTopics from "./RelatedTopics";
import InnovateTechSection from "./InnovateTechSection";
import CompanyProfile from "./CompanyProfile";
import EquityProfile from "./EquityProfile";
import Financials from "./Financials";
import Ratios from "./Ratios";

// Speech Bubble Icon for Join Chat
const SpeechBubbleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.403 16.4028C13.1705 16.4028 12.938 16.3428 12.728 16.2153L9.72055 14.4303C9.40555 14.4228 9.09055 14.4003 8.79055 14.3553C8.58805 14.3253 8.41554 14.1903 8.34054 13.9953C8.26554 13.8003 8.30305 13.5903 8.43805 13.4328C8.93305 12.8553 9.18805 12.1653 9.18805 11.4303C9.18805 9.6153 7.59055 8.13779 5.62555 8.13779C4.89055 8.13779 4.18554 8.34032 3.59304 8.73032C3.42804 8.83532 3.22554 8.85031 3.04554 8.76781C2.87304 8.68531 2.74555 8.52029 2.72305 8.32529C2.70055 8.11529 2.68555 7.90531 2.68555 7.68781C2.68555 3.96781 5.91055 0.945312 9.87055 0.945312C13.8305 0.945312 17.0555 3.96781 17.0555 7.68781C17.0555 9.72781 16.1105 11.6028 14.4455 12.8853L14.7006 14.9253C14.7606 15.4353 14.5355 15.9153 14.108 16.1928C13.898 16.3278 13.6505 16.4028 13.403 16.4028ZM9.86304 13.2978C9.96804 13.2903 10.073 13.3203 10.163 13.3803L13.3055 15.2478C13.3881 15.3003 13.4555 15.2778 13.5005 15.2478C13.538 15.2253 13.598 15.1653 13.583 15.0603L13.2905 12.6903C13.268 12.4803 13.358 12.2778 13.523 12.1578C15.053 11.0853 15.9305 9.45029 15.9305 7.67279C15.9305 4.57529 13.2155 2.0553 9.87055 2.0553C6.65305 2.0553 4.01304 4.39533 3.81804 7.33533C4.38054 7.11783 4.98805 6.99782 5.61805 6.99782C8.20555 6.99782 10.3055 8.97778 10.3055 11.4153C10.313 12.0753 10.1555 12.7128 9.86304 13.2978Z" fill="#010409"/>
    <path d="M3.43532 17.0633C3.24032 17.0633 3.05281 17.0109 2.88031 16.8984C2.54281 16.6809 2.36282 16.3059 2.40782 15.9084L2.55782 14.7533C1.54532 13.9283 0.945312 12.7058 0.945312 11.4233C0.945312 9.96082 1.71032 8.59584 2.99282 7.77834C3.76532 7.27584 4.68031 7.00586 5.63281 7.00586C8.22031 7.00586 10.3203 8.98582 10.3203 11.4233C10.3203 12.4133 9.96031 13.3883 9.30031 14.1608C8.45281 15.1883 7.18532 15.7883 5.79032 15.8333L3.96032 16.9208C3.79532 17.0183 3.61532 17.0633 3.43532 17.0633ZM5.62532 8.13086C4.89032 8.13086 4.18531 8.33334 3.59281 8.72334C2.63281 9.33834 2.06282 10.3433 2.06282 11.4233C2.06282 12.4658 2.57282 13.4184 3.47282 14.0334C3.64532 14.1534 3.73531 14.3558 3.71281 14.5658L3.54781 15.8483L5.34031 14.7834C5.43031 14.7309 5.52782 14.7008 5.62532 14.7008C6.72782 14.7008 7.77032 14.2284 8.43032 13.4259C8.92532 12.8409 9.18782 12.1508 9.18782 11.4158C9.18782 9.60832 7.59032 8.13086 5.62532 8.13086Z" fill="#010409"/>
    </svg>
    
);

// Right Arrow Icon for View On Super Charts
const RightArrowIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14.4305 18.8191C14.6205 18.8191 14.8105 18.7491 14.9605 18.5991L21.0305 12.5291C21.3205 12.2391 21.3205 11.7591 21.0305 11.4691L14.9605 5.39914C14.6705 5.10914 14.1905 5.10914 13.9005 5.39914C13.6105 5.68914 13.6105 6.16914 13.9005 6.45914L19.4405 11.9991L13.9005 17.5391C13.6105 17.8291 13.6105 18.3091 13.9005 18.5991C14.0405 18.7491 14.2405 18.8191 14.4305 18.8191Z" fill="white"/>
    <path d="M3.50008 12.75H20.3301C20.7401 12.75 21.0801 12.41 21.0801 12C21.0801 11.59 20.7401 11.25 20.3301 11.25H3.50008C3.09008 11.25 2.75008 11.59 2.75008 12C2.75008 12.41 3.09008 12.75 3.50008 12.75Z" fill="white"/>
    </svg>
    
);

// Green Upward Arrow Icon
const GreenUpArrowIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M6.75 5.0625C6.43934 5.0625 6.1875 4.81066 6.1875 4.5C6.1875 4.18934 6.43934 3.9375 6.75 3.9375H13.5C13.8107 3.9375 14.0625 4.18934 14.0625 4.5V11.25C14.0625 11.5607 13.8107 11.8125 13.5 11.8125C13.1893 11.8125 12.9375 11.5607 12.9375 11.25V5.85799L4.89775 13.8977C4.67808 14.1174 4.32192 14.1174 4.10225 13.8977C3.88258 13.6781 3.88258 13.3219 4.10225 13.1023L12.142 5.0625H6.75Z" fill="#34C759"/>
    </svg>
    
);

function StockDetailsContent() {
  const [activeTab, setActiveTab] = useState<"Charts" | "Company Profile" | "Equity Profile" | "Financials" | "Ratios">("Charts");

  const tabs = ["Charts", "Company Profile", "Equity Profile", "Financials", "Ratios"];

  return (
    <div className='w-full h-full rounded-lg border border-gray-200 bg-white'>
      {/* Header */}
      <div className="py-4 flex items-center justify-between">
        {/* Left Side - Icon, Name, and Tag */}
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div className="w-18 h-18 rounded-full overflow-hidden flex items-center justify-center shrink-0 [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain">
            <CNERGYIcon />
          </div>
          
          {/* Name and Tag */}
          <div className="flex flex-col gap-1">
            <h2 className="text-md font-semibold text-gray-900 mb-2">Chergyvico PK Limited</h2>
            <div className="inline-flex items-center">
              <span className="px-2.5 py-1 bg-[#DADCE0] rounded-full text-xs font-medium text-gray-900">
                Refinery
              </span>
            </div>
          </div>
        </div>

        {/* Right Side - Buttons */}
        <div className="flex items-center gap-3 pr-2">
          {/* Join Chat Button */}
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer">
            <span>Join Chat</span>
            <SpeechBubbleIcon />
          </button>

          {/* View On Super Charts Button */}
          <button className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium hover:bg-purple-700 transition-colors flex items-center gap-2 cursor-pointer">
            <span>View On Super Charts</span>
            <RightArrowIcon />
          </button>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="px-3 py-3 flex items-center gap-6 ">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className="relative pb-2"
          >
            <span className={`text-sm font-medium transition-colors ${
              activeTab === tab ? "text-primary" : "text-gray-500"
            }`}>
              {tab}
            </span>
            {activeTab === tab && (
              <div className="absolute -bottom-px left-0 right-0 h-0.5 bg-primary z-10" />
            )}
          </button>
        ))}
      </div>

      {/* 2-Column Layout Container */}
      <div className="px-3 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Column - Stock Details Chart (8 columns) */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Price Row - Left Column */}
            <div className="py-4 flex items-center h-[52px] shrink-0">
              <div className="flex items-center gap-4">
                <span className="text-2xl sm:text-2xl font-bold text-gray-900">RS. 9.07</span>
                <div className="flex items-center gap-1">
                  <GreenUpArrowIcon />
                  <span className="text-lg font-medium text-[#34C759]">+10.15%</span>
                </div>
              </div>
            </div>

            {/* Stock Details Component */}
            <div className="w-full">
              <StockDetails 
                buttonTitle="View On Super Chart"
                buttonNavigateTo="/dashboard/view-super-chart"
              />
            </div>

            {/* Company Profile Component */}
            <div className="w-full mt-6">
              <CompanyProfile />
            </div>
            <div className="w-full mt-6">
              <EquityProfile />
            </div>
            <div className="w-full mt-6">
              <Financials />
            </div>
            <div className="w-full mt-6">
              <Ratios />
            </div>
          </div>

          {/* Right Column - Related Topics (4 columns) */}
          <div className="lg:col-span-4 flex flex-col">
            {/* Related Topics Heading - Right Column */}
            <div className="py-4 flex items-center h-[52px] shrink-0">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900">Related Topics</h3>
            </div>

            {/* Related Topics Cards */}
            <div className="w-full space-y-4">
              <RelatedTopics />
              <InnovateTechSection />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StockDetailsContent