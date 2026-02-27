"use client";

import Image from "next/image";

interface BlogUpdatesProps { isDark?: boolean; }

const blogs = [
    {
        src: "/blog-update-1.jpg",
        alt: "Blog update 1",
        date: "Oct 27, 2025",
        category: "News",
        title: "Daily Market Wrap: Key PSX Moves & What They Mean for Traders",
    },
    {
        src: "/blog-update-2.jpg",
        alt: "Blog update 2",
        date: "Oct 27, 2025",
        category: "News",
        title: "Daily Market Wrap: Key PSX Moves & What They Mean for Traders",
    },
];

export default function BlogUpdates({ isDark = false }: BlogUpdatesProps) {
    return (
        <section className="relative z-10 w-full">
            {/* bg clips at 3xl, full-width below */}
            <div className={`3xl:max-w-8xl mx-auto 3xl:rounded-2xl ${isDark ? "bg-[#0F0F0F]" : "bg-[#F2F2F2]"}`}>
                {/* content constrained + padded — matches Hero exactly */}
                <div className="max-w-8xl mx-auto px-4 md:px-8 lg:px-12 py-10 md:py-14">

                    {/* Heading */}
                    <h2 className={`text-[28px] md:text-[36px] lg:text-[42px] font-bold leading-tight mb-3 ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                        Recent blog updates
                    </h2>
                    <p className={`text-sm md:text-base mb-8 max-w-md ${isDark ? "text-[#A0A0A0]" : "text-[#555555]"}`}>
                        Stay ahead with the latest market insights, trading tips, PSX updates, and learning content from Share Bazaar.
                    </p>

                    {/* Blog Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {blogs.map((blog) => (
                            <div key={blog.src}>
                                <div className="rounded-2xl overflow-hidden">
                                    <Image
                                        src={blog.src}
                                        alt={blog.alt}
                                        width={600}
                                        height={400}
                                        className="w-full h-[300px] md:h-[360px] object-cover"
                                    />
                                </div>
                                {/* Meta */}
                                <div className="flex items-center gap-2 mt-4 mb-2">
                                    <span className={`text-sm ${isDark ? "text-[#A0A0A0]" : "text-[#717171]"}`}>{blog.date}</span>
                                    <span className={`text-sm ${isDark ? "text-[#555555]" : "text-[#C0C0C0]"}`}>|</span>
                                    <span className={`text-sm ${isDark ? "text-[#A0A0A0]" : "text-[#717171]"}`}>{blog.category}</span>
                                </div>
                                <p className={`text-[14px] font-medium leading-snug ${isDark ? "text-white" : "text-[#0F0F0F]"}`}>
                                    {blog.title}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
