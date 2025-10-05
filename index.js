document.getElementById('connexion').addEventListener('click', function(e) {
    e.preventDefault();
    const email = document.getElementById('maily').value.trim();
    const code = document.getElementById('pass').value.trim();
    const alertSection = document.getElementById('alertSection');

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const found = users.find(u => u.email === email && u.code === code);

    alertSection.style.display = 'block';
    if (found) {
        alertSection.textContent = "Connexion réussie !";
        alertSection.style.color = 'green';
        alertSection.style.background = '#e6ffe6';
      window.location.assign("accueil.html");
    } else {
        alertSection.textContent = "Erreur : Email ou code incorrect.";
        alertSection.style.color = 'red';
        alertSection.style.background = '#ffe6e6';
    }
    setTimeout(() => {
        alertSection.style.display = 'none';
    }, 3000);
});