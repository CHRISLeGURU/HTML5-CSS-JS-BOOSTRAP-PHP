// Données des articles
const articles = [
    {
        title: "Introduction au JavaScript",
        desc: "Découvrez les bases du langage JavaScript et ses usages en développement web.",
        tags: ["JavaScript", "Débutant", "Web"]
    },
    {
        title: "CSS Avancé : Flexbox et Grid",
        desc: "Maîtrisez la mise en page moderne avec Flexbox et CSS Grid.",
        tags: ["CSS", "Web", "Avancé"]
    },
    {
        title: "Créer une API REST avec Node.js",
        desc: "Guide étape par étape pour créer une API RESTful avec Node.js et Express.",
        tags: ["Node.js", "Backend", "API"]
    },
    {
        title: "Responsive Design : Bonnes pratiques",
        desc: "Adaptez vos sites à tous les écrans grâce au responsive design.",
        tags: ["CSS", "Responsive", "Web"]
    },
    {
        title: "Découverte de React",
        desc: "Premiers pas avec la bibliothèque React pour créer des interfaces dynamiques.",
        tags: ["React", "JavaScript", "Frontend"]
    }
];

// Récupérer tous les tags uniques
const allTags = [...new Set(articles.flatMap(a => a.tags))];

const articlesList = document.getElementById('articlesList');
const searchInput = document.getElementById('searchInput');
const tagsFilter = document.getElementById('tagsFilter');

// Afficher les checkboxes de tags
function renderTagsFilter() {
    tagsFilter.innerHTML = '';
    allTags.forEach(tag => {
        const label = document.createElement('label');
        label.innerHTML = `<input type="checkbox" value="${tag}"> ${tag}`;
        tagsFilter.appendChild(label);
    });
}

// Afficher les articles filtrés
function renderArticles(filtered) {
    articlesList.innerHTML = '';
    if (filtered.length === 0) {
        articlesList.innerHTML = '<p>Aucun article trouvé.</p>';
        return;
    }
    filtered.forEach(article => {
        const div = document.createElement('div');
        div.className = 'article';
        div.innerHTML = `
            <div class="article-title">${article.title}</div>
            <div class="article-desc">${article.desc}</div>
            <div class="article-tags">
                ${article.tags.map(tag => `<span class="article-tag">${tag}</span>`).join(' ')}
            </div>
        `;
        articlesList.appendChild(div);
    });
}

// Filtrer les articles
function filterArticles() {
    const search = searchInput.value.toLowerCase();
    const checkedTags = Array.from(tagsFilter.querySelectorAll('input:checked')).map(cb => cb.value);
    let filtered = articles.filter(article => {
        const matchSearch = article.title.toLowerCase().includes(search) || article.desc.toLowerCase().includes(search);
        const matchTags = checkedTags.length === 0 || article.tags.some(tag => checkedTags.includes(tag));
        return matchSearch && matchTags;
    });
    renderArticles(filtered);
}

// Événements
searchInput.addEventListener('input', filterArticles);
tagsFilter.addEventListener('change', filterArticles);

// Initialisation
renderTagsFilter();
renderArticles(articles);
