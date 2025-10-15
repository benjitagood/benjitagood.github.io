function loginToggle() {
    const btn = document.getElementById('loginBtn');
    if (btn.innerText === "Iniciar sesión") {
        btn.innerText = "Cerrar sesión";
    } else {
        btn.innerText = "Iniciar sesión";
    }
}

function showModal(message) {
    const modal = document.getElementById('customModal');
    const modalText = document.getElementById('modalText');
    modalText.innerText = message;
    modal.style.display = "block";
}

document.getElementById('closeModal').onclick = function() {
    document.getElementById('customModal').style.display = "none";
};
window.onclick = function(event) {
    const modal = document.getElementById('customModal');
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

function like(element, palabra) {
    let text = element.innerText;
    let likes = parseInt(text);
    if (isNaN(likes)) {
        likes = parseInt(text.split(' ')[0]);
    }
    likes++;
    element.innerText = likes + " me gusta";
    showModal(`Esta página dice:\n${palabra} fue marcado como me gusta`);
}

function removeDefinition() {
    const box = document.getElementById('definitionBox');
    box.remove();
}