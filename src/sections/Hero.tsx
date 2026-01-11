import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* 3D Background Overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* We will mount the Canvas here in the main App layout to keep it persistent, or here */}
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter text-white mb-6"
                >
                    ELEVATE <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">
                        REALITY
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8"
                >
                    We craft digital experiences that transcend the ordinary.
                    Arise Creatives brings your vision to life with cutting-edge design and technology.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <button className="px-8 py-3 bg-primary text-black font-bold rounded-full hover:bg-yellow-400 transition-all transform hover:scale-105">
                        Start Project
                    </button>
                    <button className="px-8 py-3 border border-white/20 hover:bg-white/10 text-white rounded-full transition-all">
                        View Work
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
