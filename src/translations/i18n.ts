import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    en: {
        translation: {
            welcome: "Welcome to the app",
            modeToggle: {
                light: "Light",
                dark: "Dark",
                system: "System",
            },
            modeLang: {
                spanish: "Spanish",
                english: "English"
            },
            header: {
                experience: "Experience",
                projects: "Projects",
                aboutMe: "About me",
                contact: "Contact",
            },
            footer: {
                copy: "© 2026 PlexoraSolutions. Almost all rights reserved",
                aboutMe: "About me",
                contact: "Contact",
            },
            hero: {
                title: [
                    "Hey, I <span class='text-orange-500'>Johnny</span>",
                    "<span class='text-orange-500'>Web Developer</span>"
                ],
                badge: "Available to work",
                paragraph: "+2 years of experience. <strong>Systems engineer and soon-to-be Ecuador content creator</strong>. I specialize in developing unique web applications.",
                links: [
                    "Contact Me",
                    "LinkedIn",
                ]
            },
            experience: {
                title: "Work experience",
                learnMore: "Learn More",
                data: [
                    {
                        date: "Currently...",
                        title: "TECHNICAL SUPPORT / QA",
                        company: "Plux",
                        description: "Responsible for ensuring the quality of the company's technological services through the identification, analysis and resolution of technical problems.",
                        link: "https://www.plux.ec/",
                    },
                    
                ]
            },
            projects: {
                title: "Projects",
                data: [
                    {
                        title: "Alpine Ecommerce UI – Modern frontend with minimalist design and optimized experience",
                        description:
                            "A project designed for small and medium-sized businesses looking to start in e-commerce without incurring high initial costs.",
                        link: "https://alpinev1.vercel.app/index.html",
                        github: "https://github.com/darki99/Alpinev1",
                        image: "/projects/x1.png",
                        tags: ["HTML5", "TAILWIND", "STRAPI", "STRIPE"],
                    },
                    {
                        title: "Shoplane – Modern Ecommerce Platform for Fashion and Accessories",
                        description:
                            "Shoplane Ecommerce is a modern online store focused on clothing and accessories, with clean design, intuitive navigation and optimized user experience.",
                        link: "https://shoplena.vercel.app/",
                        image: "/projects/shoplane.png",
                        tags: ["HTML5", "CSS"],
                    },
                    {
                        title: "PlexoraSolutionsTunes - Download Creative Common multimedia content with insert a url",
                        description:
                            "A platform to download music and videos licensed under Creative Commons using just a URL. Supports multiple formats and features a simple, intuitive interface.",
                        github: "https://github.com/PlexoraSolutionsTunes",
                        image: "/projects/bradtunes.webp",
                        tags: ["REACT", "TYPESCRIPT", "ELECTRON", "TAILWIND"],
                    }                    
                ]
            },
            aboutMe: {
                title: "About Me",
                paragraph: `
                    <p>
                        My name is <strong>Johnny Cedeño</strong>, and I started learning programming on my own when I was 17 years old. Nowadays, I work as an <strong>internal web application developer</strong> at Plexora Solutions, leading development teams within the company.
                    </p>
            
                    <p>
                        My passion is not limited to programming; I also really enjoy video games and training at the basketball. My goal is to combine these passions to become a <strong>motivational content creator</strong>, inspiring others to develop their programming skills, train, and enjoy video games, all while staying focused on their personal and professional goals.
                    </p>
            
                    <p>
                        My vision is to improve employability and access to quality content for the Hispanic community by sharing what I've learned over the years, both in the world of development and in sports and personal life.
                    </p>
                `
            },
            // More translations...
        },
    },
    es: {
        translation: {
            welcome: "Bienvenido a la aplicación",
            modeToggle: {
                light: "Claro",
                dark: "Oscuro",
                system: "Sistema",
            },
            modeLang: {
                spanish: "Español",
                english: "Inglés"
            },
            header: {
                experience: "Experiencia",
                projects: "Proyectos",
                aboutMe: "Sobre mí",
                contact: "Contacto",
            },
            footer: {
                copy: "© 2026 PlexoraSolutions. Casi todos los derechos reservados",
                aboutMe: "Sobre mí",
                contact: "Contáctame",
            },
            hero: {
                title: [
                    "Hey, soy <span class='text-orange-500'>Johnny</span>",
                    "<span class='text-orange-500'>Desarrollador Web</span>"
                ],
                badge: "Disponible para trabajar",
                paragraph: "+2 años de experiencia. <strong>Ingeniero de sistemas y próximamente creador de contenido</strong> de Ecuador. Especializado en el desarrollo de aplicaciones web únicas.",
                links: [
                    "Contáctame",
                    "LinkedIn",
                ]
            },
            experience: {
                title: "Experiencia laboral",
                learnMore: "Saber Más",
                data: [
                    {
                        date: "Actualmente...",
                        title: "SOPORTE TECNICO / QA",
                        company: "Plux",
                        description:
                            "Responsable de garantizar la calidad de servicios tecnológicos de la empresa mediante la identificación, análisis y resolución de problemas técnicos.",
                        link: "https://www.plux.ec/",
                    },
                ]
            },
            projects: {
                title: "Proyectos",
                data: [
                    {
                        title: "Alpine Ecommerce UI – Frontend moderno con diseño minimalista y experiencia optimizada",
                        description:
                            "Un proyecto diseñado para pequeñas y medianas empresas que deseen iniciar en el comercio electrónico sin incurrir en altos costos iniciales.",
                        link: "https://alpinev1.vercel.app/index.html",
                        github: "https://github.com/darki99/Alpinev1",
                        image: "/projects/x1.png",
                        tags: ["HTML5", "TAILWIND", "STRAPI", "STRIPE"],
                    },
                    {
                        title: "Shoplane – Plataforma Ecommerce moderna para moda y accesorios",
                        description:
                            "Shoplane Ecommerce es una tienda online moderna enfocada en ropa y accesorios, con diseño limpio, navegación intuitiva y experiencia optimizada para el usuario.",
                        link: "https://shoplena.vercel.app/",
                        image: "/projects/shoplane.png",
                        tags: ["HTML5", "CSS"],
                    },
                    {
                        title: "PlexoraSolutionsTunes - Descarga contenido multimedia Creative Common con insertar una url",
                        description:
                            "Plataforma para descargar música y videos con licencia Creative Commons a partir de una URL. Compatible con múltiples formatos y diseñada con una interfaz sencilla e intuitiva.",
                        github: "https://github.com/PlexoraSolutionsTunes",
                        image: "/projects/bradtunes.webp",
                        tags: ["REACT", "TYPESCRIPT", "ELECTRON", "TAILWIND"],
                    },
                ]
            },
            aboutMe: {
                title: "Sobre Mí",
                paragraph: `
                    <p>
                        Me llamo <strong>Johnny Cedeño</strong> y comencé a aprender programación por mi cuenta cuando tenía 17 años. Hoy en día, estoy trabajando como <strong>desarrollador de aplicaciones web internas</strong> en Plexora Solutions, liderando equipos de desarrollo dentro de la empresa.
                    </p>

                    <p>
                        Mi pasión no solo se limita a la programación, también disfruto mucho de los videojuegos y el entrenamiento en el basquetball. Mi objetivo es combinar estas pasiones para ser <strong>creador de contenido motivacional</strong>, inspirando a otros a desarrollar sus habilidades en programación, a entrenar y a disfrutar de los videojuegos, todo mientras se mantienen enfocados en sus metas personales y profesionales.
                    </p>

                    <p>
                        Mi visión es mejorar la empleabilidad y el acceso a contenido de calidad para la comunidad hispana, compartiendo lo que he aprendido en estos años, tanto en el mundo del desarrollo como en el deporte y la vida personal.
                    </p>
                `
            },
            // Más traducciones...
        },
    },
};

i18n.use(initReactI18next).init({
    resources,
    lng: "es", // Idioma por defecto
    fallbackLng: "es",
    interpolation: {
        escapeValue: false, // React ya hace el escape
    },
});

export default i18n;
