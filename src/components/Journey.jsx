import React from "react";

const journeyItems = [
    {
        year: "2021-2022",
        title: "Completed my 10th Grade",
        description:
            "Completed my 10th grade at Don Bosco Matriculation Higher Secondary School with 95.4%",
    },
    {
        year: "2023-2024",
        title: "Completed my 12th Grade",
        description:
            "Completed my 12th grade at Don Bosco Matriculation Higher Secondary School with 93.2%",
    },
    {
        year: "2024-Present",
        title: "Started B.Tech IT",
        description:
            "Began my journey in Information Technology, at Rajalakshmi Engineering College. Mainting an avg CGPA of 8.43 (till 3rd semester)",
    },
    //   {
    //     year: "2025-Present",
    //     title: "INOVx -Technical Associate",
    //     description:
    //       "",
    //   },
];

export default function Journey() {
    return (
        <section id="journey" className="relative py-16 sm:py-24 px-4 sm:px-6">
            {/* Heading */}
            <div className="flex items-center justify-center mb-12 sm:mb-20">
                <div className="flex items-center gap-4 sm:gap-6">
                    <div className="w-12 sm:w-20 h-px bg-black/15"></div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-center text-black tracking-tight">
                        My Journey
                    </h2>
                    <div className="w-12 sm:w-20 h-px bg-black/15"></div>
                </div>
            </div>

            <div className="relative w-full max-w-5xl mx-auto">
                {/* Center vertical line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-black/15 md:-translate-x-px" />

                {journeyItems.map((item, index) => {
                    const isLeft = index % 2 === 0;

                    return (
                        <div
                            key={index}
                            className={`relative flex w-full mb-14 ${isLeft ? "md:justify-start" : "md:justify-end"
                                }`}
                        >
                            {/* Mobile node */}
                            <div className="absolute left-[6px] top-9 w-4 h-4 rounded-full bg-gray-500 shadow-[0_0_12px_rgba(0,0,0,0.15)] animate-pulse md:hidden z-10" />

                            {/* Card */}
                            <div className="relative w-full md:w-[46%] pl-12 md:pl-0">
                                {/* Desktop glowing node */}
                                <div
                                    className="hidden md:block absolute top-9 w-4 h-4 rounded-full bg-gray-500 shadow-[0_0_12px_rgba(0,0,0,0.15)] animate-pulse z-10"
                                    style={{ [isLeft ? "right" : "left"]: "-8%" }}
                                />

                                <div className="bg-black border border-white/10 rounded-3xl p-8 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-white/25 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
                                    <p className="text-gray-500 text-xs tracking-[0.35em] uppercase mb-3">
                                        {item.year}
                                    </p>
                                    <h3 className="text-2xl font-light text-white mb-3 tracking-tight">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
