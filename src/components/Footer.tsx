import { Instagram, Facebook, Pin } from 'lucide-react'; // Simulating social icons

export default function Footer() {
    return (
        <footer className="bg-emerald-dark text-ivory border-t border-gold-metallic/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-serif text-gold-metallic mb-6 border-b border-gold-metallic/20 pb-2 inline-block">NAINA</h3>
                        <p className="text-ivory/70 font-sans text-sm leading-relaxed mb-6">
                            Timeless heritage jewellery for the modern royale. Handcrafted with precision, worn with pride.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-emerald bg-ivory p-2 rounded-full hover:bg-gold-light transition-colors"><Instagram size={18} /></a>
                            <a href="#" className="text-emerald bg-ivory p-2 rounded-full hover:bg-gold-light transition-colors"><Facebook size={18} /></a>
                            <a href="#" className="text-emerald bg-ivory p-2 rounded-full hover:bg-gold-light transition-colors"><Pin size={18} /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-gold-light font-serif tracking-widest uppercase mb-6 text-sm">Collections</h3>
                        <ul className="space-y-4 font-sans text-ivory/70">
                            <li><a href="#" className="hover:text-gold-metallic transition-colors">Kundan Sets</a></li>
                            <li><a href="#" className="hover:text-gold-metallic transition-colors">Polki Diamonds</a></li>
                            <li><a href="#" className="hover:text-gold-metallic transition-colors">Temple Jewellery</a></li>
                            <li><a href="#" className="hover:text-gold-metallic transition-colors">Bridal Naulakha</a></li>
                            <li><a href="#" className="hover:text-gold-metallic transition-colors">Heritage Rings</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-gold-light font-serif tracking-widest uppercase mb-6 text-sm">Concierge & Visit</h3>
                        <ul className="space-y-4 font-sans text-ivory/70">
                            <li className="flex flex-col">
                                <span className="text-xs text-gold-metallic uppercase mb-1">Bridal Appointments</span>
                                <span>+92 300 123 4567</span>
                            </li>
                            <li className="flex flex-col">
                                <span className="text-xs text-gold-metallic uppercase mb-1">Email Us</span>
                                <span>concierge@nainajewellery.com</span>
                            </li>
                            <li className="flex flex-col pt-2">
                                <span className="text-xs text-gold-metallic uppercase mb-1">The Atelier</span>
                                <span>Building 45, M.M. Alam Road,<br /> Gulberg III, Lahore, Pakistan.</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/5 text-center text-ivory/40 text-sm font-sans flex flex-col md:flex-row justify-between items-center">
                    <p>© {new Date().getFullYear()} NAINA JEWELLERY.</p>
                    <div className="space-x-4 mt-4 md:mt-0">
                        <a href="#" className="hover:text-gold-metallic">Privacy Policy</a>
                        <a href="#" className="hover:text-gold-metallic">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
