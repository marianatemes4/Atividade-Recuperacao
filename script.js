function recado() {
    const hero = document.getElementById('hero');
    hero.style.backgroundColor = '#fd79a8';
    alert("Momentos inesquecíveis neste site! 🎓✨");
}

const form = document.getElementById('form-recado');

if(form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const nome = document.getElementById('nome').value;
        const status = document.getElementById('status-envio');
        status.innerHTML = `<p style="color: green; margin-top: 20px;">Obrigado, <strong>${nome}</strong>! Seu recado foi enviado para o mural.</p>`;
        form.reset();
    });
}

document.addEventListener('keydown', (e) => {
    if(e.key === "Enter") {
        console.log("Você pressionou Enter! Navegando pelo site?");
    }
});