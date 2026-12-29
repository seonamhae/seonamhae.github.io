function loadComponent(file, elementId, version = '1.0.0') {
	const el = document.getElementById(elementId);
	if (!el) return;

	fetch(`${file}?v=${encodeURIComponent(version)}`)
		.then(response => {
			if (!response.ok) throw new Error(response.status);
			return response.text();
		})
		.then(data => {
			el.innerHTML = data;
		})
		.catch(error => console.error('Error loading component:', error));
}

loadComponent('/pages/header.html', 'header-container', '1.0.0');
loadComponent('/pages/footer.html', 'footer-container', '1.0.2');
