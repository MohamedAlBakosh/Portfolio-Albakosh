// Kontaktformular Feedback (Demo, kein echter Versand)
document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('contactForm');
	const feedback = document.getElementById('formFeedback');
	if (form && feedback) {
		form.addEventListener('submit', function(e) {
			e.preventDefault();
			feedback.textContent = 'Vielen Dank für deine Nachricht! (Demo: Es erfolgt kein Versand)';
			feedback.style.display = 'block';
			form.reset();
			setTimeout(() => { feedback.style.display = 'none'; }, 4000);
		});
	}
});
// GitHub-Projekte dynamisch laden und anzeigen
document.addEventListener('DOMContentLoaded', () => {
	const projectsContainer = document.getElementById('github-projects');
	if (!projectsContainer) return;

	fetch('https://api.github.com/users/MohamedAlBakosh/repos?sort=updated')
		.then(res => res.json())
		.then(repos => {
			// Nur öffentliche, keine Forks, max. 6 Projekte
			const filtered = repos.filter(r => !r.fork).slice(0, 6);
			if (filtered.length === 0) {
				projectsContainer.innerHTML = '<p>Keine öffentlichen Projekte gefunden.</p>';
				return;
			}
			projectsContainer.innerHTML = '';
			filtered.forEach(repo => {
				const card = document.createElement('div');
				card.className = 'project-card';
				card.innerHTML = `
					<div class="project-title">${repo.name}</div>
					<div class="project-desc">${repo.description ? repo.description : 'Kein Beschreibungstext vorhanden.'}</div>
					<a href="${repo.html_url}" class="btn project-link" target="_blank" rel="noopener">Zum Projekt</a>
				`;
				projectsContainer.appendChild(card);
			});
		})
		.catch(() => {
			projectsContainer.innerHTML = '<p>Fehler beim Laden der Projekte.</p>';
		});
});
