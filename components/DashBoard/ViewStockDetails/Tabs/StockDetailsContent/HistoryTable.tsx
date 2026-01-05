"use client";

import React from "react";

// Chevron Head Icon for sortable columns
const ChevronHeadIcon = () => ( 
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.74984 0H9.12884C9.27715 3.16682e-05 9.42213 0.0440353 9.54543 0.126448C9.66874 0.208861 9.76485 0.325984 9.8216 0.463009C9.87835 0.600033 9.8932 0.750807 9.86428 0.896272C9.83535 1.04174 9.76395 1.17536 9.65909 1.28025L5.46959 5.46974C5.32894 5.61034 5.13821 5.68933 4.93934 5.68933C4.74047 5.68933 4.54974 5.61034 4.40909 5.46974L0.21959 1.28025C0.114733 1.17536 0.0433282 1.04174 0.0144026 0.896272C-0.0145231 0.750807 0.000329342 0.600033 0.0570819 0.463009C0.113834 0.325984 0.209939 0.208861 0.333246 0.126448C0.456554 0.0440353 0.601528 3.16682e-05 0.74984 0Z" fill="#8E95A6"/>
    </svg>
);

// Action Icons
const HexagonIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M17.7553 13.8088C17.7553 14.8552 17.3396 15.8588 16.5997 16.5987C15.8598 17.3386 14.8562 17.7543 13.8098 17.7543C12.7634 17.7543 11.7598 17.3386 11.0199 16.5987C10.2799 15.8588 9.86426 14.8552 9.86426 13.8088C9.86426 12.7624 10.2799 11.7588 11.0199 11.0189C11.7598 10.279 12.7634 9.86328 13.8098 9.86328C14.8562 9.86328 15.8598 10.279 16.5997 11.0189C17.3396 11.7588 17.7553 12.7624 17.7553 13.8088ZM16.7689 13.8088C16.7689 14.1974 16.6924 14.5822 16.5437 14.9412C16.395 15.3002 16.177 15.6264 15.9022 15.9012C15.6274 16.176 15.3012 16.394 14.9422 16.5427C14.5832 16.6914 14.1984 16.7679 13.8098 16.7679C13.4212 16.7679 13.0364 16.6914 12.6774 16.5427C12.3183 16.394 11.9921 16.176 11.7173 15.9012C11.4426 15.6264 11.2246 15.3002 11.0759 14.9412C10.9272 14.5822 10.8506 14.1974 10.8506 13.8088C10.8506 13.024 11.1624 12.2713 11.7173 11.7164C12.2723 11.1614 13.025 10.8497 13.8098 10.8497C14.5946 10.8497 15.3473 11.1614 15.9022 11.7164C16.4572 12.2713 16.7689 13.024 16.7689 13.8088Z" fill="#010409"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M8.38405 4.93164H19.2342L24.1661 13.8091L19.2342 22.6865H8.38405L3.45215 13.8091L8.38405 4.93164ZM4.57662 13.8091L8.97588 5.91802H18.6621L23.0515 13.8091L18.6621 21.7001H8.97588L4.58649 13.8091H4.57662Z" fill="#010409"/>
    </svg>
    
);

const NetworkIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.1707 8.81695L22.2451 17.8048L23.2058 17.5829L21.1315 8.59501L20.1707 8.81695ZM13.7533 14.248L21.2804 19.0378L21.8101 18.2053L14.283 13.4154L13.7533 14.248ZM14.1834 11.9842L18.9299 8.42437L18.338 7.63526L13.5916 11.1951L14.1834 11.9842ZM10.811 14.0674L6.15427 20.7196L6.96212 21.2848L11.6188 14.6326L10.811 14.0674ZM6.24502 20.8163L8.52356 7.90652L7.55198 7.73489L5.27344 20.6446L6.24502 20.8163ZM8.91811 7.78026L10.8859 11.2247L11.7421 10.7355L9.77429 7.29102L8.91811 7.78026Z" fill="#010409"/>
    <path d="M8.38407 7.33224C9.2008 7.33224 9.86364 6.66939 9.86364 5.85267C9.86364 5.03595 9.2008 4.3731 8.38407 4.3731C7.56735 4.3731 6.9045 5.03595 6.9045 5.85267C6.9045 6.66939 7.56735 7.33224 8.38407 7.33224ZM8.38407 8.31862C7.02188 8.31862 5.91812 7.21486 5.91812 5.85267C5.91812 4.49048 7.02188 3.38672 8.38407 3.38672C9.74626 3.38672 10.85 4.49048 10.85 5.85267C10.85 7.21486 9.74626 8.31862 8.38407 8.31862ZM5.42493 24.1007C6.24166 24.1007 6.9045 23.4378 6.9045 22.6211C6.9045 21.8044 6.24166 21.1416 5.42493 21.1416C4.60821 21.1416 3.94536 21.8044 3.94536 22.6211C3.94536 23.4378 4.60821 24.1007 5.42493 24.1007ZM5.42493 25.0871C4.06274 25.0871 2.95898 23.9833 2.95898 22.6211C2.95898 21.2589 4.06274 20.1552 5.42493 20.1552C6.78713 20.1552 7.89088 21.2589 7.89088 22.6211C7.89088 23.9833 6.78713 25.0871 5.42493 25.0871ZM12.3296 14.2369C13.1463 14.2369 13.8092 13.574 13.8092 12.7573C13.8092 11.9406 13.1463 11.2778 12.3296 11.2778C11.5129 11.2778 10.85 11.9406 10.85 12.7573C10.85 13.574 11.5129 14.2369 12.3296 14.2369ZM12.3296 15.2233C10.9674 15.2233 9.86364 14.1195 9.86364 12.7573C9.86364 11.3951 10.9674 10.2914 12.3296 10.2914C13.6918 10.2914 14.7955 11.3951 14.7955 12.7573C14.7955 14.1195 13.6918 15.2233 12.3296 15.2233ZM20.2206 8.31862C21.0374 8.31862 21.7002 7.65577 21.7002 6.83905C21.7002 6.02233 21.0374 5.35948 20.2206 5.35948C19.4039 5.35948 18.7411 6.02233 18.7411 6.83905C18.7411 7.65577 19.4039 8.31862 20.2206 8.31862ZM20.2206 9.305C18.8584 9.305 17.7547 8.20124 17.7547 6.83905C17.7547 5.47686 18.8584 4.3731 20.2206 4.3731C21.5828 4.3731 22.6866 5.47686 22.6866 6.83905C22.6866 8.20124 21.5828 9.305 20.2206 9.305ZM23.1798 21.1416C23.9965 21.1416 24.6593 20.4787 24.6593 19.662C24.6593 18.8453 23.9965 18.1824 23.1798 18.1824C22.3631 18.1824 21.7002 18.8453 21.7002 19.662C21.7002 20.4787 22.3631 21.1416 23.1798 21.1416ZM23.1798 22.1279C21.8176 22.1279 20.7138 21.0242 20.7138 19.662C20.7138 18.2998 21.8176 17.196 23.1798 17.196C24.542 17.196 25.6457 18.2998 25.6457 19.662C25.6457 21.0242 24.542 22.1279 23.1798 22.1279Z" fill="#010409"/>
    </svg>
    
);

interface HistoryRow {
    time: string;
    balanceBefore: string;
    balanceAfter: string;
    realizedPL: string;
}

const sampleHistory: HistoryRow[] = [
    {
        time: "10/05/2025 at 12:00",
        balanceBefore: "PKR 25,252,202",
        balanceAfter: "PKR 25,252,202",
        realizedPL: "+1.06%"
    },
    {
        time: "10/05/2025 at 12:00",
        balanceBefore: "PKR 25,252,202",
        balanceAfter: "PKR 25,252,202",
        realizedPL: "+1.06%"
    },
    {
        time: "10/05/2025 at 12:00",
        balanceBefore: "PKR 25,252,202",
        balanceAfter: "PKR 25,252,202",
        realizedPL: "+1.06%"
    },
    {
        time: "10/05/2025 at 12:00",
        balanceBefore: "PKR 25,252,202",
        balanceAfter: "PKR 25,252,202",
        realizedPL: "+1.06%"
    },
    {
        time: "10/05/2025 at 12:00",
        balanceBefore: "PKR 25,252,202",
        balanceAfter: "PKR 25,252,202",
        realizedPL: "+1.06%"
    }
];

export default function HistoryTable() {
    return (
        <div className="w-full bg-white pt-4">
            {/* Table */}
            <div className="overflow-x-auto px-4 pb-4">
                <div className="rounded-lg border border-gray-200 overflow-hidden">
                    <table className="w-full border-collapse">
                        {/* Table Header */}
                        <thead>
                            <tr className="border-b border-gray-200 bg-gray-50">
                                <th className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                                    <div className="flex items-center gap-4">
                                        <span className="text-[#727A90] font-semibold">Time</span>
                                        <ChevronHeadIcon />
                                    </div>
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Balance Before</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Balance After</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Realized P&L</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-[#727A90] whitespace-nowrap">Action</th>
                            </tr>
                        </thead>
                        
                        {/* Table Body */}
                        <tbody className="bg-white">
                            {sampleHistory.map((row, index) => (
                                <tr 
                                    key={index} 
                                    className={`${
                                        index !== sampleHistory.length - 1 ? "border-b border-gray-200" : ""
                                    } ${
                                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                    } hover:bg-gray-100 transition-colors`}
                                >
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{row.time}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{row.balanceBefore}</td>
                                    <td className="px-4 py-5 text-sm text-[#010409] whitespace-nowrap">{row.balanceAfter}</td>
                                    <td className="px-4 py-5 text-sm text-[#34C759] font-medium whitespace-nowrap">{row.realizedPL}</td>
                                    <td className="px-4 py-5 text-sm whitespace-nowrap">
                                        <div className="flex items-center gap-1">
                                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                                                <HexagonIcon />
                                            </button>
                                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                                                <NetworkIcon />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

