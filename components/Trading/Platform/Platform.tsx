"use client";

import Banner from "../Platform/Banner";
import GuideSection from "../Platform/GuideSection";
import FeaturesSection from "../Platform/FeaturesSection";
import BazarPodcast from "../Platform/BazarPodcast";
import BazarCompetitions from "../Platform/BazarCompetitions";
import PageHeader from "@components/Layout/PageHeader";

export default function Platform() {
  return (
    <div className="w-full px-6 py-4">
      {/* Header */}
      <PageHeader title="Platform"  />

      <div className="w-full ">
        <div className="w-full mx-auto ">
          <Banner />

          <div className="bg-transparent rounded-b-2xl border border-gray-200 pb-20 overflow-hidden">
            <GuideSection />
            <FeaturesSection />
            <BazarPodcast />
            <BazarCompetitions />
          </div>
        </div>
      </div>
    </div>
  );
}

