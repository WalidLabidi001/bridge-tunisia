
"use client";

import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would integrate with your backend or email service
        setSubmitted(true);
    };

    return (
        <div className="bg-white">
            {/* Hero */}
            <div className="bg-blue-600 text-white py-16 text-center">
                <h1 className="text-4xl font-bold mb-4">Contactez-nous</h1>
                <p className="text-blue-100 max-w-2xl mx-auto">
                    Prêt à transformer votre entreprise ? Discutez avec nos experts.
                </p>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 gap-12">

                    {/* Contact Details */}
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos Coordonnées</h2>
                        <div className="space-y-6">
                            <div className="flex items-start">
                                <MapPin className="text-blue-600 w-6 h-6 mr-4 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-gray-900">Tunis, Tunisie</h3>
                                    <p className="text-gray-600">Les Berges du Lac 1</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <MapPin className="text-blue-600 w-6 h-6 mr-4 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-gray-900">Kinshasa, RDC</h3>
                                    <p className="text-gray-600">Gombe, Avenue de la Justice</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <Mail className="text-blue-600 w-6 h-6 mr-4 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-gray-900">Email</h3>
                                    <p className="text-gray-600">contact@smartways-innovation.com</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <Phone className="text-blue-600 w-6 h-6 mr-4 flex-shrink-0" />
                                <div>
                                    <h3 className="font-bold text-gray-900">Téléphone / WhatsApp</h3>
                                    <p className="text-gray-600">+243 82 000 0000</p>
                                </div>
                            </div>
                        </div>

                        {/* Calendly Placeholder */}
                        <div className="mt-12 p-6 bg-gray-50 rounded-xl border border-gray-200 text-center">
                            <h3 className="font-bold text-gray-900 mb-4">Réservez un appel directement</h3>
                            <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
                                Voir les disponibilités
                            </button>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                        {submitted ? (
                            <div className="text-center py-20">
                                <div className="text-green-500 text-5xl mb-4">✓</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Envoyé !</h3>
                                <p className="text-gray-600">Nous vous répondrons sous 24h.</p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="mt-6 text-blue-600 underline"
                                >
                                    Envoyer un autre message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                                    <input type="text" id="name" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-gray-900" placeholder="Votre nom" />
                                </div>
                                <div>
                                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Entreprise</label>
                                    <input type="text" id="company" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-gray-900" placeholder="Votre société" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email professionnel</label>
                                    <input type="email" id="email" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-gray-900" placeholder="nom@entreprise.com" />
                                </div>
                                <div>
                                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service intéressé</label>
                                    <select id="service" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-gray-900">
                                        <option>Staff Augmentation</option>
                                        <option>Outsourcing Project</option>
                                        <option>Consulting</option>
                                        <option>Formation</option>
                                        <option>Autre</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea id="message" rows={4} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-gray-900" placeholder="Dites-nous en plus sur votre projet..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-blue-600 text-white px-6 py-3 rounded-md font-bold hover:bg-blue-700 transition shadow-md">
                                    Envoyer le message
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
