function loadComponent(file, elementId) {
    fetch('footer.html?v=1.0.0')
        .then(response => response.text())
        .then(data => {
            document.getElementById(elementId).innerHTML = data;
        })
        .catch(error => console.error('Error loading component:', error));
}

loadComponent('/pages/header.html', 'header-container');
loadComponent('/pages/footer.html', 'footer-container');
