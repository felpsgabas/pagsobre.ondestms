// Modal de contato/doação
const contactBtn = document.getElementById('contact-btn');
const donateBtn = document.getElementById('donate-btn');

function createModal(title, content) {
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 1000;">
            <div style="background: white; padding: 20px; border-radius: 10px; max-width: 500px; width: 90%; text-align: center;">
                <h3>${title}</h3>
                ${content}
                <button id="close-modal" style="margin-top: 20px; padding: 10px 20px; background: #dc3545; color: white; border: none; border-radius: 5px; cursor: pointer;">Fechar</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('close-modal').addEventListener('click', () => modal.remove());
}

if (contactBtn) {
    contactBtn.addEventListener('click', () => {
        createModal('Fale Conosco', `
            <form id="contact-form">
                <input type="text" placeholder="Nome" required style="width: 100%; margin: 10px 0; padding: 10px; border: 1px solid #ccc; border-radius: 5px;">
                <input type="email" placeholder="Email" required style="width: 100%; margin: 10px 0; padding: 10px; border: 1px solid #ccc; border-radius: 5px;">
                <textarea placeholder="Mensagem" required style="width: 100%; margin: 10px 0; padding: 10px; border: 1px solid #ccc; border-radius: 5px; height: 80px;"></textarea>
                <button type="submit" style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">Enviar</button>
            </form>
        `);
        document.getElementById('contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Mensagem enviada! Entraremos em contato em breve.');
            document.querySelector('#close-modal').click();
        });
    });
}

if (donateBtn) {
    donateBtn.addEventListener('click', () => {
        createModal('Doe Agora', `
            <p>Escolha como doar:</p>
            <button onclick="alert('Redirecionando para doação online...')">Doação Online</button>
            <button onclick="alert('Pontos de coleta: Rua Exemplo, 123')">Pontos de Coleta</button>
        `);
    });
}

// Smooth scrolling para navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});