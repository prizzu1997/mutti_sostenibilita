/**
 * SCRIPT JS - PROGETTO SOSTENIBILITÀ MUTTI
 * Gestisce le animazioni dei contatori e il tracking dei download.
 */

// Aspetta che il contenuto della pagina sia completamente caricato (DOM)
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ANIMAZIONE CONTATORI (COUNTER UP) ---
    // Selezioniamo tutti gli elementi che contengono numeri da animare
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Velocità dell'animazione (più basso = più veloce)

    // Funzione che anima un singolo contatore
    const animateCounter = (counter) => {
        // Recupera il valore finale dall'attributo data-target (convertito in numero con +)
        const target = +counter.getAttribute('data-target');
        // Recupera il valore attuale visualizzato
        const count = +counter.innerText;

        // Calcola l'incremento per ogni frame dell'animazione
        const increment = target / speed;

        // Se il valore attuale è minore del target, continua a sommare
        if (count < target) {
            // Aggiorna il testo arrotondando per eccesso
            counter.innerText = Math.ceil(count + increment);
            // Richiama la funzione dopo 10ms (crea il loop)
            setTimeout(() => animateCounter(counter), 10);
        } else {
            // Assicura che il valore finale sia esatto
            counter.innerText = target;
        }
    };

    // Utilizziamo l'Intersection Observer per avviare l'animazione solo quando visibile
    // Questa è una tecnica moderna per le performance
    const observerOptions = {
        threshold: 0.5 // L'elemento deve essere visibile al 50%
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Se l'elemento è entrato nella viewport
            if (entry.isIntersecting) {
                const counter = entry.target;
                animateCounter(counter);
                // Smetti di osservare l'elemento una volta avviata l'animazione
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    // Collega l'observer a ogni contatore
    counters.forEach(counter => {
        observer.observe(counter);
    });


    // --- 2. GESTIONE PULSANTE DOWNLOAD ---
    const downloadBtn = document.getElementById('downloadBtn');

    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // URL del Report di Sostenibilità 2024 ufficiale di Mutti
            const pdfUrl = 'https://mutti-parma.com/app/uploads/sites/7/2025/07/bilancio-di-sostenibilita-mutti-2024-1.pdf';

            // Tracciamento analitico dell'evento
            console.log("Evento tracciato: Download Report PDF - " + new Date().toISOString());

            // Avvia il download del PDF
            window.open(pdfUrl, '_blank');
        });
    }

    // --- 3. SCROLL FLUIDO PER I LINK DI NAVIGAZIONE ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Seleziona la sezione target
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Scrolla dolcemente verso la sezione
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
