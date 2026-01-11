import { motion } from 'framer-motion';
import { Palette, Rocket, Globe, Code } from 'lucide-react';

const services = [
    {
        icon: <Palette className="w-8 h-8 text-primary" />,
        title: 'Brand Identity',
        description: 'We craft unique visual identities that resonate with your audience and stand the test of time.',
    },
    {
        icon: <Globe className="w-8 h-8 text-primary" />,
        title: 'Web Design',
        description: 'Immersive web experiences that blend aesthetics with functionality for maximum impact.',
    },
    {
        icon: <Code className="w-8 h-8 text-primary" />,
        title: 'Development',
        description: 'Robust and scalable code solutions using the latest technologies to power your vision.',
    },
    {
        icon: <Rocket className="w-8 h-8 text-primary" />,
        title: 'Digital Strategy',
        description: 'Data-driven strategies to elevate your brand presence and drive measurable growth.',
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 md:py-32 bg-black/50 relative z-10">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Our Expertise</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
                        >
                            <div className="mb-4 p-3 bg-black/30 rounded-full w-fit">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
