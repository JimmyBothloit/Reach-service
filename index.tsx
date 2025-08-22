import React, { useState, FormEvent, useEffect, useCallback } from 'react';
import { createRoot } from 'react-dom/client';

type Page = 'home' | 'mobility' | 'visas' | 'scholarships' | 'culture' | 'about' | 'contact';

const logoSrc = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAAXNSR0IArs4c6QAAAGJlWElmTU0AKgAAAAgAAgESAAMAAAABAAEAAAEaAAUAAAABAAAAbAEbAAUAAAABAAAAdAEoAAMAAAABAAIAAAITAAMAAAABAAEAAIdpAAQAAAABAAAAfAAAAAAAANQAAAAFAAAANQAAAAUAAADoAwAAYm1pYgAAAABJRU5ErkJggg==";

// --- Reusable Slider Component ---
const Slider = ({ images, autoPlayInterval = 5000 }: { images: { src: string, alt: string }[], autoPlayInterval?: number }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const goToPrevious = useCallback(() => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, images.length]);

    const goToNext = useCallback(() => {
        const isLastSlide = currentIndex === images.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, images.length]);

    useEffect(() => {
        if (autoPlayInterval > 0) {
            const timer = setTimeout(goToNext, autoPlayInterval);
            return () => clearTimeout(timer);
        }
    }, [currentIndex, goToNext, autoPlayInterval]);


    return (
        <div className="slider-container" aria-roledescription="carousel" aria-label="Galerie d'images">
            <div className="slider-content" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {images.map((image, index) => (
                    <div className="slide" key={index} aria-hidden={index !== currentIndex}>
                        <img src={image.src} alt={image.alt} />
                    </div>
                ))}
            </div>
            <button onClick={goToPrevious} className="slider-btn prev" aria-label="Image précédente">‹</button>
            <button onClick={goToNext} className="slider-btn next" aria-label="Image suivante">›</button>
        </div>
    );
};


