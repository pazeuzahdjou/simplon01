 // On attend que le contenu de la page soit entièrement chargé pour exécuter le script
        document.addEventListener('DOMContentLoaded', () => {

            // --- INTERACTION 1 : Changement de couleur au clic ---
            const colorChangeBtn = document.getElementById('color-change-btn');
            const header = document.getElementById('main-header');
            let isOriginalColor = true;

            colorChangeBtn.addEventListener('click', () => {
                if (isOriginalColor) {
                    // On passe au thème "sombre"
                    header.style.backgroundColor = '#4a5568'; // gris foncé
                    header.querySelector('h1').style.color = '#f7fafc'; // blanc
                } else {
                    // On revient au thème original
                    header.style.backgroundColor = '#ffffff'; // blanc
                    header.querySelector('h1').style.color = '#92400e'; // ambre
                }
                isOriginalColor = !isOriginalColor; // On inverse l'état
            });


            // --- INTERACTION 2 : Afficher/Masquer un élément ---
            const toggleOfferBtn = document.getElementById('toggle-offer-btn');
            const dailyOffer = document.getElementById('daily-offer');

            toggleOfferBtn.addEventListener('click', () => {
                // On vérifie si l'élément est actuellement caché
                if (dailyOffer.classList.contains('hidden-element')) {
                    dailyOffer.classList.remove('hidden-element');
                    dailyOffer.classList.add('visible-element');
                    toggleOfferBtn.textContent = "Masquer l'offre du jour";
                } else {
                    dailyOffer.classList.remove('visible-element');
                    dailyOffer.classList.add('hidden-element');
                    toggleOfferBtn.textContent = "Afficher l'offre du jour";
                }
            });


            // --- INTERACTION 3 : Afficher un message de confirmation ---
            const submitBtn = document.getElementById('submit-btn');
            const feedbackMessage = document.getElementById('feedback-message');

            submitBtn.addEventListener('click', () => {
                const nameInput = document.getElementById('name').value;
                // On vérifie si le champ nom n'est pas vide
                if (nameInput.trim() === '') {
                    alert('Veuillez entrer votre nom !'); // On utilise une alerte simple pour la validation
                    return;
                }

                // On affiche le message de remerciement
                feedbackMessage.textContent = Merci, ${nameInput} ! Votre message a bien été reçu. (Ceci est une démo);
                feedbackMessage.classList.remove('hidden-element');
                feedbackMessage.classList.add('visible-element');

                // On cache le message après 5 secondes
                setTimeout(() => {
                    feedbackMessage.classList.remove('visible-element');
                    feedbackMessage.classList.add('hidden-element');
                }, 5000);
            });

        });