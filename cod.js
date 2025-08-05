const links = document.querySelectorAll('.links a');

// Verifica qual link tem a mesma URL que a página atual
links.forEach(link => {
    if (link.href === window.location.href) {
        link.style.borderBottom = "2px solid blue"; // Adiciona uma barra
    }
});

