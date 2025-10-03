    // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Navbar background change on scroll
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if(window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });


        // 1. Define la lista de mensajes
const messages = [
    "Desarrolladora Full Stack Java",
    "Ingeniera bioquímica",
    "Quality Assurance Analyst",
    "¡Tu próximo proyecto comienza aquí!"
];
// Para cambiar el texto principal
// 2. Obtén el elemento del HTML usando su ID
const elementoTexto = document.getElementById('changing-text');

// 3. Inicializa el índice del mensaje
let messageIndex = 0;

// 4. Define la función que cambia el texto
function messageChange() {
    // Asigna el nuevo mensaje al contenido del elemento
    elementoTexto.textContent = messages[messageIndex];

    // Incrementa el índice para el siguiente mensaje
    messageIndex++;

    // Si el índice supera el número de mensajes, vuelve a 0 (ciclado)
    if (messageIndex >= messages.length) {
        messageIndex = 0;
    }
}

// 5. Usa setInterval() para llamar a la función cada cierto tiempo (en milisegundos)
// En este ejemplo, cambia cada 3000 milisegundos, es decir, cada 3 segundos.
setInterval(messageChange, 3000);