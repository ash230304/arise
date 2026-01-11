import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-transparent to-black relative z-10">
            <div className="container mx-auto px-4 max-w-4xl text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-8 text-white"
                >
                    Ready to Arise?
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-xl text-gray-400 mb-12"
                >
                    Let's create something extraordinary together.
                </motion.p>

                <motion.form
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6 text-left max-w-lg mx-auto bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm"
                >
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                        <input type="text" className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                        <input type="email" className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Project Details</label>
                        <textarea rows={4} className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Tell us about your vision..."></textarea>
                    </div>
                    <button type="submit" className="w-full bg-primary text-black font-bold py-4 rounded-lg hover:bg-yellow-400 transition-colors">
                        Send Message
                    </button>
                </motion.form>
            </div>
        </section>
    );
}
