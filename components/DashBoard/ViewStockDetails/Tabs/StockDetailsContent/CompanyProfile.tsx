"use client";

import React from "react";
import Image from "next/image";

interface KeyPerson {
    name: string;
    role: string;
    avatar: string;
}

interface CompanyProfileData {
    keyPeople: KeyPerson[];
    businessDescription: string;
    registrar: string;
    address: string;
    auditor: string;
    website: string;
}

interface CompanyProfileProps {
    title?: string;
}

export default function CompanyProfile({ title = "Company Profile" }: CompanyProfileProps) {
    const companyData: CompanyProfileData = {
        keyPeople: [
            {
                name: "Amir Abbasically",
                role: "Chief of Executive",
                avatar: "/user.png",
            },
            {
                name: "Uzma Abbasi",
                role: "Chair Person",
                avatar: "/user.png",
            },
            {
                name: "Majid Muqtadir",
                role: "Company Secretary",
                avatar: "/user.png",
            },
        ],
        businessDescription: "Synergy of PK limited was incorporated in Pakistan as a public limited company on 09 January 1995 under the field companies ordinance the company currently operates 2 business segments namely oil refinery in petroleum marketing business petro....usiness was formally launched in 2000.",
        registrar: "FAMCO Share Registration Services (Pvt) Ltd. 8 F Next to Hotel Faran Nursery,Block 6 PECHS Shahrah e Faisal, Karachi, Pakistan.",
        address: "The Harbour Front, 9th Floor, Dolmen City, HC-3, Block 4, Marine Drive, Clifton, Karachi-75600, Pakistan.",
        auditor: "Messer Yousuf Adil, Charted Accountant",
        website: "www.cnergyico.com",
    };

    return (
        <div className="w-full bg-white rounded-lg p-6 border border-gray-200">
            {/* Company Profile Header */}
            <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>

            {/* Key People Section */}
            <div className="mb-8">
                <h4 className="text-lg font-normal text-[#5F6368] mb-4">Key People</h4>
                <div className="space-y-5">
                    {companyData.keyPeople.map((person, index) => (
                        <div key={index} className="flex items-center w-full">
                            {/* Left: Avatar and Name */}
                            <div className="flex items-center gap-3">
                                {/* Avatar */}
                                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                                    <Image
                                        src={person.avatar}
                                        alt={person.name}
                                        width={48}
                                        height={48}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                {/* Name */}
                                <span className="text-base font-medium text-gray-900">{person.name}</span>
                            </div>

                            {/* Spacer */}
                            <div className="flex-1"></div>

                            {/* Right: Dash and Role - role column has fixed width for alignment */}
                            <div className="flex items-center">
                                <span className="text-base text-gray-900 mr-12">-</span>
                                <span className="text-base font-medium text-primary w-44 text-right">{person.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Business Description Section */}
            <div className="mb-8">
                <h4 className="text-lg font-normal text-[#5F6368] mb-3">Business Description</h4>
                <p className="text-base text-gray-900 leading-relaxed">{companyData.businessDescription}</p>
            </div>

            {/* REGISTRAR and Address Row */}
            {/* REGISTRAR and Address Row */}
            <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                    <h4 className="text-lg font-normal text-[#5F6368] mb-3">REGISTRAR</h4>
                    <p className="text-base text-gray-900">{companyData.registrar}</p>
                </div>
                <div className="border-l border-gray-200 pl-8">
                    <h4 className="text-lg font-normal text-[#5F6368] mb-3">Address</h4>
                    <p className="text-base text-gray-900">{companyData.address}</p>
                </div>
            </div>

            {/* Auditor and Website Row */}
            <div className="grid grid-cols-2 gap-8">
                <div>
                    <h4 className="text-lg font-normal text-[#5F6368] mb-3">Auditor</h4>
                    <p className="text-base text-gray-900">{companyData.auditor}</p>
                </div>
                <div className="border-l border-gray-200 pl-8">
                    <h4 className="text-lg font-normal text-[#5F6368] mb-3">Website</h4>
                    <a
                        href={`https://${companyData.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-medium text-primary underline hover:opacity-80 transition-opacity"
                    >
                        {companyData.website}
                    </a>
                </div>
            </div>
        </div>
    );
}