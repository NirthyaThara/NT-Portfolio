import React from "react";



export default function About() {
    return (
        <div id="about" className="min-h-screen flex items-center justify-center py-12 sm:py-16 md:py-20 px-4 sm:px-6">
                <div className="w-full max-w-7xl rounded-[20px] sm:rounded-[28px] bg-black p-4 sm:p-6 shadow-2xl transition-all duration-500 hover:shadow-[0_20px_80px_rgba(0,0,0,0.3)]">
                    <div className="border border-dashed border-white/20 rounded-md min-h-[300px] sm:min-h-[400px] md:min-h-[450px] flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 transition-all duration-500 hover:border-white/30">
                        <h2 className="text-light text-white text-2xl sm:text-3xl md:text-4xl mb-4 tracking-tight">About Me</h2>
                        <p className="text-gray-400 text-sm sm:text-base md:text-lg p-2 sm:p-4 max-w-3xl leading-relaxed">
                            Aspiring B.Tech IT student with hands-on experience in full-stack web development using Reactjs, HTML, CSS, JavaScript, and MERN stack.
                            I am a quick learner who enjoys exploring new technologies and continuously improving my skills. I am eager to apply my knowledge in real-world projects and grow as a Intern \Software developer.
                        </p>
                    </div>
                </div>
            </div>
    )
}