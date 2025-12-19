// Função para abrir/fechar o menu no celular
function toggleMenu() {
    const navList = document.querySelector('.nav-list');
    
    // Adiciona ou remove a classe 'active' que criamos no CSS
    navList.classList.toggle('active');
}

// Dica extra: Fechar o menu quando clicar em um link
document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-list').classList.remove('active');
    });
});

// Mudar cor do header ao rolar a página
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
    } else {
        header.style.backgroundColor = 'rgba(11, 12, 16, 0.95)';
        header.style.boxShadow = 'none';
    }
});