document.getElementById('formulaire').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('memail').value.trim();
    const code = document.getElementById('codepass').value.trim();
    const alertSection = document.getElementById('alertSection');

    let errors = [];
    if (!email.includes('@')) {
      alertSection=errors.push("L'email doit contenir '@'.");
        
    }
    if (!/^\d{4}$/.test(code)) {
     
       errors.push("Le mot de passe doit être exactement 4 chiffres.");
    }

    if (errors.length > 0) {
        alertSection.textContent = errors.join(' ');
        alertSection.style.color = 'red';
    } else {
        // Sauvegarde dans le localStorage
        let users = JSON.parse(localStorage.getItem('users') || '[]');
        users.push({ email, code });
        localStorage.setItem('users', JSON.stringify(users));
        alertSection.textContent = "Succès : Utilisateur enregistré  !";
        alertSection.style.color = 'green';
         document.getElementById('formulaire').reset();
         window.location.assign("index.html");
    }
  
});