const Header = ({ page, setPage }: { page: Page, setPage: (page: Page) => void }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems: { key: Page, label: string }[] = [
        { key: 'home', label: 'Accueil' },
        { key: 'mobility', label: 'Mobilité Internationale' },
        { key: 'culture', label: 'Culture & Éducation' },
        { key: 'about', label: 'À Propos' },
        { key: 'contact', label: 'Contact' },
    ];

    const handleNavClick = (pageKey: Page) => {
        setPage(pageKey);
        setIsMenuOpen(false); // Close menu on navigation
    };

    return (
        <header className="app-header">
            <div className="container">
                <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className="logo" aria-label="Retour à l'accueil">
                    <img src={logoSrc} alt="Reach Service Logo" />
                </a>
                <button className="hamburger-menu" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Ouvrir le menu de navigation" aria-expanded={isMenuOpen}>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <nav className={isMenuOpen ? 'open' : ''} aria-label="Navigation principale">
                    <ul className="nav-links">
                        {navItems.map(item => (
                            <li key={item.key}>
                                <button
                                    onClick={() => handleNavClick(item.key)}
                                    className={page.startsWith(item.key) ? 'active' : ''}
                                    aria-current={page.startsWith(item.key) ? 'page' : undefined}
                                >
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

const Footer = () => (
    <footer className="app-footer">
        <div className="container">
            <p>&copy; {new Date().getFullYear()} Reach Service. Tous droits réservés.</p>
            <p>Votre partenaire pour l'avenir, au-delà des frontières.</p>
        </div>
    </footer>
);

const ContestRegistrationForm = () => {
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        alert("Inscription envoyée ! Nous vous contacterons bientôt.");
    };
    return (
        <div className="form-container">
            <h3>Inscription au Concours de Dictée et d’Épellation</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="fullNameContest">Nom complet *</label>
                    <input type="text" id="fullNameContest" name="fullName" required aria-required="true" />
                </div>
                <div className="form-group">
                    <label htmlFor="firstNameContest">Prénom *</label>
                    <input type="text" id="firstNameContest" name="firstName" required aria-required="true" />
                </div>
                <div className="form-group">
                    <label htmlFor="emailContest">Adresse e-mail *</label>
                    <input type="email" id="emailContest" name="email" required aria-required="true" />
                </div>
                <div className="form-group">
                    <label htmlFor="phoneContest">Numéro de téléphone *</label>
                    <input type="tel" id="phoneContest" name="phone" required aria-required="true" />
                </div>
                <div className="form-group">
                    <label htmlFor="category">Catégorie de participation *</label>
                    <select id="category" name="category" required aria-required="true">
                        <option value="">-- Choisissez --</option>
                        <option value="eleve">Élève</option>
                        <option value="etudiant">Étudiant</option>
                        <option value="adulte">Adulte</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="establishment">Nom de l'établissement scolaire/université (si applicable)</label>
                    <input type="text" id="establishment" name="establishment" />
                </div>
                <div className="form-group">
                    <label htmlFor="locationContest">Ville / Pays de résidence *</label>
                    <input type="text" id="locationContest" name="location" required aria-required="true" />
                </div>
                <div className="form-group checkbox-group">
                    <input type="checkbox" id="termsContest" name="terms" required aria-required="true" />
                    <label htmlFor="termsContest">J'accepte les termes et conditions du concours.</label>
                </div>
                <button type="submit" className="btn btn-primary">Valider mon inscription</button>
            </form>
        </div>
    );
};

const ServiceRequestForm = () => {
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        alert("Demande envoyée ! Un conseiller vous recontactera prochainement.");
    };
    return (
        <div className="form-container">
            <h3>Démarrez votre projet de mobilité internationale</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="fullNameService">Nom complet *</label>
                    <input type="text" id="fullNameService" name="fullName" required aria-required="true" />
                </div>
                <div className="form-group">
                    <label htmlFor="emailService">Adresse e-mail *</label>
                    <input type="email" id="emailService" name="email" required aria-required="true" />
                </div>
                <div className="form-group">
                    <label htmlFor="phoneService">Numéro de téléphone *</label>
                    <input type="tel" id="phoneService" name="phone" required aria-required="true" />
                </div>
                <div className="form-group">
                    <label htmlFor="serviceType">Service souhaité *</label>
                    <select id="serviceType" name="serviceType" required aria-required="true">
                        <option value="">-- Choisissez --</option>
                        <option value="visa-travail">Visa de travail</option>
                        <option value="immigration-familiale">Immigration familiale</option>
                        <option value="residence-permanente">Résidence permanente</option>
                        <option value="recherche-bourse">Recherche de bourse d'études</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="destination">Pays de destination souhaité *</label>
                    <select id="destination" name="destination" required aria-required="true">
                        <option value="">-- Choisissez --</option>
                        <option value="canada">Canada</option>
                        <option value="australie">Australie</option>
                        <option value="france">France</option>
                        <option value="italie">Italie</option>
                        <option value="belgique">Belgique</option>
                        <option value="royaume-uni">Royaume-Uni</option>
                        <option value="etats-unis">États-Unis</option>
                        <option value="autre">Autre</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="projectDesc">Décrivez brièvement votre projet *</label>
                    <textarea id="projectDesc" name="projectDesc" required aria-required="true"></textarea>
                </div>
                <div className="form-group checkbox-group">
                    <input type="checkbox" id="termsService" name="terms" required aria-required="true" />
                    <label htmlFor="termsService">J'accepte d'être recontacté(e) par un conseiller Reach Service.</label>
                </div>
                <button type="submit" className="btn btn-primary">Envoyer ma demande</button>
            </form>
        </div>
    );
};

const HomePage = ({ setPage }: { setPage: (page: Page) => void }) => {
    const mobilityImages = [
        { src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070', alt: 'Un groupe diversifié d\'étudiants souriants sur un campus universitaire, symbolisant la réussite des études à l\'étranger.' },
        { src: 'https://images.unsplash.com/photo-1542329252-445124610126?q=80&w=2070', alt: 'Tableau d\'affichage des départs dans un aéroport international, évoquant le début d\'un grand voyage.' },
        { src: 'https://images.unsplash.com/photo-1597192264312-b83c4485356e?q=80&w=2070', alt: 'Vue panoramique sur la ville de Montréal, une destination prisée pour les études et l\'immigration.' },
    ];

    return (
        <>
            <section className="hero">
                <Slider images={mobilityImages} />
                <div className="hero-overlay">
                    <div className="container">
                        <h1>Reach Service : Votre partenaire pour l'avenir, au-delà des frontières.</h1>
                        <p>Nous ouvrons les portes du monde par la mobilité internationale et célébrons l'excellence par la culture.</p>
                        <div className="hero-cta">
                            <button onClick={() => setPage('mobility')} className="btn btn-primary">Découvrir nos services de mobilité</button>
                            <button onClick={() => setPage('culture')} className="btn btn-secondary">Participer à nos concours</button>
                        </div>
                    </div>
                </div>
            </section>

            <section id="services" className="page-section">
                <div className="container">
                    <h2 className="section-title">Nos Pôles d'Activité</h2>
                    <div className="services-grid">
                        <div className="service-card">
                            <h3>Mobilité Internationale & Études</h3>
                            <p>Concrétisez votre projet de vie à l'étranger. Nous vous accompagnons dans vos démarches de visas, d'immigration et de recherche de bourses.</p>
                            <button onClick={() => setPage('mobility')} className="btn btn-primary">En savoir plus</button>
                        </div>
                        <div className="service-card">
                            <h3>Culture & Éducation</h3>
                            <p>Maîtrisez les mots, façonnez votre avenir. Participez à notre grand concours de dictée et d'épellation et mesurez-vous aux passionnés de la langue française.</p>
                            <button onClick={() => setPage('culture')} className="btn btn-primary">S'inscrire au concours</button>
                        </div>
                    </div>
                </div>
            </section>

            <section id="why-us" className="page-section grey-bg">
                <div className="container">
                    <h2 className="section-title">Pourquoi Nous Choisir ?</h2>
                    <div className="why-us-grid">
                        <div className="why-us-item">
                            <div className="icon" aria-hidden="true">✓</div>
                            <h3>Professionnalisme</h3>
                            <p>Une expertise avérée pour des démarches complexes, menées avec rigueur et efficacité.</p>
                        </div>
                        <div className="why-us-item">
                            <div className="icon" aria-hidden="true">🤝</div>
                            <h3>Accompagnement Personnalisé</h3>
                            <p>Chaque projet est unique. Nous offrons un suivi sur-mesure, adapté à vos besoins spécifiques.</p>
                        </div>
                        <div className="why-us-item">
                            <div className="icon" aria-hidden="true">⭐</div>
                            <h3>Excellence</h3>
                            <p>Nous visons l'excellence dans nos services et dans la promotion de la culture francophone.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="testimonials" className="page-section">
                <div className="container">
                    <h2 className="section-title">Ils nous ont fait confiance</h2>
                    <div className="services-grid">
                        <div className="testimonial-card">
                            <p>Grâce à Reach Service, j'ai obtenu mon visa d'études pour le Canada en un temps record. Leur accompagnement a été précieux et rassurant !</p>
                            <p className="testimonial-author">- Marie L., Étudiante</p>
                        </div>
                        <div className="testimonial-card">
                            <p>Participer au concours de dictée était une expérience formidable. Une organisation parfaite et une ambiance incroyable. Hâte de la prochaine édition !</p>
                            <p className="testimonial-author">- Jean K., Finaliste du Concours</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

const MobilityPage = ({ setPage }: { setPage: (page: Page) => void }) => (
    <>
        <header className="page-header">
            <div className="container">
                <h1>Voyagez, étudiez, travaillez : Votre avenir commence ici.</h1>
                <p>Reach Service simplifie vos démarches de mobilité internationale. Concentrez-vous sur votre projet, nous nous occupons du reste.</p>
            </div>
        </header>
        <main className="page-section" role="main">
            <div className="container">
                <h2>Nos Services de Mobilité</h2>
                <div className="services-grid">
                    <div className="service-card">
                        <h3>Visas & Immigration</h3>
                        <p>Nous vous guidons à chaque étape pour l'obtention de votre visa de travail, d'études ou pour une résidence permanente.</p>
                        <button onClick={() => setPage('visas')} className="btn btn-secondary">Détails Visas</button>
                    </div>
                    <div className="service-card">
                        <h3>Bourses d'Études</h3>
                        <p>Accédez aux meilleures opportunités d'études à l'étranger grâce à notre service de recherche et de candidature de bourses.</p>
                        <button onClick={() => setPage('scholarships')} className="btn btn-secondary">Détails Bourses</button>
                    </div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <h3>Pays Couverts</h3>
                    <p>Nous vous accompagnons vers de nombreuses destinations.</p>
                    <div className="countries-list">
                        <span className="country-flag" title="Canada" aria-label="Canada">🇨🇦</span>
                        <span className="country-flag" title="Australie" aria-label="Australie">🇦🇺</span>
                        <span className="country-flag" title="France" aria-label="France">🇫🇷</span>
                        <span className="country-flag" title="Italie" aria-label="Italie">🇮🇹</span>
                        <span className="country-flag" title="Belgique" aria-label="Belgique">🇧🇪</span>
                        <span className="country-flag" title="Royaume-Uni" aria-label="Royaume-Uni">🇬🇧</span>
                        <span className="country-flag" title="États-Unis" aria-label="États-Unis">🇺🇸</span>
                    </div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <button onClick={() => setPage('visas')} className="btn btn-primary">Demander une consultation gratuite</button>
                </div>
            </div>
        </main>
    </>
);

const VisasPage = () => (
    <>
        <header className="page-header">
            <div className="container"><h1>Notre expertise en visas et immigration</h1></div>
        </header>
        <main className="page-section" role="main">
            <div className="container">
                <h3>Les services inclus dans notre accompagnement</h3>
                <p>Notre équipe d'experts vous assiste pour :</p>
                <ul>
                    <li>L'évaluation de votre profil et de votre éligibilité.</li>
                    <li>La constitution et la vérification de votre dossier de demande.</li>
                    <li>Le suivi de votre dossier auprès des autorités compétentes.</li>
                    <li>La préparation à l'entretien consulaire.</li>
                </ul>
                <h3>Les pays où nous vous accompagnons</h3>
                <p>Que vous visiez le Canada pour son dynamisme, la France pour sa culture ou l'Australie pour ses opportunités, nous sommes à vos côtés.</p>

                <ServiceRequestForm />
            </div>
        </main>
    </>
);

const ScholarshipsPage = () => (
    <>
        <header className="page-header">
            <div className="container"><h1>Obtenez une bourse pour vos études à l'étranger</h1></div>
        </header>
        <main className="page-section" role="main">
            <div className="container">
                <h3>Comment nous vous aidons à obtenir une bourse ?</h3>
                <p>Notre connaissance approfondie des systèmes éducatifs internationaux nous permet de vous orienter vers les bourses les plus adaptées à votre profil académique et à votre projet d'études.</p>
                <h3>Notre processus en 4 étapes</h3>
                <ol>
                    <li>Analyse de votre projet d'études et de votre parcours.</li>
                    <li>Identification des bourses d'études correspondantes.</li>
                    <li>Aide à la préparation de vos dossiers de candidature (lettre de motivation, CV).</li>
                    <li>Suivi des candidatures et communication avec les établissements.</li>
                </ol>

                <ServiceRequestForm />
            </div>
        </main>
    </>
);

const CulturePage = () => {
    const cultureImages = [
        { src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1971', alt: 'Gros plan sur une personne écrivant à la main dans un journal, représentant l\'art de l\'écriture.' },
        { src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2070', alt: 'L\'intérieur d\'une bibliothèque majestueuse avec des étagères remplies de livres, symbole de connaissance et de culture.' },
        { src: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1974', alt: 'Une pile de livres anciens, évoquant l\'amour de la littérature et de la langue française.' },
    ];
    return (
        <>
            <header className="page-header">
                <div className="container">
                    <h1>Célébrons la richesse de la langue française.</h1>
                    <p>Participez à la nouvelle édition de notre Concours de Dictée & d'Épellation.</p>
                </div>
            </header>
            <main className="page-section" role="main">
                <div className="container">
                    <div className="culture-content-grid">
                        <div className="culture-text">
                            <h2>Thème : "La maîtrise des mots, une clé pour l’avenir"</h2>
                            <p>Ce concours vise à promouvoir l'excellence en langue française, à encourager la lecture et à créer une saine émulation intellectuelle parmi les jeunes et les adultes. C'est une plateforme unique pour valoriser les compétences linguistiques et célébrer notre héritage culturel commun.</p>
                            <h3>Comment participer ?</h3>
                            <ol>
                                <li><strong>Remplissez le formulaire :</strong> L'inscription est simple, rapide et se fait directement sur cette page.</li>
                                <li><strong>Préparez-vous :</strong> Revoyez vos classiques et entraînez-vous pour le grand jour.</li>
                                <li><strong>Participez et gagnez :</strong> Venez montrer votre talent et tentez de remporter l'un des nombreux prix !</li>
                            </ol>
                            <div style={{ textAlign: 'center', margin: '2rem 0' }}>
                                <a href="#inscription-concours" className="btn btn-primary">Je m'inscris au concours !</a>
                            </div>
                        </div>
                         <div className="culture-slider">
                           <Slider images={cultureImages} />
                        </div>
                    </div>
                    <div id="inscription-concours">
                        <ContestRegistrationForm />
                    </div>
                </div>
            </main>
        </>
    );
}

const AboutPage = () => (
    <>
        <header className="page-header">
            <div className="container"><h1>À propos de Reach Service</h1></div>
        </header>
        <main className="page-section" role="main">
            <div className="container">
                <h3>Notre Mission</h3>
                <p>Reach Service a pour mission de concrétiser les projets d'avenir de ses clients en levant les barrières géographiques et culturelles. Nous agissons comme un pont, facilitant la mobilité internationale pour les études et le travail, tout en promouvant l'excellence de la langue française comme vecteur d'opportunités.</p>

                <h3>Nos Valeurs</h3>
                <ul>
                    <li><strong>Intégrité :</strong> Agir avec honnêteté et transparence dans toutes nos démarches.</li>
                    <li><strong>Accompagnement :</strong> Offrir un soutien personnalisé et humain à chaque client.</li>
                    <li><strong>Expertise :</strong> Mettre à profit notre connaissance approfondie pour garantir le succès des projets.</li>
                    <li><strong>Passion :</strong> Célébrer la culture francophone et inspirer la prochaine génération.</li>
                    <li><strong>Ambition :</strong> Aider nos clients à viser plus haut et à atteindre leurs objectifs les plus audacieux.</li>
                </ul>
            </div>
        </main>
    </>
);

const ContactPage = () => {
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        alert("Message envoyé ! Nous vous répondrons dans les plus brefs délais.");
    };
    return (
        <>
            <header className="page-header">
                <div className="container"><h1>Contactez-nous</h1></div>
            </header>
            <main className="page-section" role="main">
                <div className="container contact-grid">
                    <div className="contact-info">
                        <h3>Nos Coordonnées</h3>
                        <p>Une question ? Une demande d'information ? N'hésitez pas à nous contacter.</p>
                        <ul>
                            <li><strong>Email:</strong> contact@reach-service.com</li>
                            <li><strong>Téléphone:</strong> +243 812 345 678</li>
                            <li><strong>Adresse:</strong> 24 novembre, Lingwala (réf : club dentaire) en diagonal de la Cathédrale Notre-Dame du Congo, Kinshasa, RDC</li>
                        </ul>
                    </div>
                    <div className="form-container">
                        <h3>Formulaire de contact général</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="nameContact">Nom</label>
                                <input type="text" id="nameContact" required aria-required="true" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="emailContact">Email</label>
                                <input type="email" id="emailContact" required aria-required="true" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="messageContact">Votre message</label>
                                <textarea id="messageContact" rows={4} required aria-required="true"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">Envoyer le message</button>
                        </form>
                    </div>
                </div>
            </main>
        </>
    );
};

const App = () => {
    const [page, setPage] = useState<Page>('home');

    useEffect(() => {
        // Scroll to top on page change
        window.scrollTo(0, 0);
    }, [page]);

    const renderPage = () => {
        switch (page) {
            case 'home':
                return <HomePage setPage={setPage} />;
            case 'mobility':
            case 'visas':
            case 'scholarships':
                if (page === 'visas') return <VisasPage />;
                if (page === 'scholarships') return <ScholarshipsPage />;
                return <MobilityPage setPage={setPage} />;
            case 'culture':
                return <CulturePage />;
            case 'about':
                return <AboutPage />;
            case 'contact':
                return <ContactPage />;
            default:
                return <HomePage setPage={setPage} />;
        }
    };

    return (
        <>
            <Header page={page} setPage={setPage} />
            {renderPage()}
            <Footer />
        </>
    );
};

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(<React.StrictMode><App /></React.StrictMode>);
}