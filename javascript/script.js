
function loadHTML(id, url) {
    return fetch(url)
    .then(response => response.text())
    .then(data => {
        const container = document.getElementById(id);
        if (container) container.innerHTML = data;
        return container;
    })
    .catch(err => console.error(`Error cargando ${url}:`, err));
}


function initSidebar() {
    
    const toggleBtn = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const pageContent = document.getElementById('page-content');

    if (!toggleBtn || !sidebar || !pageContent) return false;

    toggleBtn.addEventListener('click', function(e) {
        sidebar.classList.toggle('active');
        pageContent.classList.toggle('active');
        e.stopPropagation();
    });

    document.addEventListener('click', function(e) {
    if (sidebar.classList.contains('active')) {
        if (!sidebar.contains(e.target) && e.target !== toggleBtn) {
            sidebar.classList.remove('active');
            pageContent.classList.remove('active');
        }
    }
    });

    const sidebarLinks = sidebar.querySelectorAll('a.nav-link');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                pageContent.classList.remove('active');
            }
        });
    });

    return true;
}

document.addEventListener('DOMContentLoaded', function() {
  
    loadHTML('sidebar-container', 'pages/sidebar.html');
    loadHTML('menu-container', 'pages/menu.html');
    loadHTML('aboutme-container', 'pages/aboutme.html');
    loadHTML('publications-container', 'pages/publications.html');
    loadHTML('contact-container', 'pages/contact.html');
    loadHTML('footer-container', 'pages/footer.html');

    const observer = new MutationObserver(() => {
        if (initSidebar()) {
            observer.disconnect(); 
        }
    });

    observer.observe(document.body, { childList: true, subtree: true });

});
