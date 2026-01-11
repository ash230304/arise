import { motion } from 'framer-motion';

const projects = [
    { id: 1, title: 'Nebula Stream', category: 'Web Application', color: 'bg-purple-900' },
    { id: 2, title: 'Apex Finance', category: 'Fintech Interface', color: 'bg-blue-900' },
    { id: 3, title: 'Zenith Health', category: 'Mobile App', color: 'bg-green-900' },
    { id: 4, title: 'Quantum Realty', category: 'Real Estate Platform', color: 'bg-neutral-800' }
];

export default function Work() {
    return (
        <section id="work" className="py-20 md:py-32 relative z-10">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Selected Work</h2>
                    <p className="text-gray-400">A showcase of our finest digital creations.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className={`group relative overflow-hidden rounded-3xl aspect-video ${project.color} cursor-pointer`}
                        >
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

                            <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-2xl font-bold text-white mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {project.title}
                                </h3>
                                <p className="text-primary font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                                    {project.category}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
