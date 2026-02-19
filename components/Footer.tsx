
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-900 border-t border-gray-800 text-white">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Services</h3>
                        <ul role="list" className="mt-6 space-y-4">
                            <li>
                                <Link href="/services/staff-augmentation" className="text-sm leading-6 text-gray-300 hover:text-white transition">Staff Augmentation</Link>
                            </li>
                            <li>
                                <Link href="/services/outsourcing" className="text-sm leading-6 text-gray-300 hover:text-white transition">Delivery & Outsourcing</Link>
                            </li>
                            <li>
                                <Link href="/services/consulting" className="text-sm leading-6 text-gray-300 hover:text-white transition">Digital Consulting</Link>
                            </li>
                            <li>
                                <Link href="/services/training" className="text-sm leading-6 text-gray-300 hover:text-white transition">Academy & Training</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Entreprise</h3>
                        <ul role="list" className="mt-6 space-y-4">
                            <li>
                                <Link href="/about" className="text-sm leading-6 text-gray-300 hover:text-white transition">À Propos</Link>
                            </li>
                            <li>
                                <Link href="/careers" className="text-sm leading-6 text-gray-300 hover:text-white transition">Carrières</Link>
                            </li>
                            <li>
                                <Link href="/blog" className="text-sm leading-6 text-gray-300 hover:text-white transition">Blog</Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-sm leading-6 text-gray-300 hover:text-white transition">Contact</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Légal</h3>
                        <ul role="list" className="mt-6 space-y-4">
                            <li>
                                <Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white transition">Confidentialité</Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white transition">Conditions Générales</Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white transition">Politique Cookies</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Contact & Emplacement</h3>
                        <ul role="list" className="mt-6 space-y-4 text-sm text-gray-300">
                            <li>📍 Tunis, Tunisie</li>
                            <li>📍 Kinshasa, RDC</li>
                            <li>📧 contact@smartways-innovation.com</li>
                            <li>📞 +243 82 000 0000</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-white/10 pt-8 sm:mt-12 md:flex md:items-center md:justify-between">
                    <p className="text-xs leading-5 text-gray-400">&copy; {new Date().getFullYear()} Bridge Tunisia. Tous droits réservés.</p>
                </div>
            </div>
        </footer>
    );
}
