/**
 * WEB COMPONENTS - PROGETTO SOSTENIBILITÀ MUTTI
 * Definizione di componenti riutilizzabili usando le Custom Elements API
 */

// ============================================
// 1. COMPONENTE CARD STRATEGIA GREEN
// ============================================
class GreenCard extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        // Recupera gli attributi passati al componente
        const icon = this.getAttribute('icon') || '🌱';
        const title = this.getAttribute('title') || 'Titolo';
        const description = this.getAttribute('description') || 'Descrizione';

        // Genera l'HTML del componente
        this.innerHTML = `
            <article class="card">
                <div class="icon">${icon}</div>
                <h3>${title}</h3>
                <p>${description}</p>
            </article>
        `;
    }
}

// Registra il componente con il tag <green-card>
customElements.define('green-card', GreenCard);


// ============================================
// 2. COMPONENTE TIMELINE ITEM
// ============================================
class TimelineItem extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        const year = this.getAttribute('year') || '2024';
        const title = this.getAttribute('title') || 'Titolo';
        const description = this.getAttribute('description') || 'Descrizione';

        this.innerHTML = `
            <article class="timeline-item">
                <div class="timeline-year">${year}</div>
                <h3>${title}</h3>
                <p>${description}</p>
            </article>
        `;
    }
}

customElements.define('timeline-item', TimelineItem);


// ============================================
// 3. COMPONENTE STAT COUNTER
// ============================================
class StatCounter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        const target = this.getAttribute('target') || '0';
        const label = this.getAttribute('label') || 'Metrica';
        const suffix = this.getAttribute('suffix') || '';

        this.innerHTML = `
            <div class="stat-item">
                <span class="stat-number" data-target="${target}">0</span>${suffix}
                <span class="stat-label">${label}</span>
            </div>
        `;
    }
}

customElements.define('stat-counter', StatCounter);
