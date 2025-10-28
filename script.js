document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.accordion-button');

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Encuentra el contenido asociado a este botón
            const content = this.nextElementSibling;
            
            // Alternar la clase 'active' en el botón
            this.classList.toggle('active');
            
            // Alternar la clase 'open' en el contenido para animar el despliegue
            if (content.classList.contains('open')) {
                content.classList.remove('open');
                content.style.maxHeight = 0;
            } else {
                // Cerrar todos los demás contenidos antes de abrir el actual (opcional, para mantener uno abierto)
                document.querySelectorAll('.accordion-content.open').forEach(openContent => {
                    openContent.classList.remove('open');
                    openContent.style.maxHeight = 0;
                    openContent.previousElementSibling.classList.remove('active');
                });

                // Abrir el contenido actual
                content.classList.add('open');
                // Seteamos max-height al scrollHeight para que la transición CSS funcione suavemente
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // Asegurarse de que el contenido inicial (Cigarrería) esté abierto y mida correctamente
    const initialContent = document.querySelector('.accordion-content.open');
    if (initialContent) {
        initialContent.style.maxHeight = initialContent.scrollHeight + "px";
    }
});
