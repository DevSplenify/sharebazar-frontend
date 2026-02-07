"use client";

import React from "react";
import { ChevronHeadIcon } from "@components/DashBoard/GainersAndDecliners/Icons";
import { CNERGYIcon, BOPIcon, HASCOLIcon, PRLIcon, PAELIcon } from "@components/Svgs/StockName/StockName";

// Helper function to get stock icon
const getStockIcon = (stock: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
        CNERGY: <CNERGYIcon />,
        BOP: <BOPIcon />,
        HASCOL: <HASCOLIcon />,
        PRL: <PRLIcon />,
        PAEL: <PAELIcon />,
    };
    return iconMap[stock] || null;
};

// Attachment buttons component
const AttachmentButtons = () => (
    <div className="flex items-center gap-2">
        <button className="flex items-center gap-1 px-4 py-2 bg-primary text-white rounded-full text-xs font-semibold hover:bg-primary/90 transition-colors">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.75 11.25V14.25C15.75 14.6478 15.592 15.0294 15.3107 15.3107C15.0294 15.592 14.6478 15.75 14.25 15.75H3.75C3.35218 15.75 2.97064 15.592 2.68934 15.3107C2.40804 15.0294 2.25 14.6478 2.25 14.25V11.25M5.25 7.5L9 11.25M9 11.25L12.75 7.5M9 11.25V2.25" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            PDF
        </button>
        <button className="flex items-center gap-1 px-4 py-2 border border-gray-300 rounded-full text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.31948 13.7937C5.98615 13.7937 5.75282 13.6804 5.61281 13.5737C5.34615 13.3804 4.93281 12.8804 5.19281 11.7604L5.5728 10.1204C5.60613 9.98036 5.5328 9.72703 5.4328 9.62036L4.10614 8.2937C3.40614 7.5937 3.46614 6.98703 3.55947 6.68703C3.6528 6.38703 3.95947 5.86036 4.9328 5.6937L6.63281 5.4137C6.75948 5.3937 6.96614 5.24037 7.01947 5.12703L7.95947 3.24703C8.41281 2.34036 9.01281 2.20703 9.33281 2.20703C9.65281 2.20703 10.2528 2.34036 10.7061 3.24703L11.6461 5.12703C11.7061 5.24037 11.9061 5.3937 12.0328 5.4137L13.7328 5.6937C14.7061 5.8537 15.0128 6.38703 15.1061 6.68703C15.1995 6.98703 15.2595 7.5937 14.5595 8.2937L13.2328 9.62036C13.1328 9.72036 13.0595 9.98036 13.0928 10.1204L13.4728 11.7604C13.7328 12.887 13.3195 13.3804 13.0528 13.5737C12.7861 13.767 12.1928 14.0137 11.1928 13.4204L9.59947 12.4737C9.46614 12.3937 9.18613 12.3937 9.0528 12.4737L7.45947 13.4204C6.99947 13.7004 6.61281 13.7937 6.31948 13.7937ZM9.33281 3.20703C9.22614 3.20703 9.0328 3.3337 8.85281 3.6937L7.9128 5.5737C7.7128 5.98037 7.23947 6.32704 6.79281 6.40037L5.09282 6.68037C4.71282 6.74704 4.53948 6.88704 4.50615 6.9937C4.47281 7.10037 4.5328 7.3137 4.80613 7.58704L6.13281 8.9137C6.47281 9.2537 6.65281 9.8737 6.54614 10.3404L6.16614 11.9804C6.05281 12.4537 6.12613 12.707 6.19946 12.767C6.2728 12.8204 6.53947 12.8137 6.9528 12.5604L8.5528 11.6137C8.99946 11.347 9.67281 11.347 10.1128 11.6137L11.7061 12.5604C12.1261 12.807 12.3928 12.8204 12.4661 12.767C12.5395 12.7137 12.6128 12.4604 12.4995 11.9804L12.1195 10.3404C12.0128 9.86703 12.1861 9.2537 12.5328 8.9137L13.8595 7.58704C14.1328 7.3137 14.1928 7.0937 14.1595 6.9937C14.1261 6.8937 13.9528 6.74704 13.5728 6.68037L11.8728 6.40037C11.4261 6.32704 10.9528 5.98037 10.7528 5.5737L9.81281 3.6937C9.63281 3.3337 9.43947 3.20703 9.33281 3.20703Z" fill="#292D32" />
                <path d="M5.33398 3.83398H1.33398C1.06065 3.83398 0.833984 3.60732 0.833984 3.33398C0.833984 3.06065 1.06065 2.83398 1.33398 2.83398H5.33398C5.60732 2.83398 5.83398 3.06065 5.83398 3.33398C5.83398 3.60732 5.60732 3.83398 5.33398 3.83398Z" fill="#292D32" />
                <path d="M3.33398 13.166H1.33398C1.06065 13.166 0.833984 12.9393 0.833984 12.666C0.833984 12.3927 1.06065 12.166 1.33398 12.166H3.33398C3.60732 12.166 3.83398 12.3927 3.83398 12.666C3.83398 12.9393 3.60732 13.166 3.33398 13.166Z" fill="#292D32" />
                <path d="M2.00065 8.5H1.33398C1.06065 8.5 0.833984 8.27333 0.833984 8C0.833984 7.72667 1.06065 7.5 1.33398 7.5H2.00065C2.27398 7.5 2.50065 7.72667 2.50065 8C2.50065 8.27333 2.27398 8.5 2.00065 8.5Z" fill="#292D32" />
            </svg>
            Summarize
        </button>
    </div>
);

