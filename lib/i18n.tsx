"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export type Locale = 'fr' | 'en';

interface I18nContextType {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

/* ══════════════════════════════════════════════════ */
/*             TRANSLATION DICTIONARIES              */
/* ══════════════════════════════════════════════════ */
const T: Record<string, Record<Locale, string>> = {

    // ─── NAVBAR ───
    'nav.services': { fr: 'Services', en: 'Services' },
    'nav.staffAug': { fr: 'Staff Augmentation', en: 'Staff Augmentation' },
    'nav.outsourcing': { fr: 'Delivery & Outsourcing', en: 'Delivery & Outsourcing' },
    'nav.consulting': { fr: 'Consulting Digital', en: 'Digital Consulting' },
    'nav.training': { fr: 'Formation & Academy', en: 'Training & Academy' },
    'nav.industries': { fr: 'Industries', en: 'Industries' },
    'nav.caseStudies': { fr: 'Références', en: 'Case Studies' },
    'nav.company': { fr: 'À Propos', en: 'About' },
    'nav.careers': { fr: 'Talents', en: 'Careers' },
    'nav.blog': { fr: 'Blog', en: 'Blog' },
    'nav.contact': { fr: 'Contact', en: 'Contact' },
    'nav.getStarted': { fr: 'Démarrer', en: 'Get Started' },
    'nav.requestProposal': { fr: 'Demander un devis', en: 'Request a Proposal' },
    'nav.tagline': { fr: 'Bâtir des équipes. Livrer des résultats.', en: 'Build teams. Ship outcomes.' },

    // ─── FOOTER ───
    'footer.services': { fr: 'Services', en: 'Services' },
    'footer.staffAug': { fr: 'Staff Augmentation', en: 'Staff Augmentation' },
    'footer.outsourcing': { fr: 'Delivery & Outsourcing', en: 'Delivery & Outsourcing' },
    'footer.consulting': { fr: 'Consulting Digital', en: 'Digital Consulting' },
    'footer.training': { fr: 'Academy & Formation', en: 'Academy & Training' },
    'footer.company': { fr: 'Entreprise', en: 'Company' },
    'footer.about': { fr: 'À Propos', en: 'About Us' },
    'footer.careers': { fr: 'Talents', en: 'Careers' },
    'footer.blog': { fr: 'Blog', en: 'Blog' },
    'footer.contact': { fr: 'Contact', en: 'Contact' },
    'footer.legal': { fr: 'Légal', en: 'Legal' },
    'footer.privacy': { fr: 'Confidentialité', en: 'Privacy Policy' },
    'footer.terms': { fr: 'Conditions générales', en: 'Terms & Conditions' },
    'footer.cookies': { fr: 'Politique Cookies', en: 'Cookie Policy' },
    'footer.contactInfo': { fr: 'Contact', en: 'Contact' },
    'footer.copyright': { fr: 'Tous droits réservés.', en: 'All rights reserved.' },
    'footer.tagline': { fr: 'Votre partenaire IT pour l\'Afrique et au-delà.', en: 'Your IT partner for Africa and beyond.' },

    // ═══════════════════════════════════════
    //              HOME PAGE
    // ═══════════════════════════════════════
    'home.badge': { fr: 'Disponible pour de nouveaux projets', en: 'Available for new projects' },
    'home.hero.title1': { fr: 'Des talents IT', en: 'World-Class IT' },
    'home.hero.title2': { fr: 'd\'excellence', en: 'Talent' },
    'home.hero.subtitle': { fr: 'TunCoTalent connecte les entreprises ambitieuses en RDC et en Afrique à des équipes d\'ingénieurs d\'élite.', en: 'TunCoTalent connects ambitious enterprises in DRC & Africa with elite engineering teams.' },
    'home.hero.staffAug': { fr: 'Staff Augmentation', en: 'Staff Augmentation' },
    'home.hero.consulting': { fr: 'Consulting', en: 'Consulting' },
    'home.hero.delivery': { fr: 'Delivery', en: 'Delivery' },
    'home.hero.cta1': { fr: 'Démarrer votre projet', en: 'Start Your Project' },
    'home.hero.cta2': { fr: 'Nos services', en: 'Our Services' },
    'home.hero.partners': { fr: 'Clients satisfaits', en: 'Satisfied clients' },
    'home.hero.projectDelivered': { fr: 'Projet livré', en: 'Project Delivered' },
    'home.hero.onTime': { fr: 'Dans les temps • Dans le budget', en: 'On time • Within budget' },

    'home.services.label': { fr: 'Nos expertises', en: 'Our Capabilities' },
    'home.services.title': { fr: 'Des solutions conçues pour la performance', en: 'Solutions Built for Performance' },
    'home.services.subtitle': { fr: 'Des services IT complets et adaptés aux entreprises africaines qui souhaitent accélérer leur transformation digitale.', en: 'Comprehensive IT services tailored for African enterprises looking to accelerate digital transformation.' },

    'home.staffAug.title': { fr: 'Staff Augmentation', en: 'Staff Augmentation' },
    'home.staffAug.desc': { fr: 'Renforcez votre équipe avec des ingénieurs seniors (5+ ans) qui s\'intègrent à votre culture et votre fuseau horaire.', en: 'Scale your team with Senior Engineers (5+ years) who adapt to your culture and timezone.' },
    'home.staffAug.feat1': { fr: 'Top 5% des talents sélectionnés', en: 'Top 5% Vetted Talent' },
    'home.staffAug.feat2': { fr: 'Onboarding rapide (10 jours)', en: 'Fast Onboarding (10 days)' },
    'home.staffAug.cta': { fr: 'Trouver des talents', en: 'Find Talent' },

    'home.delivery.title': { fr: 'Delivery & Outsourcing', en: 'Managed Delivery' },
    'home.delivery.desc': { fr: 'Développement logiciel complet. Nous construisons votre produit pendant que vous vous concentrez sur votre business.', en: 'End-to-end software development. We build your product while you focus on business.' },
    'home.delivery.feat1': { fr: 'Méthodologie Agile / Scrum', en: 'Agile / Scrum Methodology' },
    'home.delivery.feat2': { fr: 'Applications Web & Mobile', en: 'Mobile & Web Apps' },
    'home.delivery.cta': { fr: 'Voir nos projets', en: 'View Projects' },

    'home.consulting.title': { fr: 'Consulting Digital', en: 'Digital Consulting' },
    'home.consulting.desc': { fr: 'Accompagnement stratégique : migration cloud, cybersécurité, et transformation digitale.', en: 'Strategic guidance: cloud migration, cybersecurity, and digital transformation.' },
    'home.consulting.feat1': { fr: 'Architecture Cloud (AWS/Azure)', en: 'Cloud Architecture (AWS/Azure)' },
    'home.consulting.feat2': { fr: 'Cybersécurité & Conformité', en: 'Cybersecurity & Compliance' },
    'home.consulting.cta': { fr: 'Obtenir des conseils', en: 'Get Advice' },

    'home.why.label': { fr: 'Pourquoi nous choisir', en: 'Why Choose Us' },
    'home.why.title': { fr: 'Excellence technique &\nalignement culturel', en: 'Technical Excellence &\nCultural Alignment' },
    'home.why.subtitle': { fr: 'L\'outsourcing réussi repose sur la communication, les valeurs partagées et la proximité. La Tunisie offre le parfait équilibre entre standards européens et dynamisme africain.', en: 'Successful outsourcing is about communication, shared values, and proximity. Tunisia offers the perfect blend of European standards and African dynamism.' },
    'home.why.timezone.title': { fr: 'Proximité horaire', en: 'Timezone Proximity' },
    'home.why.timezone.desc': { fr: 'GMT+1 — chevauchement total avec l\'Europe et l\'Afrique de l\'Ouest. Plus d\'appels à minuit.', en: 'GMT+1 — full-day overlap with European and West African teams. No more midnight calls.' },
    'home.why.education.title': { fr: 'Formation d\'excellence', en: 'Elite Education' },
    'home.why.education.desc': { fr: 'La Tunisie forme plus de 10 000 ingénieurs par an avec un accent sur les mathématiques et l\'informatique.', en: 'Tunisia produces 10k+ engineers yearly with a strong focus on mathematics and computer science.' },
    'home.why.security.title': { fr: 'Conformité RGPD', en: 'GDPR Compliance' },
    'home.why.security.desc': { fr: 'Nous respectons les standards les plus stricts en matière de protection des données et de propriété intellectuelle.', en: 'We adhere to the strictest data protection standards, ensuring your IP is safe.' },
    'home.why.quote': { fr: '"TunCoTalent a transformé notre capacité de delivery. La qualité du code est identique à notre équipe parisienne, mais plus rapide."', en: '"TunCoTalent has transformed our delivery capacity. The quality of code is identical to our Paris team, but faster."' },

    'home.cta.title': { fr: 'Prêt à accélérer ?', en: 'Ready to accelerate?' },
    'home.cta.subtitle': { fr: 'Planifiez un appel de 30 min avec notre architecte solutions. Sans engagement, que de la valeur.', en: 'Schedule a 30-min discovery call with our Solutions Architect. No commitment, just value.' },
    'home.cta.btn1': { fr: 'Réserver un appel', en: 'Book a Call' },
    'home.cta.btn2': { fr: 'Parcourir les profils', en: 'Browse Profiles' },

    // ═══════════════════════════════════════
    //              ABOUT PAGE
    // ═══════════════════════════════════════
    'about.badge': { fr: 'Vision panafricaine', en: 'Pan-African Vision' },
    'about.hero.title': { fr: 'Connecter les talents\nau-delà des frontières', en: 'Connecting Talent\nAcross Borders' },
    'about.hero.subtitle': { fr: 'Nous sommes une ESN panafricaine qui connecte l\'excellence en ingénierie tunisienne aux économies les plus dynamiques du continent.', en: 'We are a Pan-African IT services company connecting Tunisia\'s engineering excellence with the continent\'s fastest-growing economies.' },

    'about.purpose.label': { fr: 'Notre mission', en: 'Our Purpose' },
    'about.purpose.title': { fr: 'Plus que du code, nous construisons des partenariats', en: 'More than code, we build partnerships' },
    'about.val1.title': { fr: 'L\'humain d\'abord', en: 'People First' },
    'about.val1.desc': { fr: 'Nous investissons dans la croissance de nos talents car des ingénieurs épanouis écrivent un meilleur code.', en: 'We invest in our talent\'s growth because happy engineers write better code.' },
    'about.val2.title': { fr: 'Confiance & Transparence', en: 'Trust & Transparency' },
    'about.val2.desc': { fr: 'Pas de frais cachés, des NDA stricts et des canaux de communication clairs.', en: 'No hidden fees, strict NDAs, and clear communication channels.' },
    'about.val3.title': { fr: 'Excellence', en: 'Excellence' },
    'about.val3.desc': { fr: 'Nous ne nous contentons pas du "suffisant". Nous visons les standards mondiaux.', en: 'We don\'t settle for "good enough". We aim for world-class standards.' },
    'about.val4.title': { fr: 'Passion', en: 'Passion' },
    'about.val4.desc': { fr: 'Nous aimons la technologie et résoudre des problèmes complexes pour nos clients.', en: 'We love technology and solving complex problems for our clients.' },

    'about.presence.label': { fr: 'Notre présence', en: 'Where We Operate' },
    'about.presence.title': { fr: 'Une présence stratégique', en: 'A Strategic Presence' },
    'about.presence.desc': { fr: 'Siège à Tunis, pôle technologique d\'Afrique du Nord, avec une présence commerciale à Kinshasa pour servir la région CEMAC.', en: 'Headquartered in Tunis, North Africa\'s tech hub, with a commercial presence in Kinshasa to serve the CEMAC region.' },
    'about.tunis': { fr: 'Centre de Delivery & Siège', en: 'Delivery Center & HQ' },
    'about.kinshasa': { fr: 'Bureau de Développement Commercial', en: 'Business Development Office' },

    'about.founders.title': { fr: 'Nos co-fondateurs', en: 'Our Co-Founders' },
    'about.founder.role': { fr: 'Co-fondateur & Directeur associé', en: 'Co-Founder & Managing Director' },

    // ═══════════════════════════════════════
    //            SERVICES PAGE
    // ═══════════════════════════════════════
    'services.hero.title': { fr: 'Des solutions technologiques\nconçues pour l\'impact', en: 'Technology Solutions\nBuilt for Impact' },
    'services.hero.subtitle': { fr: 'Nous fournissons des services IT performants, flexibles et scalables pour aider les entreprises africaines à accélérer leur feuille de route digitale.', en: 'We provide scalable, flexible, and high-performance IT services to help African enterprises accelerate their digital roadmap.' },

    'services.staffAug.badge': { fr: 'Staff Augmentation', en: 'Staff Augmentation' },
    'services.staffAug.title': { fr: 'Renforcez votre équipe instantanément', en: 'Scale Your Team Instantly' },
    'services.staffAug.desc': { fr: 'Besoin d\'ingénieurs seniors rapidement ? Nous fournissons des développeurs qualifiés, francophones et anglophones, qui s\'intègrent parfaitement à vos workflows existants.', en: 'Need senior developers fast? We provide vetted, bilingual engineers who integrate seamlessly into your existing workflows.' },
    'services.staffAug.feat1': { fr: 'Top 5% des talents issus des meilleures écoles', en: 'Top 5% Talent from Tunisia\'s Best Schools' },
    'services.staffAug.feat2': { fr: 'Même fuseau horaire (GMT+1)', en: 'Timezone Aligned (GMT+1)' },
    'services.staffAug.feat3': { fr: 'Période d\'essai sans risque (2 semaines)', en: 'Risk-Free Trial Period (2 Weeks)' },
    'services.staffAug.cta': { fr: 'Voir les profils', en: 'View Profiles' },

    'services.delivery.badge': { fr: 'Delivery & Outsourcing', en: 'Managed Delivery' },
    'services.delivery.title': { fr: 'Développement produit clé en main', en: 'End-to-End Product Development' },
    'services.delivery.desc': { fr: 'Du MVP à l\'échelle entreprise. Nous prenons en charge le cycle de développement complet avec qualité, sécurité et respect des délais via des méthodologies Agile.', en: 'From MVP to Enterprise Scale. We take full ownership of the development lifecycle, ensuring quality, security, and on-time delivery using Agile.' },
    'services.delivery.feat1': { fr: 'Développement Web & Mobile', en: 'Mobile & Web App Development' },
    'services.delivery.feat2': { fr: 'QA & Tests Automatisés', en: 'QA & Automated Testing' },
    'services.delivery.feat3': { fr: 'Pipelines CI/CD', en: 'CI/CD Pipeline Implementation' },
    'services.delivery.cta': { fr: 'Voir les études de cas', en: 'See Case Studies' },

    'services.consulting.badge': { fr: 'Consulting Stratégique', en: 'Strategic Consulting' },
    'services.consulting.title': { fr: 'Piloter votre transformation digitale', en: 'Navigate Digital Transformation' },
    'services.consulting.desc': { fr: 'Ne laissez pas les systèmes legacy freiner votre croissance. Nos architectes et consultants vous accompagnent dans la migration cloud, l\'optimisation data et la sécurisation de votre infrastructure.', en: 'Don\'t let legacy systems hold you back. Our architects and consultants help you migrate to the cloud, optimize data strategy, and secure your infrastructure.' },
    'services.consulting.cloudMigration': { fr: 'Migration Cloud', en: 'Cloud Migration' },
    'services.consulting.cyberAudit': { fr: 'Audit Cybersécurité', en: 'Cybersecurity Audit' },
    'services.consulting.cta': { fr: 'Obtenir une feuille de route', en: 'Get a Roadmap' },

    'services.cta.title': { fr: 'Pas sûr du modèle qui vous convient ?', en: 'Not sure which model fits you?' },
    'services.cta.subtitle': { fr: 'Discutons de vos besoins. Nous pouvons proposer un modèle hybride adapté à votre contexte.', en: 'Let\'s discuss your needs. We can offer a hybrid model tailored to your specific requirements.' },
    'services.cta.btn': { fr: 'Parler à un expert', en: 'Talk to an Expert' },

    // ═══════════════════════════════════════
    //            INDUSTRIES PAGE
    // ═══════════════════════════════════════
    'industries.badge': { fr: 'Expertise multi-sectorielle', en: 'Multi-Sector Expertise' },
    'industries.hero.title': { fr: 'Des solutions adaptées\nà chaque industrie', en: 'Tailored Solutions for\nEvery Industry' },

    'industries.fintech.title': { fr: 'Fintech & Banque', en: 'Fintech & Banking' },
    'industries.fintech.desc': { fr: 'Passerelles de paiement sécurisées, intégrations bancaires pour banques ouest-africaines et portefeuilles mobiles.', en: 'Secure payment gateways, core banking integrations for West African banks, and mobile wallets.' },
    'industries.fintech.f1': { fr: 'Conformité PCI-DSS', en: 'PCI-DSS Compliance' },
    'industries.fintech.f2': { fr: 'Trading haute fréquence', en: 'High-Frequency Trading' },

    'industries.telecom.title': { fr: 'Télécommunications', en: 'Telecom' },
    'industries.telecom.desc': { fr: 'Applications self-care, passerelles USSD et systèmes backend haute charge gérant des millions de requêtes.', en: 'Self-care apps, USSD gateways, and high-load backend systems handling millions of requests.' },
    'industries.telecom.f1': { fr: 'Intégration USSD/SMS', en: 'USSD/SMS Integration' },
    'industries.telecom.f2': { fr: 'Gestion d\'abonnés', en: 'Subscriber Management' },

    'industries.insurance.title': { fr: 'Assurance (InsurTech)', en: 'Insurance (InsurTech)' },
    'industries.insurance.desc': { fr: 'Digitalisation du traitement des sinistres, portails clients et modèles d\'évaluation des risques par IA.', en: 'Digitizing claims processing, customer portals, and AI-driven risk assessment models.' },
    'industries.insurance.f1': { fr: 'Automatisation des sinistres', en: 'Automated Claims' },
    'industries.insurance.f2': { fr: 'Modernisation du legacy', en: 'Legacy Modernization' },

    'industries.logistics.title': { fr: 'Logistique & Supply Chain', en: 'Logistics & Supply Chain' },
    'industries.logistics.desc': { fr: 'Tableaux de bord de suivi de flotte, systèmes de gestion des stocks et applications de livraison du dernier kilomètre.', en: 'Fleet tracking dashboards, inventory management systems, and last-mile delivery apps.' },
    'industries.logistics.f1': { fr: 'Suivi en temps réel', en: 'Real-time Tracking' },
    'industries.logistics.f2': { fr: 'Optimisation des itinéraires', en: 'Route Optimization' },

    'industries.cta.title': { fr: 'Votre industrie n\'est pas listée ?', en: 'Don\'t see your industry?' },
    'industries.cta.subtitle': { fr: 'Nos ingénieurs ont des expériences diversifiées. Discutons de vos défis sectoriels.', en: 'Our engineers have diverse backgrounds. Let\'s discuss your specific domain challenges.' },
    'industries.cta.btn': { fr: 'Nous contacter', en: 'Contact Us' },

    // ═══════════════════════════════════════
    //           CASE STUDIES PAGE
    // ═══════════════════════════════════════
    'cases.badge': { fr: 'Nos références', en: 'Success Stories' },
    'cases.hero.title': { fr: 'Un impact prouvé\nà travers l\'Afrique', en: 'Proven Impact\nAcross Africa' },

    'cases.case1.title': { fr: 'Portefeuille mobile pour la RDC', en: 'Mobile Wallet for DRC' },
    'cases.case1.desc': { fr: 'Application de mobile money sécurisée et scalable servant plus de 500k utilisateurs. Intégrée aux télécoms et réseaux bancaires locaux.', en: 'Secure, scalable mobile money application serving 500k+ users. Integrated with local telcos and banking networks.' },
    'cases.case2.title': { fr: 'Plateforme RH', en: 'HR Management Platform' },
    'cases.case2.desc': { fr: 'SaaS complet pour la paie et la gestion des employés, adapté aux normes comptables OHADA.', en: 'Comprehensive SaaS for payroll and employee management adapted to OHADA accounting standards.' },
    'cases.case3.title': { fr: 'Marketplace B2B', en: 'B2B Marketplace' },
    'cases.case3.desc': { fr: 'Plateforme digitale connectant grossistes et détaillants en Côte d\'Ivoire, optimisant la visibilité de la chaîne d\'approvisionnement.', en: 'Digital platform connecting wholesalers and retailers in Ivory Coast, optimizing supply chain visibility.' },
    'cases.case4.title': { fr: 'Système de monitoring IoT', en: 'IoT Monitoring System' },
    'cases.case4.desc': { fr: 'Monitoring en temps réel d\'équipements industriels via capteurs IoT et tableau de bord centralisé.', en: 'Real-time monitoring of factory equipment using IoT sensors and a centralized dashboard.' },
    'cases.readMore': { fr: 'Lire l\'étude de cas', en: 'Read Case Study' },
    'cases.cta.title': { fr: 'Devenez notre prochaine réussite.', en: 'Be our next success story.' },
    'cases.cta.btn': { fr: 'Démarrer un projet', en: 'Start a Project' },

    // ═══════════════════════════════════════
    //              BLOG PAGE
    // ═══════════════════════════════════════
    'blog.hero.title': { fr: 'Insights & Actualités', en: 'Insights & News' },
    'blog.hero.subtitle': { fr: 'Perspectives d\'experts sur la technologie, l\'outsourcing et la transformation digitale en Afrique.', en: 'Expert perspectives on technology, outsourcing, and digital transformation in Africa.' },
    'blog.readArticle': { fr: 'Lire l\'article', en: 'Read Article' },
    'blog.next': { fr: 'Suivant', en: 'Next' },
    'blog.newsletter.title': { fr: 'Abonnez-vous à notre newsletter', en: 'Subscribe to our newsletter' },
    'blog.newsletter.subtitle': { fr: 'Recevez les dernières tendances dans votre boîte de réception chaque semaine.', en: 'Get the latest trends and updates delivered to your inbox weekly.' },
    'blog.newsletter.placeholder': { fr: 'Votre adresse email', en: 'Enter your email' },
    'blog.newsletter.btn': { fr: 'S\'abonner', en: 'Subscribe' },

    // ═══════════════════════════════════════
    //            CONTACT PAGE
    // ═══════════════════════════════════════
    'contact.hero.title': { fr: 'Contactez-nous', en: 'Contact Us' },
    'contact.hero.subtitle': { fr: 'Prêt à transformer votre entreprise ? Discutez avec nos experts.', en: 'Ready to transform your business? Talk with our experts.' },
    'contact.details.title': { fr: 'Nos coordonnées', en: 'Our Details' },
    'contact.email': { fr: 'Email', en: 'Email' },
    'contact.phone': { fr: 'Téléphone / WhatsApp', en: 'Phone / WhatsApp' },
    'contact.booking.title': { fr: 'Réservez un appel directement', en: 'Book a call directly' },
    'contact.booking.btn': { fr: 'Écrire un e-mail', en: 'Send an Email' },
    'contact.directEmail': { fr: 'Écrivez-nous directement aux deux adresses ci-dessus.', en: 'Write to us directly at both addresses above.' },
    'contact.formSentTo': { fr: 'Envoyé à', en: 'Sent to' },
    'contact.form.sending': { fr: 'Envoi en cours...', en: 'Sending...' },
    'contact.form.name': { fr: 'Nom complet', en: 'Full Name' },
    'contact.form.namePlaceholder': { fr: 'Votre nom', en: 'Your name' },
    'contact.form.company': { fr: 'Entreprise', en: 'Company' },
    'contact.form.companyPlaceholder': { fr: 'Votre société', en: 'Your company' },
    'contact.form.email': { fr: 'Email professionnel', en: 'Professional Email' },
    'contact.form.emailPlaceholder': { fr: 'nom@entreprise.com', en: 'name@company.com' },
    'contact.form.service': { fr: 'Service souhaité', en: 'Service Interested In' },
    'contact.form.other': { fr: 'Autre', en: 'Other' },
    'contact.form.message': { fr: 'Message', en: 'Message' },
    'contact.form.messagePlaceholder': { fr: 'Dites-nous en plus sur votre projet...', en: 'Tell us more about your project...' },
    'contact.form.submit': { fr: 'Envoyer le message', en: 'Send Message' },
    'contact.form.success.title': { fr: 'Message envoyé !', en: 'Message Sent!' },
    'contact.form.success.desc': { fr: 'Nous vous répondrons sous 24h.', en: 'We\'ll get back to you within 24h.' },
    'contact.form.success.another': { fr: 'Envoyer un autre message', en: 'Send another message' },

    // ═══════════════════════════════════════
    //            CAREERS PAGE
    // ═══════════════════════════════════════
    'careers.badge': { fr: 'Réseau de talents Pre-Launch', en: 'Pre-Launch Talent Network' },
    'careers.hero.title': { fr: 'Rejoignez notre réseau\nde talents seniors', en: 'Join Our Senior\nTalent Network' },
    'careers.hero.subtitle': { fr: 'Nous constituons un réseau d\'experts seniors pour des missions clients à travers l\'Afrique et les marchés internationaux.', en: 'We\'re curating senior experts for upcoming client missions across Africa & global markets.' },
    'careers.hero.cta1': { fr: 'Soumettre votre profil', en: 'Submit Your Senior Profile' },
    'careers.hero.cta2': { fr: 'Voir les tracks', en: 'Explore Tracks' },
    'careers.chip1': { fr: 'Bench senior uniquement', en: 'Senior-only bench' },
    'careers.chip2': { fr: 'Matching par projet', en: 'Project-based matching' },
    'careers.chip3': { fr: 'Gestion confidentielle', en: 'Confidential profile handling' },
    'careers.banner': { fr: 'Nous constituons notre bench senior. Ceci n\'est pas une annonce de recrutement immédiat. Nous vous contactons lorsqu\'une mission correspondante démarre.', en: 'We are building our senior bench. This is not an immediate hiring announcement. We contact you when a matching mission starts.' },
    'careers.why.label': { fr: 'Pourquoi nous rejoindre', en: 'Why Join' },
    'careers.why.title': { fr: 'Un bench conçu pour l\'impact', en: 'A bench built for impact' },
    'careers.why.card1.title': { fr: 'Missions enterprise à fort impact', en: 'High-Impact Enterprise Missions' },
    'careers.why.card1.desc': { fr: 'Travaillez sur des projets complexes pour des clients majeurs dans les services financiers, les télécoms et le secteur public en Afrique & Europe.', en: 'Work on complex projects for top-tier clients across financial services, telecom, and public sector in Africa & Europe.' },
    'careers.why.card2.title': { fr: 'Modèle d\'engagement clair', en: 'Clear Engagement Model' },
    'careers.why.card2.desc': { fr: 'Choisissez votre mode : consulting, contrat ou staff augmentation. Conditions transparentes dès le premier jour.', en: 'Choose your path: consulting, contract, or staff augmentation. Transparent terms from day one.' },
    'careers.why.card3.title': { fr: 'Matching rapide', en: 'Fast Matching' },
    'careers.why.card3.desc': { fr: 'Un bench pré-qualifié signifie un onboarding rapide. Quand une mission correspond, nous agissons vite.', en: 'Pre-vetted bench means rapid onboarding. When a mission fits your profile, we move fast.' },
    'careers.tracks.label': { fr: 'Tracks d\'expertise', en: 'Expertise Tracks' },
    'careers.tracks.title': { fr: 'Choisissez votre track', en: 'Choose your track' },
    'careers.tracks.subtitle': { fr: 'Sélectionnez le domaine qui correspond à votre expertise senior.', en: 'Select the domain that best matches your senior expertise.' },
    'careers.tracks.apply': { fr: 'Postuler à ce track →', en: 'Apply to this track →' },
    'careers.track1.title': { fr: 'Senior Cybersécurité', en: 'Senior Cybersecurity' },
    'careers.track1.desc': { fr: 'Protégez les infrastructures critiques et dirigez les transformations sécurité.', en: 'Protect critical infrastructure and lead security transformations.' },
    'careers.track2.title': { fr: 'Senior Cloud Computing', en: 'Senior Cloud Computing' },
    'careers.track2.desc': { fr: 'Architecturez et opérez des plateformes cloud scalables à l\'échelle enterprise.', en: 'Architect and operate scalable cloud platforms at enterprise scale.' },
    'careers.track3.title': { fr: 'Senior Transformation Digitale', en: 'Senior Digital Transformation' },
    'careers.track3.desc': { fr: 'Pilotez la modernisation IT stratégique et le changement organisationnel.', en: 'Drive strategic IT modernization and organizational change.' },
    'careers.process.label': { fr: 'Processus', en: 'Process' },
    'careers.process.title': { fr: 'Comment ça marche', en: 'How it works' },
    'careers.step1.title': { fr: 'Soumettez votre profil', en: 'Submit your profile' },
    'careers.step1.desc': { fr: 'Remplissez le formulaire avec votre expertise, track et disponibilité.', en: 'Fill out the form with your expertise, track, and availability.' },
    'careers.step2.title': { fr: 'Screening rapide (15–30 min)', en: 'Short screening (15–30 min)' },
    'careers.step2.desc': { fr: 'Si votre profil correspond, nous planifions un bref appel.', en: 'If your profile matches, we schedule a brief call.' },
    'careers.step3.title': { fr: 'Ajouté au bench', en: 'Added to bench' },
    'careers.step3.desc': { fr: 'Vous rejoignez notre vivier de talents qualifiés. Contact quand une mission correspond.', en: 'You join our vetted talent pool. We contact you when a mission fits.' },
    'careers.process.note': { fr: 'Le temps de réponse dépend de la demande projet. Profil conservé sauf demande de suppression.', en: 'Response time depends on project demand. Profile kept unless you request deletion.' },
    'careers.form.label': { fr: 'Postuler', en: 'Apply' },
    'careers.form.title': { fr: 'Soumettez votre profil senior', en: 'Submit your senior profile' },
    'careers.form.subtitle': { fr: 'Tous les champs sont obligatoires sauf mention contraire.', en: 'All fields are required unless marked optional.' },
    'careers.form.fullName': { fr: 'Nom complet', en: 'Full Name' },
    'careers.form.email': { fr: 'Email', en: 'Email' },
    'careers.form.phone': { fr: 'Téléphone', en: 'Phone' },
    'careers.form.country': { fr: 'Pays / Fuseau horaire', en: 'Country / Timezone' },
    'careers.form.linkedin': { fr: 'URL LinkedIn', en: 'LinkedIn URL' },
    'careers.form.track': { fr: 'Track principal', en: 'Primary Track' },
    'careers.form.experience': { fr: 'Années d\'expérience', en: 'Years of Experience' },
    'careers.form.availability': { fr: 'Disponibilité', en: 'Availability' },
    'careers.form.engagement': { fr: 'Type d\'engagement', en: 'Engagement Type' },
    'careers.form.languages': { fr: 'Langues', en: 'Languages' },
    'careers.form.cvLink': { fr: 'Lien CV (Google Drive, Dropbox...)', en: 'CV Link (Google Drive, Dropbox...)' },
    'careers.form.projects': { fr: 'Top 3 projets pertinents', en: 'Top 3 Relevant Projects' },
    'careers.form.projectsHelper': { fr: 'Format : industrie + rôle + résultat/impact', en: 'Format: industry + role + outcome/impact' },
    'careers.form.certifications': { fr: 'Certifications', en: 'Certifications' },
    'careers.form.rate': { fr: 'Taux journalier souhaité', en: 'Rate Expectation (daily)' },
    'careers.form.optional': { fr: '(optionnel)', en: '(optional)' },
    'careers.form.select': { fr: 'Sélectionner...', en: 'Select...' },
    'careers.form.selectTrack': { fr: 'Sélectionner un track', en: 'Select a track' },
    'careers.form.immediately': { fr: 'Immédiatement', en: 'Immediately' },
    'careers.form.2weeks': { fr: '2 semaines', en: '2 weeks' },
    'careers.form.1month': { fr: '1 mois', en: '1 month' },
    'careers.form.2months': { fr: '2+ mois', en: '2+ months' },
    'careers.form.freelance': { fr: 'Freelance', en: 'Freelance' },
    'careers.form.fulltime': { fr: 'Temps plein', en: 'Full-time' },
    'careers.form.contract': { fr: 'Contrat', en: 'Contract' },
    'careers.form.privacy': { fr: 'Nous utilisons vos données uniquement pour le matching de talents. Profil confidentiel, jamais partagé sans consentement. Suppression sur demande.', en: 'We use your data only for talent matching. Profile kept confidential, never shared without consent. Deletion on request.' },
    'careers.form.submit': { fr: 'Soumettre mon profil →', en: 'Submit my profile →' },
    'careers.form.success.title': { fr: 'Profil reçu', en: 'Profile received' },
    'careers.form.success.desc': { fr: 'Nous vous contacterons lorsqu\'une opportunité correspondante se présentera.', en: 'We\'ll reach out when a matching opportunity starts.' },
    'careers.form.success.note': { fr: 'Vérifiez votre email pour confirmation.', en: 'Check your email for confirmation.' },
    'careers.form.error.fullName': { fr: 'Le nom complet est requis.', en: 'Full name is required.' },
    'careers.form.error.email': { fr: 'L\'email est requis.', en: 'Email is required.' },
    'careers.form.error.country': { fr: 'Le pays est requis.', en: 'Country is required.' },
    'careers.form.error.linkedin': { fr: 'L\'URL LinkedIn est requise.', en: 'LinkedIn URL is required.' },
    'careers.form.error.track': { fr: 'Sélectionnez un track.', en: 'Please select a track.' },
    'careers.form.error.experience': { fr: 'L\'expérience est requise.', en: 'Experience is required.' },
    'careers.form.error.availability': { fr: 'La disponibilité est requise.', en: 'Availability is required.' },
    'careers.form.error.engagement': { fr: 'Le type d\'engagement est requis.', en: 'Engagement type is required.' },
    'careers.form.error.languages': { fr: 'Sélectionnez au moins une langue.', en: 'Select at least one language.' },
    'careers.form.error.cvLink': { fr: 'Le lien CV est requis.', en: 'CV link is required.' },
    'careers.form.error.projects': { fr: 'Décrivez vos 3 projets.', en: 'Describe your top 3 projects.' },
    'careers.referral.title': { fr: 'Vous connaissez un expert senior ?', en: 'Know a senior expert?' },
    'careers.referral.desc': { fr: 'Recommandez-le au réseau de talents.', en: 'Refer them to the talent network.' },
    'careers.referral.btn': { fr: 'Partager cette page', en: 'Share this page' },
    'careers.referral.copied': { fr: 'Lien copié !', en: 'Link copied!' },

    // ═══════════════════════════════════════
    //     STAFF AUGMENTATION SUB-PAGE
    // ═══════════════════════════════════════
    'staffAug.hero.title1': { fr: 'Renforcez votre équipe', en: 'Extend Your Team' },
    'staffAug.hero.title2': { fr: 'avec le Top 1% des talents', en: 'With Top 1% Talent' },
    'staffAug.hero.subtitle': { fr: 'Recrutez des développeurs seniors, des ingénieurs QA et des architectes depuis la Tunisie. Intégrés à votre équipe, alignés sur votre culture, dans votre fuseau horaire.', en: 'Hire Senior Developers, QA Engineers, and Architects from Tunisia. Integrated into your team, aligned with your culture, working in your timezone.' },
    'staffAug.hero.cta1': { fr: 'Trouver un talent en 48h', en: 'Find Talent in 48h' },
    'staffAug.hero.cta2': { fr: 'Comment ça marche', en: 'How it works' },

    'staffAug.roles.label': { fr: 'Profils', en: 'Profiles' },
    'staffAug.roles.title': { fr: 'Les profils que nous fournissons', en: 'Profiles We Provide' },
    'staffAug.roles.subtitle': { fr: 'Des professionnels expérimentés prêts à rejoindre vos sprints immédiatement.', en: 'Experienced professionals ready to join your sprints immediately.' },
    'staffAug.role.mobile': { fr: 'Développeurs Mobile', en: 'Mobile Devs' },
    'staffAug.role.data': { fr: 'Data Engineers', en: 'Data Engineers' },

    'staffAug.process.label': { fr: 'Notre processus', en: 'Our Process' },
    'staffAug.process.title': { fr: 'De la demande à l\'onboarding en 10 jours.', en: 'From Request to Onboarding in 10 Days.' },
    'staffAug.step1.title': { fr: 'Sourcing & Pré-qualification', en: 'Sourcing & Pre-Vetting' },
    'staffAug.step1.desc': { fr: 'Nous scannons notre vivier interne de 500+ ingénieurs. Nous menons des tests techniques (challenges de code) et des entretiens en compétences linguistiques.', en: 'We scan our internal pool of 500+ engineers. We conduct technical tests (coding challenges) and English proficiency interviews.' },
    'staffAug.step2.title': { fr: 'Entretien client', en: 'Client Interview' },
    'staffAug.step2.desc': { fr: 'Vous interviewez les candidats présélectionnés. Vous validez les compétences techniques et la compatibilité culturelle.', en: 'You interview the shortlisted candidates. You validate the hard skills and the culture fit.' },
    'staffAug.step3.title': { fr: 'Onboarding & Équipement', en: 'Onboarding & Equip' },
    'staffAug.step3.desc': { fr: 'Nous gérons les contrats, configurons les postes de travail et assurons l\'accès à vos outils Jira/Slack/Git dès le premier jour.', en: 'We handle the contracts, setup the workstations, and ensure they have access to your Jira/Slack/Git from Day 1.' },

    'staffAug.value.fast.title': { fr: 'Déploiement rapide', en: 'Fast Deployment' },
    'staffAug.value.fast.desc': { fr: 'Délai moyen de démarrage : 10-15 jours.', en: 'Average time to start is 10-15 days.' },
    'staffAug.value.scale.title': { fr: 'Montée en charge facile', en: 'Easy Scaling' },
    'staffAug.value.scale.desc': { fr: 'Augmentez ou réduisez avec un préavis de 30 jours.', en: 'Scale up or down with 30-day notice.' },
    'staffAug.value.zero.title': { fr: 'Zéro frais généraux', en: 'Zero Overhead' },
    'staffAug.value.zero.desc': { fr: 'Pas de coûts de bureau, pas de complexité RH.', en: 'No office costs, no payroll headaches.' },

    'staffAug.cta.title': { fr: 'Besoin d\'un profil spécifique ?', en: 'Need a specific profile?' },
    'staffAug.cta.subtitle': { fr: 'Remplissez notre formulaire et recevez des CVs sous 24 heures.', en: 'Fill out our talent request form and receive CVs within 24 hours.' },
    'staffAug.cta.btn': { fr: 'Demander un talent maintenant', en: 'Request Talent Now' },

    // ═══════════════════════════════════════
    //        OUTSOURCING SUB-PAGE
    // ═══════════════════════════════════════
    'outsourcing.hero.title1': { fr: 'Vous avez la vision.', en: 'You Have The Vision.' },
    'outsourcing.hero.title2': { fr: 'Nous construisons le produit.', en: 'We Build The Product.' },
    'outsourcing.hero.subtitle': { fr: 'Confiez votre projet à une équipe qui transforme les idées en logiciels d\'entreprise. Développement complet du MVP au scale avec gouvernance Agile.', en: 'Partner with a team that turns ideas into enterprise-grade software. Full-cycle development from MVP to Scale with Agile governance.' },
    'outsourcing.hero.cta': { fr: 'Lancer mon projet', en: 'Launch Project' },

    'outsourcing.method.label': { fr: 'Méthodologie', en: 'Methodology' },
    'outsourcing.method.title': { fr: 'Comment nous livrons l\'excellence', en: 'How We Deliver Excellence' },
    'outsourcing.method.subtitle': { fr: 'Notre méthodologie garantit transparence, qualité et rapidité.', en: 'Our methodology ensures transparency, quality, and speed.' },

    'outsourcing.agile.title': { fr: 'Agile / Scrum', en: 'Agile / Scrum' },
    'outsourcing.agile.desc': { fr: 'Nous travaillons en sprints de 2 semaines avec des démos régulières. Vous avez une visibilité totale sur le backlog et l\'avancement via Jira.', en: 'We work in 2-week sprints with regular demos. You have full visibility into the backlog and progress via Jira.' },
    'outsourcing.qa.title': { fr: 'Assurance Qualité', en: 'Quality Assurance' },
    'outsourcing.qa.desc': { fr: 'Tests automatisés (CI/CD), revues de code et ingénieurs QA dédiés sont inclus dans chaque projet.', en: 'Automated testing (CI/CD), code reviews, and dedicated QA engineers are standard in every project.' },
    'outsourcing.archi.title': { fr: 'Architecture scalable', en: 'Scalable Architecture' },
    'outsourcing.archi.desc': { fr: 'Nous construisons pour le futur avec des patterns Microservices, Serverless et Cloud-Native (AWS/Azure).', en: 'We build with the future in mind using Microservices, Serverless, and Cloud-Native patterns (AWS/Azure).' },

    'outsourcing.case.label': { fr: 'Étude de cas', en: 'Success Story' },
    'outsourcing.case.title': { fr: 'Construction d\'une plateforme Fintech pour l\'Afrique de l\'Ouest', en: 'Building a Fintech Platform for West Africa' },
    'outsourcing.case.desc': { fr: 'Nous avons aidé une startup à Abidjan à construire un portefeuille de paiement mobile sécurisé en seulement 4 mois.', en: 'We helped a startup in Abidjan build a secure mobile payment wallet in just 4 months.' },
    'outsourcing.case.industry': { fr: 'Industrie', en: 'Industry' },
    'outsourcing.case.timeline': { fr: 'Durée', en: 'Timeline' },
    'outsourcing.case.timelineVal': { fr: '16 semaines (MVP)', en: '16 Weeks (MVP)' },
    'outsourcing.case.teamSize': { fr: 'Taille de l\'équipe', en: 'Team Size' },
    'outsourcing.case.teamSizeVal': { fr: '4 Ingénieurs + 1 Chef de projet', en: '4 Engineers + 1 PM' },
    'outsourcing.case.readMore': { fr: 'Lire l\'étude de cas', en: 'Read Case Study' },

    'outsourcing.cta.title': { fr: 'Vous avez une idée ? Construisons-la.', en: 'Got an idea? Let\'s build it.' },
    'outsourcing.cta.subtitle': { fr: 'Nous offrons des sessions de cadrage technique gratuites pour valider votre architecture et votre budget.', en: 'We offer free technical scoping sessions to help you validate your architecture and budget.' },
    'outsourcing.cta.btn': { fr: 'Estimer mon projet', en: 'Estimate My Project' },

    // ═══════════════════════════════════════
    //        CONSULTING SUB-PAGE
    // ═══════════════════════════════════════
    'consulting.hero.title1': { fr: 'Préparez votre', en: 'Future-Proof Your' },
    'consulting.hero.title2': { fr: 'technologie pour le futur.', en: 'Technology.' },
    'consulting.hero.subtitle': { fr: 'Nous alignons votre stratégie IT avec vos objectifs business. Transformation Cloud, Architecture Data et Audits Cybersécurité.', en: 'We align your IT strategy with your business goals. Cloud Transformation, Data Architecture, and Cybersecurity Audits.' },
    'consulting.hero.cta': { fr: 'Réserver un audit', en: 'Book an Audit' },

    'consulting.services.label': { fr: 'Services', en: 'Services' },
    'consulting.services.title': { fr: 'Services de transformation digitale', en: 'Digital Transformation Services' },
    'consulting.services.subtitle': { fr: 'Un accompagnement expert pour vos défis techniques complexes.', en: 'Expert guidance for complex technical challenges.' },

    'consulting.strategy.title': { fr: 'Stratégie IT & Roadmap', en: 'IT Strategy & Roadmap' },
    'consulting.strategy.desc': { fr: 'Nous évaluons votre infrastructure actuelle et concevons une feuille de route technologique sur 3-5 ans pour une croissance scalable.', en: 'We assess your current infrastructure and design a 3-5 year technology roadmap that supports scalable growth.' },
    'consulting.strategy.f1': { fr: 'Analyse de l\'existant', en: 'Current State Analysis' },
    'consulting.strategy.f2': { fr: 'Sélection de fournisseurs', en: 'Vendor Selection' },

    'consulting.cloud.title': { fr: 'Migration Cloud', en: 'Cloud Migration' },
    'consulting.cloud.desc': { fr: 'Migrez du on-premise vers AWS, Azure ou Google Cloud en toute sécurité. Optimisez les coûts (FinOps) et améliorez la résilience.', en: 'Move from on-premise to AWS, Azure, or Google Cloud securely. Optimize costs (FinOps) and improve resilience.' },
    'consulting.cloud.f1': { fr: 'Lift & Shift', en: 'Lift & Shift' },
    'consulting.cloud.f2': { fr: 'Refactoring Cloud-Native', en: 'Cloud-Native Refactoring' },

    'consulting.security.title': { fr: 'Sécurité & Conformité', en: 'Security & Compliance' },
    'consulting.security.desc': { fr: 'Identifiez les vulnérabilités avant les hackers. Nous réalisons des tests d\'intrusion et assurons la conformité RGPD/ISO.', en: 'Identify vulnerabilities before hackers do. We conduct penetration testing and ensure GDPR/ISO compliance.' },
    'consulting.security.f1': { fr: 'Tests d\'intrusion', en: 'Pentesting' },
    'consulting.security.f2': { fr: 'Plan de reprise d\'activité', en: 'Disaster Recovery Plan' },

    'consulting.cta.title': { fr: 'Besoin d\'un regard extérieur ?', en: 'Need an external perspective?' },
    'consulting.cta.subtitle': { fr: 'Nos consultants ont plus de 10 ans d\'expérience dans des environnements à forts enjeux.', en: 'Our consultants have 10+ years of experience in high-stakes environments.' },
    'consulting.cta.btn': { fr: 'Parler à un consultant', en: 'Talk to a Consultant' },

    // ═══════════════════════════════════════
    //         TRAINING SUB-PAGE
    // ═══════════════════════════════════════
    'training.hero.title1': { fr: 'Formez vos équipes', en: 'Upskill Your Team' },
    'training.hero.title2': { fr: 'pour le futur.', en: 'For The Future.' },
    'training.hero.subtitle': { fr: 'Formations pratiques et appliquées en Data Science, React, DevOps et plus. Personnalisées pour les équipes corporate ou les profils ambitieux.', en: 'Practical, hands-on training in Data Science, React, DevOps, and more. Customized for corporate teams or ambitious individuals.' },
    'training.hero.cta': { fr: 'Obtenir le programme', en: 'Get Training Outline' },

    'training.courses.label': { fr: 'Academy', en: 'Academy' },
    'training.courses.title': { fr: 'Formations populaires', en: 'Popular Tracks' },
    'training.courses.subtitle': { fr: 'Conçues par des experts de l\'industrie.', en: 'Designed by industry veterans.' },

    'training.course1.title': { fr: 'Bootcamp Data Science', en: 'Data Science Bootcamp' },
    'training.course1.desc': { fr: 'Maîtrisez Python, Pandas, Scikit-Learn et les bases du Deep Learning en 12 semaines.', en: 'Master Python, Pandas, Scikit-Learn, and Deep Learning basics in 12 weeks.' },
    'training.course1.tag1': { fr: 'Temps partiel', en: 'Part-time' },
    'training.course1.tag2': { fr: 'À distance', en: 'Remote' },

    'training.course2.title': { fr: 'Fullstack JS (React/Node)', en: 'Fullstack JS (React/Node)' },
    'training.course2.desc': { fr: 'Créez des applications web scalables de zéro. Hooks, Context API, Express, MongoDB.', en: 'Build scalable web apps from scratch. Hooks, Context API, Express, MongoDB.' },
    'training.course2.tag1': { fr: 'Intensif', en: 'Intensive' },
    'training.course2.tag2': { fr: 'En présentiel', en: 'On-site' },

    'training.course3.title': { fr: 'Upskilling Corporate', en: 'Corporate Upskilling' },
    'training.course3.desc': { fr: 'Ateliers sur-mesure pour vos équipes. Clean Code, TDD, pratiques Agile.', en: 'Tailored workshops for your engineering team. Clean Code, TDD, Agile practices.' },
    'training.course3.tag1': { fr: 'Sur-mesure', en: 'Custom' },
    'training.course3.tag2': { fr: 'Hybride', en: 'Hybrid' },

    'training.cta.title': { fr: 'Investissez dans la connaissance.', en: 'Invest in knowledge.' },
    'training.cta.subtitle': { fr: 'Téléchargez notre catalogue 2026 mis à jour.', en: 'Download our updated 2026 catalog.' },
    'training.cta.btn': { fr: 'Télécharger le catalogue', en: 'Download Catalog' },

    // ═══════════════════════════════════════
    //         PRIVACY POLICY PAGE
    // ═══════════════════════════════════════
    'privacy.title': { fr: 'Politique de confidentialité', en: 'Privacy Policy' },
    'privacy.lastUpdate': { fr: 'Dernière mise à jour', en: 'Last updated' },
    'privacy.intro': { fr: 'Chez TunCoTalents, nous prenons la protection de vos données personnelles très au sérieux. Cette politique décrit comment nous collectons, utilisons et protégeons vos informations.', en: 'At TunCoTalents, we take the protection of your personal data very seriously. This policy describes how we collect, use, and protect your information.' },

    'privacy.s1.title': { fr: '1. Données collectées', en: '1. Data We Collect' },
    'privacy.s1.desc': { fr: 'Nous collectons les informations que vous nous fournissez directement : nom, email, numéro de téléphone, nom d\'entreprise, et messages via notre formulaire de contact. Nous collectons également des données techniques automatiquement : adresse IP, type de navigateur, pages visitées et durée de visite.', en: 'We collect information you provide directly: name, email, phone number, company name, and messages through our contact form. We also automatically collect technical data: IP address, browser type, pages visited, and visit duration.' },

    'privacy.s2.title': { fr: '2. Utilisation des données', en: '2. How We Use Your Data' },
    'privacy.s2.desc': { fr: 'Vos données sont utilisées pour : répondre à vos demandes de contact, vous fournir nos services IT, améliorer notre site web et nos services, vous envoyer des informations pertinentes (avec votre consentement), et respecter nos obligations légales.', en: 'Your data is used to: respond to your contact requests, provide our IT services, improve our website and services, send you relevant information (with your consent), and comply with legal obligations.' },

    'privacy.s3.title': { fr: '3. Protection des données', en: '3. Data Protection' },
    'privacy.s3.desc': { fr: 'Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, modification, divulgation ou destruction. Nos systèmes sont hébergés sur des serveurs sécurisés conformes aux normes industrielles.', en: 'We implement appropriate technical and organizational security measures to protect your data against unauthorized access, modification, disclosure, or destruction. Our systems are hosted on secure servers compliant with industry standards.' },

    'privacy.s4.title': { fr: '4. Partage des données', en: '4. Data Sharing' },
    'privacy.s4.desc': { fr: 'Nous ne vendons jamais vos données personnelles. Nous pouvons partager vos informations avec des prestataires de confiance qui nous aident à opérer notre site (hébergement, analytics), dans le cadre d\'obligations légales, ou avec votre consentement explicite.', en: 'We never sell your personal data. We may share your information with trusted service providers who help us operate our website (hosting, analytics), in the context of legal obligations, or with your explicit consent.' },

    'privacy.s5.title': { fr: '5. Vos droits', en: '5. Your Rights' },
    'privacy.s5.desc': { fr: 'Conformément au RGPD, vous disposez des droits suivants : accès à vos données, rectification, suppression, opposition au traitement, portabilité des données, et retrait du consentement. Pour exercer ces droits, contactez-nous à contact@smartways-innovation.com ou direction@groupe-atuajunior.com.', en: 'Under the GDPR, you have the following rights: access to your data, rectification, deletion, objection to processing, data portability, and withdrawal of consent. To exercise these rights, contact us at contact@smartways-innovation.com or direction@groupe-atuajunior.com.' },

    'privacy.s6.title': { fr: '6. Cookies', en: '6. Cookies' },
    'privacy.s6.desc': { fr: 'Notre site utilise des cookies essentiels pour son fonctionnement et des cookies analytiques pour comprendre comment vous utilisez notre site. Vous pouvez gérer vos préférences de cookies via les paramètres de votre navigateur.', en: 'Our site uses essential cookies for its operation and analytical cookies to understand how you use our site. You can manage your cookie preferences through your browser settings.' },

    'privacy.s7.title': { fr: '7. Contact', en: '7. Contact' },
    'privacy.s7.desc': { fr: 'Pour toute question relative à cette politique, vous pouvez nous contacter à : contact@smartways-innovation.com / direction@groupe-atuajunior.com ou via notre formulaire de contact.', en: 'For any questions regarding this policy, you can contact us at: contact@smartways-innovation.com / direction@groupe-atuajunior.com or through our contact form.' },

    // ═══════════════════════════════════════
    //         TERMS & CONDITIONS PAGE
    // ═══════════════════════════════════════
    'terms.title': { fr: 'Conditions Générales d\'Utilisation', en: 'Terms & Conditions' },
    'terms.lastUpdate': { fr: 'Dernière mise à jour', en: 'Last updated' },
    'terms.intro': { fr: 'Les présentes conditions générales régissent votre utilisation du site web TunCoTalents et des services associés. En accédant à notre site, vous acceptez ces conditions dans leur intégralité.', en: 'These terms and conditions govern your use of the TunCoTalents website and associated services. By accessing our site, you agree to these terms in their entirety.' },

    'terms.s1.title': { fr: '1. Services', en: '1. Services' },
    'terms.s1.desc': { fr: 'TunCoTalents fournit des services IT incluant le Staff Augmentation, le Delivery & Outsourcing, le Consulting Digital et la Formation. Les détails spécifiques de chaque engagement sont définis dans des contrats individuels entre TunCoTalents et le client.', en: 'TunCoTalents provides IT services including Staff Augmentation, Managed Delivery & Outsourcing, Digital Consulting, and Training. Specific details of each engagement are defined in individual contracts between TunCoTalents and the client.' },

    'terms.s2.title': { fr: '2. Propriété intellectuelle', en: '2. Intellectual Property' },
    'terms.s2.desc': { fr: 'Tout le contenu présent sur ce site (textes, images, logos, design) est la propriété de TunCoTalents et est protégé par les lois sur la propriété intellectuelle. Toute reproduction sans autorisation préalable est interdite.', en: 'All content on this site (texts, images, logos, design) is the property of TunCoTalents and is protected by intellectual property laws. Any reproduction without prior authorization is prohibited.' },

    'terms.s3.title': { fr: '3. Confidentialité', en: '3. Confidentiality' },
    'terms.s3.desc': { fr: 'TunCoTalents s\'engage à protéger les informations confidentielles de ses clients. Tous nos collaborateurs sont soumis à des accords de non-divulgation (NDA). La propriété du code source développé pour le client est transférée au client conformément au contrat.', en: 'TunCoTalents is committed to protecting the confidential information of its clients. All our employees are subject to non-disclosure agreements (NDAs). Ownership of source code developed for the client is transferred to the client in accordance with the contract.' },

    'terms.s4.title': { fr: '4. Responsabilité', en: '4. Liability' },
    'terms.s4.desc': { fr: 'TunCoTalents s\'efforce de fournir des services de la plus haute qualité. Notre responsabilité est limitée au montant des honoraires perçus pour le service concerné. Nous ne sommes pas responsables des dommages indirects, pertes de données ou manque à gagner.', en: 'TunCoTalents strives to provide the highest quality services. Our liability is limited to the amount of fees received for the relevant service. We are not responsible for indirect damages, data loss, or loss of profits.' },

    'terms.s5.title': { fr: '5. Conditions de paiement', en: '5. Payment Terms' },
    'terms.s5.desc': { fr: 'Les conditions de paiement sont définies dans chaque contrat individuel. Sauf indication contraire, les factures sont payables dans les 30 jours suivant leur émission. Les retards de paiement peuvent entraîner des pénalités conformément à la législation en vigueur.', en: 'Payment terms are defined in each individual contract. Unless otherwise stated, invoices are payable within 30 days of issuance. Late payments may incur penalties in accordance with applicable legislation.' },

    'terms.s6.title': { fr: '6. Droit applicable', en: '6. Governing Law' },
    'terms.s6.desc': { fr: 'Les présentes conditions sont régies par le droit tunisien. Tout litige sera soumis à la compétence exclusive des tribunaux de Tunis, sauf accord contraire entre les parties.', en: 'These terms are governed by Tunisian law. Any dispute shall be submitted to the exclusive jurisdiction of the courts of Tunis, unless otherwise agreed between the parties.' },

    // ═══════════════════════════════════════
    //         BLOG ARTICLE DETAILS
    // ═══════════════════════════════════════
    'blog.back': { fr: '← Retour au blog', en: '← Back to Blog' },
    'blog.shareTitle': { fr: 'Partager cet article', en: 'Share this article' },
    'blog.relatedTitle': { fr: 'Articles similaires', en: 'Related Articles' },

    'blog.post1.p1': { fr: 'La Tunisie s\'affirme de plus en plus comme un hub technologique majeur pour l\'Afrique francophone. Avec plus de 10 000 diplômés en ingénierie chaque année, le pays offre un vivier de talents exceptionnel, combinant une formation technique de haut niveau et une maîtrise du français et de l\'anglais.', en: 'Tunisia is increasingly establishing itself as a major technology hub for Francophone Africa. With over 10,000 engineering graduates each year, the country offers an exceptional talent pool, combining high-level technical training with fluency in both French and English.' },
    'blog.post1.p2': { fr: 'La proximité géographique et culturelle avec l\'Europe (GMT+1) permet un chevauchement total des horaires de travail, éliminant les défis liés aux décalages horaires qui complexifient souvent l\'outsourcing offshore. Les équipes tunisiennes travaillent en synchronisation parfaite avec leurs homologues européens et africains.', en: 'The geographical and cultural proximity to Europe (GMT+1) allows full working hour overlap, eliminating the timezone challenges that often complicate offshore outsourcing. Tunisian teams work in perfect synchronization with their European and African counterparts.' },
    'blog.post1.p3': { fr: 'Le cadre réglementaire tunisien est également favorable, avec des incitations fiscales pour les entreprises technologiques et une législation progressive sur la protection des données alignée sur le RGPD. Ces atouts font de la Tunisie une destination de choix pour les entreprises africaines et européennes cherchant des partenaires IT de confiance.', en: 'Tunisia\'s regulatory framework is also favorable, with tax incentives for technology companies and progressive data protection legislation aligned with GDPR. These assets make Tunisia a destination of choice for African and European companies seeking trusted IT partners.' },

    'blog.post2.p1': { fr: 'Gérer des équipes distribuées à travers plusieurs fuseaux horaires est un défi majeur pour les entreprises modernes. Chez TunCoTalents, nous avons développé des pratiques éprouvées pour assurer une collaboration fluide entre nos bureaux de Tunis et Kinshasa.', en: 'Managing distributed teams across multiple timezones is a major challenge for modern companies. At TunCoTalents, we have developed proven practices to ensure smooth collaboration between our Tunis and Kinshasa offices.' },
    'blog.post2.p2': { fr: 'Les rituels quotidiens sont essentiels : stand-ups courts le matin, documentation asynchrone via Notion, communication en temps réel sur Slack, et revues de code systématiques sur GitHub. Chaque équipe dispose d\'un lead technique local qui assure la continuité et la qualité du travail.', en: 'Daily rituals are essential: short morning stand-ups, asynchronous documentation via Notion, real-time communication on Slack, and systematic code reviews on GitHub. Each team has a local tech lead who ensures work continuity and quality.' },
    'blog.post2.p3': { fr: 'La culture d\'entreprise joue un rôle crucial. Nous investissons dans des rencontres en présentiel trimestrielles, des team buildings virtuels hebdomadaires, et nous encourageons le mentorat inter-bureaux. Ces initiatives renforcent la cohésion d\'équipe et améliorent la productivité de 30% en moyenne.', en: 'Company culture plays a crucial role. We invest in quarterly in-person meetings, weekly virtual team buildings, and encourage inter-office mentoring. These initiatives strengthen team cohesion and improve productivity by an average of 30%.' },

    'blog.post3.p1': { fr: 'La zone CEMAC (Communauté Économique et Monétaire de l\'Afrique Centrale) connaît une transformation digitale rapide du secteur financier. Les régulateurs ont introduit de nouvelles directives affectant directement les opérateurs de mobile money et les fintechs.', en: 'The CEMAC zone (Central Africa Economic and Monetary Community) is experiencing rapid digital transformation in the financial sector. Regulators have introduced new guidelines directly affecting mobile money operators and fintechs.' },
    'blog.post3.p2': { fr: 'Les principales exigences incluent : la conformité KYC (Know Your Customer) renforcée, des audits de sécurité annuels obligatoires, des réserves de capital minimales pour les émetteurs de monnaie électronique, et des rapports de transaction en temps réel aux autorités de régulation.', en: 'Key requirements include: enhanced KYC (Know Your Customer) compliance, mandatory annual security audits, minimum capital reserves for electronic money issuers, and real-time transaction reporting to regulatory authorities.' },
    'blog.post3.p3': { fr: 'Pour les entreprises technologiques opérant dans cette zone, il est crucial de concevoir des systèmes conformes dès le départ. Les architectures doivent intégrer des modules de conformité robustes, des systèmes de surveillance des transactions, et des mécanismes de reporting automatisés pour répondre aux exigences réglementaires.', en: 'For technology companies operating in this zone, it is crucial to design compliant systems from the start. Architectures must integrate robust compliance modules, transaction monitoring systems, and automated reporting mechanisms to meet regulatory requirements.' },

    // ═══════════════════════════════════════
    //        CASE STUDY DETAIL PAGES
    // ═══════════════════════════════════════
    'caseDetail.back': { fr: '← Retour aux références', en: '← Back to Case Studies' },
    'caseDetail.challenge': { fr: 'Le défi', en: 'The Challenge' },
    'caseDetail.solution': { fr: 'Notre solution', en: 'Our Solution' },
    'caseDetail.results': { fr: 'Résultats', en: 'Results' },
    'caseDetail.techStack': { fr: 'Stack technique', en: 'Tech Stack' },
    'caseDetail.nextProject': { fr: 'Lancez votre projet', en: 'Start Your Project' },
    'caseDetail.nextProjectDesc': { fr: 'Inspiré par cette réalisation ? Discutons de votre projet.', en: 'Inspired by this case study? Let\'s discuss your project.' },
    'caseDetail.contactBtn': { fr: 'Nous contacter', en: 'Contact Us' },

    'case1.challenge': { fr: 'Le marché congolais avait besoin d\'une solution de paiement mobile fiable, sécurisée et accessible même sur les réseaux mobiles à faible débit. Les solutions existantes souffraient de temps d\'arrêt fréquents et d\'interfaces utilisateur complexes.', en: 'The Congolese market needed a reliable, secure mobile payment solution accessible even on low-bandwidth mobile networks. Existing solutions suffered from frequent downtime and complex user interfaces.' },
    'case1.solution': { fr: 'Nous avons développé une application mobile hybride (Flutter) avec un backend robuste (Node.js/PostgreSQL) capable de fonctionner en mode dégradé. L\'architecture microservices permet une scalabilité horizontale. L\'interface a été conçue selon les principes du design inclusif pour maximiser l\'adoption.', en: 'We developed a hybrid mobile application (Flutter) with a robust backend (Node.js/PostgreSQL) capable of operating in degraded mode. The microservices architecture enables horizontal scalability. The interface was designed following inclusive design principles to maximize adoption.' },
    'case1.results.r1': { fr: '500K+ utilisateurs actifs', en: '500K+ Active Users' },
    'case1.results.r2': { fr: '99.9% de disponibilité', en: '99.9% Uptime' },
    'case1.results.r3': { fr: '2M+ transactions/mois', en: '2M+ Transactions/Month' },
    'case1.tech': { fr: 'Flutter, Node.js, PostgreSQL, Redis, AWS, Docker, Kubernetes', en: 'Flutter, Node.js, PostgreSQL, Redis, AWS, Docker, Kubernetes' },

    'case2.challenge': { fr: 'Les entreprises de la zone OHADA utilisaient des processus RH manuels (Excel, papier) inadaptés à la complexité des réglementations locales. Le calcul de paie avec les spécificités fiscales de chaque pays prenait des jours.', en: 'Companies in the OHADA zone were using manual HR processes (Excel, paper) unsuited to the complexity of local regulations. Payroll calculation with each country\'s tax specificities took days.' },
    'case2.solution': { fr: 'Nous avons créé une plateforme SaaS multi-tenant avec des modules de paie configurables par pays, un portail employé self-service, et un système de reporting automatisé. L\'architecture a été conçue pour supporter les normes comptables OHADA et les réglementations fiscales de 6 pays.', en: 'We created a multi-tenant SaaS platform with country-configurable payroll modules, a self-service employee portal, and an automated reporting system. The architecture was designed to support OHADA accounting standards and tax regulations across 6 countries.' },
    'case2.results.r1': { fr: '120+ entreprises clientes', en: '120+ Client Companies' },
    'case2.results.r2': { fr: '85% de réduction du temps de paie', en: '85% Payroll Time Reduction' },
    'case2.results.r3': { fr: '6 pays couverts', en: '6 Countries Covered' },
    'case2.tech': { fr: 'React, Django, PostgreSQL, Celery, Azure, Terraform', en: 'React, Django, PostgreSQL, Celery, Azure, Terraform' },

    'case3.challenge': { fr: 'La supply chain en Côte d\'Ivoire manquait de transparence. Les grossistes et détaillants communiquaient par téléphone, les commandes se perdaient, et la traçabilité des produits était quasi inexistante.', en: 'The supply chain in Ivory Coast lacked transparency. Wholesalers and retailers communicated by phone, orders were lost, and product traceability was virtually non-existent.' },
    'case3.solution': { fr: 'Nous avons développé une marketplace B2B complète avec un système de commande en ligne, un suivi des livraisons en temps réel, et un tableau de bord analytique pour optimiser les stocks. L\'application mobile fonctionne en mode offline pour les zones à faible connectivité.', en: 'We developed a complete B2B marketplace with an online ordering system, real-time delivery tracking, and an analytical dashboard to optimize inventory. The mobile app works offline for low-connectivity areas.' },
    'case3.results.r1': { fr: '350+ commerces connectés', en: '350+ Connected Businesses' },
    'case3.results.r2': { fr: '40% de réduction des pertes', en: '40% Loss Reduction' },
    'case3.results.r3': { fr: '2x croissance du volume', en: '2x Volume Growth' },
    'case3.tech': { fr: 'React Native, Next.js, Node.js, MongoDB, Google Cloud, Firebase', en: 'React Native, Next.js, Node.js, MongoDB, Google Cloud, Firebase' },

    'case4.challenge': { fr: 'Une usine industrielle avait besoin de surveiller en temps réel ses équipements critiques pour prévenir les pannes et optimiser la maintenance. Le monitoring était fait manuellement avec des rondes de techniciens.', en: 'An industrial plant needed to monitor its critical equipment in real-time to prevent breakdowns and optimize maintenance. Monitoring was done manually with technician rounds.' },
    'case4.solution': { fr: 'Nous avons déployé un réseau de capteurs IoT connectés à un tableau de bord centralisé. Des algorithmes de machine learning analysent les données en temps réel pour prédire les pannes avant qu\'elles ne surviennent (maintenance prédictive).', en: 'We deployed a network of IoT sensors connected to a centralized dashboard. Machine learning algorithms analyze real-time data to predict failures before they occur (predictive maintenance).' },
    'case4.results.r1': { fr: '60% de réduction des pannes', en: '60% Breakdown Reduction' },
    'case4.results.r2': { fr: '€200K d\'économies/an', en: '€200K Savings/Year' },
    'case4.results.r3': { fr: '24/7 monitoring automatisé', en: '24/7 Automated Monitoring' },
    'case4.tech': { fr: 'Python, TensorFlow, MQTT, InfluxDB, Grafana, Raspberry Pi, AWS IoT', en: 'Python, TensorFlow, MQTT, InfluxDB, Grafana, Raspberry Pi, AWS IoT' },
};

/* ──────── Provider ──────── */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>('fr');

    useEffect(() => {
        const saved = localStorage.getItem('locale') as Locale;
        if (saved === 'fr' || saved === 'en') setLocaleState(saved);
    }, []);

    const setLocale = useCallback((newLocale: Locale) => {
        setLocaleState(newLocale);
        localStorage.setItem('locale', newLocale);
        document.documentElement.lang = newLocale;
    }, []);

    const t = useCallback((key: string): string => {
        const entry = T[key];
        if (!entry) return key;
        return entry[locale] || entry['en'] || key;
    }, [locale]);

    return (
        <I18nContext.Provider value={{ locale, setLocale, t }}>
            {children}
        </I18nContext.Provider>
    );
}

/* ──────── Hook ──────── */
export function useTranslation() {
    const ctx = useContext(I18nContext);
    if (!ctx) throw new Error('useTranslation must be used within LanguageProvider');
    return ctx;
}
