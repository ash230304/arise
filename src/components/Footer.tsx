export default function Footer() {
    return (
        <footer className="bg-black py-12 relative z-10 border-t border-white/10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                    <div className="mb-4 md:mb-0">
                        <span className="text-2xl font-bold text-white">
                            ARISE<span className="text-primary">.</span>
                        </span>
                        <p className="text-gray-500 text-sm mt-2">Elevating digital reality.</p>
                    </div>
                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
                    </div>
                </div>
                <div className="text-center text-gray-600 text-sm">
                    &copy; {new Date().getFullYear()} Arise Creatives. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
