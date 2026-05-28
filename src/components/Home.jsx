import NavBar from './Navbar.jsx';
import WaveBackground from '../designs/WaveBackground.jsx';
import About from './About.jsx';
import StickerPeel from '../designs/sticker.jsx';


function Home() {
    return (
        <>
            <div className="relative min-h-screen overflow-visible bg-white/0">
                <WaveBackground />
                <div className="relative z-10">
                    <NavBar />

                    {/* Decorative corner circle with pulse */}
                    <div className="absolute top-6 left-6">
                        <div className="relative">
                            <div className="w-14 h-14 sm:w-18 sm:h-18 bg-black rounded-full"></div>
                            <div className="absolute inset-0 w-14 h-14 sm:w-18 sm:h-18 border border-black/20 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
                        </div>
                    </div>

                    {/* Decorative dots pattern */}
                    <div className="absolute top-20 right-32 hidden md:block opacity-30">
                        <div className="grid grid-cols-4 gap-2">
                            {[...Array(16)].map((_, i) => (
                                <div key={i} className="w-1.5 h-1.5 rounded-full bg-black/40"></div>
                            ))}
                        </div>
                    </div>

                    <section className="flex flex-col items-center justify-center min-h-screen text-black px-6">

                        <p className="text-2xl sm:text-3xl md:text-4xl font-extralight mb-3 sm:mb-5 tracking-wide opacity-70 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            Hii I'm
                        </p>

                        <h1 className="text-5xl sm:text-7xl md:text-[100px] lg:text-[140px] leading-none font-light tracking-tight text-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                            Nirthya Thara
                        </h1>

                        <div className="mt-6 sm:mt-10 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                            <div className="w-8 sm:w-12 h-px bg-black/30"></div>
                            <p className="text-lg sm:text-xl md:text-2xl tracking-[0.2em] sm:tracking-[0.3em] font-extralight uppercase">
                                A Web Developer
                            </p>
                            <div className="w-8 sm:w-12 h-px bg-black/30"></div>
                        </div>

                        {/* Scroll indicator */}
                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-float">
                            <span className="text-xs tracking-[0.3em] uppercase font-light">Scroll</span>
                            <div className="w-px h-8 bg-black/40"></div>
                        </div>

                    </section>

                    {/* Draggable Stickers */}
                    <StickerPeel
                        imageSrc="/images-pattern/pattern_port1.jpg"
                        width={140}
                        rotate={12}
                        peelDirection={0}
                        peelBackHoverPct={25}
                        shadowIntensity={0.5}
                        lightingIntensity={0.08}
                        initialPosition={{ x: 60, y: 120 }}
                        className="sticker-home-1"
                    />

                    <StickerPeel
                        imageSrc="/images-pattern/pattern_port3.jpg"
                        width={120}
                        rotate={-8}
                        peelDirection={180}
                        peelBackHoverPct={28}
                        shadowIntensity={0.45}
                        lightingIntensity={0.08}
                        initialPosition={{ x: 900, y: 500 }}
                        className="sticker-home-2"
                    />

                    <StickerPeel
                        imageSrc="/images-pattern/glasses.svg"
                        width={383}
                        rotate={2}
                        peelDirection={0}
                        peelBackHoverPct={20}
                        shadowIntensity={0.3}
                        lightingIntensity={0.05}
                        initialPosition={{ x: 20, y: 440 }}
                        className="sticker-home-glasses"
                    />

                </div>

            </div>
            <About />
        </>
    )
}

export default Home;