interface TableColumn {
    key: string;
    label: string;
    sortable?: boolean;
    render?: (row: any) => React.ReactNode;
}

interface AnnouncementsTableProps {
    type: "financial" | "board-meetings" | "shareholder-meetings" | "payouts";
    data: any[];
    columns: TableColumn[];
}

export default function AnnouncementsTable({ type, data, columns }: AnnouncementsTableProps) {
    const renderCell = (column: TableColumn, row: any) => {
        if (column.render) {
            return column.render(row);
        }
        return <span>{row[column.key]}</span>;
    };

    return (
        <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full min-w-full border-collapse">
                    <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                            {columns.map((column) => (
                                <th key={column.key} className="px-4 py-5 text-left text-xs font-medium text-gray-900 whitespace-nowrap">
                                    {column.sortable ? (
                                        <button className="flex items-center gap-4 cursor-pointer">
                                            <span className="text-[#727A90] font-semibold">{column.label}</span>
                                            <ChevronHeadIcon />
                                        </button>
                                    ) : (
                                        <span className="text-[#727A90] font-semibold">{column.label}</span>
                                    )}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white">
                        {data.map((row, index) => (
                            <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                                {columns.map((column) => (
                                    <td key={column.key} className="px-4 py-4 text-sm font-medium leading-5 tracking-[0.005em] text-gray-900 font-['Manrope']">
                                        {renderCell(column, row)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// Financial Results Data
const financialData = [
    {
        stock: "CNERGY",
        period: "Year Ended 30/7/20...",
        sales: "7482",
        pat: "6.39",
        eps: "6.39",
        isNegative: false,
    },
    {
        stock: "BOP",
        period: "Year Ended 30/7/20...",
        sales: "7482",
        pat: "6.39",
        eps: "6.39",
        isNegative: false,
    },
    {
        stock: "HASCOL",
        period: "Year Ended 30/7/20...",
        sales: "7482",
        pat: "6.39",
        eps: "6.39",
        isNegative: false,
    },
    {
        stock: "PRL",
        period: "Year Ended 30/7/20...",
        sales: "7482",
        pat: "6.39",
        eps: "6.39",
        isNegative: false,
    },
    {
        stock: "PAEL",
        period: "Year Ended 30/7/20...",
        sales: "7482",
        pat: "6.39",
        eps: "6.39",
        isNegative: false,
    },
    {
        stock: "HASCOL",
        period: "Year Ended 30/7/20...",
        sales: "7482",
        pat: "6.39",
        eps: "6.39",
        isNegative: false,
    },
    {
        stock: "PRL",
        period: "Year Ended 30/7/20...",
        sales: "7482",
        pat: "6.39",
        eps: "6.39",
        isNegative: false,
    },
    {
        stock: "PRL",
        period: "Year Ended 30/7/20...",
        sales: "7482",
        pat: "6.39",
        eps: "6.39",
        isNegative: false,
    },
    {
        stock: "PRI",
        period: "Year Ended 30/7/20...",
        sales: "-0.902",
        pat: "6.39",
        eps: "42m",
        isNegative: true,
    },
];

// Board Meetings Data
const boardMeetingsData = [
    {
        stock: "CNERGY",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
        toConsider: "Meeting other than financials...",
    },
    {
        stock: "BOP",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
        toConsider: "Meeting other than financials...",
    },
    {
        stock: "HASCOL",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
        toConsider: "Meeting other than financials...",
    },
    {
        stock: "PRL",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
        toConsider: "Meeting other than financials...",
    },
    {
        stock: "PAEL",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
        toConsider: "Meeting other than financials...",
    },
];

// Shareholder Meetings Data
const shareholderMeetingsData = [
    {
        stock: "CNERGY",
        type: "Meeting other than financials...",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
    },
    {
        stock: "BOP",
        type: "Meeting other than financials...",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
    },
    {
        stock: "HASCOL",
        type: "Meeting other than financials...",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
    },
    {
        stock: "PRL",
        type: "Meeting other than financials...",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
    },
    {
        stock: "PAEL",
        type: "Meeting other than financials...",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
    },
    {
        stock: "HASCOL",
        type: "Meeting other than financials...",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
    },
    {
        stock: "PRL",
        type: "Meeting other than financials...",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
    },
    {
        stock: "PRL",
        type: "Meeting other than financials...",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
    },
    {
        stock: "PRL",
        type: "-0.902",
        scheduleDate: "Nov 17, 2025",
        scheduleTime: "4:00 pm",
        isNegative: true,
    },
];

// Payouts Data
const payoutsData = [
    {
        stock: "CNERGY",
        period: "Quarter (End 4/5/25)",
        expDate: "2/5/2025",
        bookClosure: "2/5/2025",
    },
    {
        stock: "BOP",
        period: "Quarter (End 4/5/25)",
        expDate: "2/5/2025",
        bookClosure: "2/5/2025",
    },
    {
        stock: "HASCOL",
        period: "Quarter (End 4/5/25)",
        expDate: "2/5/2025",
        bookClosure: "2/5/2025",
    },
    {
        stock: "PRL",
        period: "Quarter (End 4/5/25)",
        expDate: "2/5/2025",
        bookClosure: "2/5/2025",
    },
    {
        stock: "PAEL",
        period: "Quarter (End 4/5/25)",
        expDate: "2/5/2025",
        bookClosure: "2/5/2025",
    },
    {
        stock: "HASCOL",
        period: "Quarter (End 4/5/25)",
        expDate: "2/5/2025",
        bookClosure: "2/5/2025",
    },
    {
        stock: "PRL",
        period: "Quarter (End 4/5/25)",
        expDate: "2/5/2025",
        bookClosure: "2/5/2025",
    },
    {
        stock: "PRL",
        period: "Quarter (End 4/5/25)",
        expDate: "2/5/2025",
        bookClosure: "2/5/2025",
    },
];

// Financial Results Columns
export const financialColumns: TableColumn[] = [
    {
        key: "stock",
        label: "Stocks",
        sortable: true,
        render: (row) => (
                                        <div className="flex items-center gap-3">
                                            {getStockIcon(row.stock) ? (
                                                <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                                                    {getStockIcon(row.stock)}
                                                </div>
                                            ) : (
                                                <div className="w-6 h-6 shrink-0"></div>
                                            )}
                <span>{row.stock}</span>
            </div>
        ),
    },
    {
        key: "period",
        label: "Period",
        sortable: false,
        render: (row) => (
            <span className="text-gray-700">{row.period}</span>
        ),
    },
    {
        key: "sales",
        label: "Sales",
        sortable: true,
        render: (row) => (
            <span className={row.isNegative ? "text-red-600" : "text-gray-900"}>{row.sales}</span>
        ),
    },
    {
        key: "pat",
        label: "PAT",
        sortable: false,
        render: (row) => (
            <span className="text-gray-700">{row.pat}</span>
        ),
    },
    {
        key: "eps",
        label: "EPS",
        sortable: false,
        render: (row) => (
            <span className="text-gray-700">{row.eps}</span>
        ),
    },
    {
        key: "attachment",
        label: "Attachment",
        sortable: true,
        render: () => <AttachmentButtons />,
    },
];

// Board Meetings Columns
export const boardMeetingsColumns: TableColumn[] = [
    {
        key: "stock",
        label: "Stocks",
        sortable: true,
        render: (row) => (
            <div className="flex items-center gap-3">
                {getStockIcon(row.stock) ? (
                    <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                        {getStockIcon(row.stock)}
                                        </div>
                ) : (
                    <div className="w-6 h-6 shrink-0"></div>
                )}
                <span>{row.stock}</span>
                                        </div>
        ),
    },
    {
        key: "schedule",
        label: "Schedule Date & Time",
        sortable: false,
        render: (row) => (
            <span>{row.scheduleDate} at {row.scheduleTime}</span>
        ),
    },
    {
        key: "toConsider",
        label: "To Consider",
        sortable: true,
        render: (row) => (
            <span>{row.toConsider}</span>
        ),
    },
    {
        key: "attachment",
        label: "Attachment",
        sortable: true,
        render: () => <AttachmentButtons />,
    },
];

// Shareholder Meetings Columns
export const shareholderMeetingsColumns: TableColumn[] = [
    {
        key: "stock",
        label: "Stocks",
        sortable: true,
        render: (row) => (
            <div className="flex items-center gap-3">
                {getStockIcon(row.stock) ? (
                    <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                        {getStockIcon(row.stock)}
                </div>
                ) : (
                    <div className="w-6 h-6 shrink-0"></div>
                )}
                <span>{row.stock}</span>
            </div>
        ),
    },
    {
        key: "type",
        label: "Type",
        sortable: true,
        render: (row) => (
            <span className={row.isNegative ? "text-red-600" : ""}>{row.type}</span>
        ),
    },
    {
        key: "schedule",
        label: "Schedule Date & Time",
        sortable: false,
        render: (row) => (
            <span>{row.scheduleDate} at {row.scheduleTime}</span>
        ),
    },
    {
        key: "attachment",
        label: "Attachment",
        sortable: true,
        render: () => <AttachmentButtons />,
    },
];

// Payouts Columns
export const payoutsColumns: TableColumn[] = [
    {
        key: "stock",
        label: "Stocks",
        sortable: true,
        render: (row) => (
            <div className="flex items-center gap-3">
                {getStockIcon(row.stock) ? (
                    <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                        {getStockIcon(row.stock)}
                    </div>
                ) : (
                    <div className="w-6 h-6 shrink-0"></div>
                )}
                <span>{row.stock}</span>
        </div>
        ),
    },
    {
        key: "period",
        label: "Period",
        sortable: false,
        render: (row) => (
            <span className="text-gray-700">{row.period}</span>
        ),
    },
    {
        key: "expDate",
        label: "Exp Date",
        sortable: false,
        render: (row) => (
            <span className="text-gray-700">{row.expDate}</span>
        ),
    },
    {
        key: "bookClosure",
        label: "Book Closure",
        sortable: false,
        render: (row) => (
            <span className="text-gray-700">{row.bookClosure}</span>
        ),
    },
    {
        key: "attachment",
        label: "Attachment",
        sortable: true,
        render: () => <AttachmentButtons />,
    },
];

// Export data
export { financialData, boardMeetingsData, shareholderMeetingsData, payoutsData };

