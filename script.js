// =============================================
// KONFIGURASI TAILWIND CSS (CUSTOM THEME)
// =============================================
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#0052ff",
                "on-primary": "#ffffff",
                "primary-container": "#dbe1ff",
                "on-primary-container": "#00174b",
                secondary: "#595d71",
                "on-secondary": "#ffffff",
                "secondary-container": "#dee1f9",
                "on-secondary-container": "#161b2c",
                surface: "#faf8ff",
                "on-surface": "#1a1b21",
                "surface-variant": "#e2e2ec",
                "on-surface-variant": "#45464f",
                outline: "#757680",
                "outline-variant": "#c6c6d0",
                background: "#faf8ff",
                "on-background": "#1a1b21",
                "surface-container-low": "#f2f3ff",
                "surface-container": "#eceef9",
                "surface-container-high": "#e7e8f3",
                "surface-container-highest": "#e1e2ed"
            },
            borderRadius: {
                DEFAULT: "0.5rem",
                lg: "0.5rem",
                xl: "0.75rem",
                "2xl": "1rem",
                "3xl": "1.5rem",
                full: "9999px"
            },
            spacing: {
                "container-max": "1440px",
                unit: "8px",
                "margin-mobile": "24px",
                "section-gap": "160px",
                "margin-desktop": "80px",
                "margin-tablet": "40px",
                gutter: "32px"
            },
            fontFamily: {
                "body-md": ["Hanken Grotesk"],
                "headline-lg": ["Bricolage Grotesque"],
                "headline-sm": ["Bricolage Grotesque"],
                "display-xl": ["Bricolage Grotesque"],
                "body-lg": ["Hanken Grotesk"],
                "label-caps": ["Geist"],
                "display-xl-mobile": ["Bricolage Grotesque"]
            }
        }
    }
};

// =============================================
// INTERAKSI HALAMAN (SCROLL REVEAL & NAVBAR)
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    // --- Intersection Observer untuk animasi masuk ---
    const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-8');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section, header').forEach(el => {
        el.classList.add('transition-all', 'duration-1000', 'ease-out', 'opacity-0', 'translate-y-8');
        observer.observe(el);
    });

    // --- Efek navbar saat scroll ---
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            nav.classList.add('shadow-xl', 'bg-white/90');
            nav.classList.remove('bg-white/70');
        } else {
            nav.classList.remove('shadow-xl', 'bg-white/90');
            nav.classList.add('bg-white/70');
        }
    });
});