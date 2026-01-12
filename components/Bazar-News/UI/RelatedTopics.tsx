"use client";

import React from "react";

// Topics Icon (Two overlapping purple squares)
const TopicsIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="18" fill="#8025EC" />
    <path d="M18.6937 26.1686C21.2986 25.6464 24.6667 23.7725 24.6667 18.9268C24.6667 14.5171 21.4389 11.5808 19.1179 10.2315C18.6029 9.93213 18 10.3259 18 10.9216V12.4453C18 13.6469 17.4948 15.8401 16.0911 16.7523C15.3744 17.2181 14.6004 16.521 14.5133 15.6707L14.4418 14.9725C14.3587 14.1608 13.532 13.6681 12.8833 14.163C11.7179 15.052 10.5 16.6088 10.5 18.9268C10.5 24.8527 14.9074 26.3342 17.1111 26.3342C17.2393 26.3342 17.374 26.3304 17.5142 26.3223C16.4261 26.2293 14.6667 25.5542 14.6667 23.371C14.6667 21.6632 15.9126 20.5079 16.8592 19.9463C17.1138 19.7953 17.4118 19.9914 17.4118 20.2874V20.7784C17.4118 21.1542 17.5571 21.7415 17.903 22.1436C18.2945 22.5986 18.8691 22.122 18.9154 21.5236C18.93 21.3348 19.1199 21.2145 19.2834 21.31C19.8178 21.6224 20.5 22.2896 20.5 23.371C20.5 25.0777 19.5592 25.8627 18.6937 26.1686Z" fill="white" />
  </svg>
);

// Refresh Icon (Purple circular arrow)
const RefreshIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M2.44166 9.33359C2.50138 5.19973 5.89617 1.875 10.0651 1.875C12.8221 1.875 15.2385 3.32856 16.5772 5.50601C16.758 5.80006 16.6661 6.18499 16.3721 6.36576C16.078 6.54654 15.6931 6.45471 15.5123 6.16066C14.3933 4.34037 12.373 3.125 10.0651 3.125C6.5781 3.125 3.75244 5.89808 3.69185 9.33181L4.0255 9.00077C4.27053 8.75765 4.66626 8.75921 4.90938 9.00424C5.15249 9.24928 5.15094 9.645 4.9059 9.88812L3.50606 11.277C3.26239 11.5188 2.86933 11.5188 2.62566 11.277L1.22581 9.88812C0.980779 9.645 0.979224 9.24928 1.22234 9.00424C1.46546 8.75921 1.86118 8.75765 2.10622 9.00077L2.44166 9.33359ZM16.488 8.72215C16.7315 8.4815 17.1233 8.4815 17.3667 8.72215L18.7719 10.111C19.0174 10.3537 19.0198 10.7494 18.7771 10.9949C18.5345 11.2404 18.1387 11.2427 17.8932 11.0001L17.5516 10.6624C17.4938 14.8003 14.0841 18.125 9.90142 18.125C7.13584 18.125 4.71085 16.6725 3.36701 14.4949C3.18573 14.2012 3.27691 13.8161 3.57065 13.6348C3.8644 13.4535 4.24948 13.5447 4.43076 13.8384C5.55401 15.6586 7.58267 16.875 9.90142 16.875C13.4066 16.875 16.2428 14.0976 16.3015 10.6641L15.9616 11.0001C15.7161 11.2427 15.3203 11.2404 15.0777 10.9949C14.835 10.7494 14.8373 10.3537 15.0828 10.111L16.488 8.72215Z" fill="#8025EC" />
  </svg>
);

const trendingTopics = [
  { id: 1, topic: "Cnergyico PK Limited", articles: "02 Article" },
  { id: 2, topic: "BuyCnergio", articles: "02 Article" },
  { id: 3, topic: "Sandbox", articles: "02 Article" },
  { id: 4, topic: "ChristmastEve", articles: "02 Article" },
  { id: 5, topic: "Solana", articles: "02 Article" },
];

export default function RelatedTopics() {
  return (
    <div className="w-full bg-white rounded-lg flex flex-col overflow-hidden">
      {/* Topics Related to Cnergiyo Card */}
      <div>
        <div className="flex-1 flex flex-col rounded-lg border border-gray-200">
          {/* Card Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 px-2 py-2">
              <TopicsIcon />
              <h4 className="text-sm font-bold text-gray-900">Topics Related to Cnergiyo</h4>
            </div>
            <button className="flex px-4 items-center gap-1.5 text-primary hover:opacity-80 transition-opacity cursor-pointer">
              <RefreshIcon />
              <span className="text-sm font-medium text-primary">Refresh</span>
            </button>
          </div>

          {/* Topics List */}
          <div className="flex-1 space-y-3 px-4 py-1">
            {trendingTopics.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between py-2"
              >
                <div className="flex items-center">
                  <span className="text-sm text-gray-500 w-6">{item.id}.</span>
                  <span className="text-sm font-medium text-gray-900">
                    #{item.topic}
                  </span>
                </div>
                <span className="text-sm text-gray-500">{item.articles}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

