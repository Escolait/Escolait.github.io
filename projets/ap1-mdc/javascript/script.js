const evenements = {
    1: {
        titre: "Cours hebdomadaire - Débutants",
        date: "Tous les mardis de 18h00 à 20h00",
        description: "Cours destiné aux personnes sans expérience théâtrale. Découverte des techniques de base : expression corporelle, diction, improvisation.",
        lieu: "Salle de spectacle, Maison De la Culture",
        tarif: "150€ par trimestre"
    },
    2: {
        titre: "Cours hebdomadaire - Confirmés",
        date: "Tous les jeudis de 18h00 à 20h00",
        description: "Cours pour comédiens expérimentés. Travail approfondi sur le jeu, l'interprétation et la mise en scène.",
        lieu: "Salle de spectacle, Maison De la Culture",
        tarif: "150€ par trimestre"
    },
    3: {
        titre: "Stage d'improvisation",
        date: "20 et 21 décembre 2025 - 10h00 à 17h00",
        description: "Week-end intensif d'improvisation théâtrale. Travail sur la spontanéité, l'écoute et la créativité collective.",
        lieu: "Salle de spectacle, Maison De la Culture",
        tarif: "80€ le week-end"
    },
    4: {
        titre: "Représentation publique",
        date: "15 juin 2026 à 20h00",
        description: "Spectacle de fin d'année présentant le travail de tous nos élèves. Réservation obligatoire.",
        lieu: "Théâtre municipal de Nîmes",
        tarif: "Entrée libre"
    },
    5: {
        titre: "Portes ouvertes",
        date: "5 septembre 2026 de 14h00 à 18h00",
        description: "Venez découvrir notre atelier, assister à une démonstration et rencontrer l'équipe pédagogique.",
        lieu: "Maison De la Culture",
        tarif: "Gratuit"
    }


};

function afficherDetails(id) {
    const evenement = evenements[id];
    const modal = document.getElementById('modal-details');
    
    document.getElementById('modal-titre').textContent = evenement.titre;
    document.getElementById('modal-date').innerHTML = '<strong>Date :</strong> ' + evenement.date;
    document.getElementById('modal-description').innerHTML = '<strong>Description :</strong> ' + evenement.description;
    document.getElementById('modal-lieu').innerHTML = '<strong>Lieu :</strong> ' + evenement.lieu;
    document.getElementById('modal-tarif').innerHTML = '<strong>Tarif :</strong> ' + evenement.tarif;
    
    modal.style.display = 'block';
}

function fermerModal() {
    document.getElementById('modal-details').style.display = 'none';
}

function ouvrirLightbox(imageSrc, legende) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxLegende = document.getElementById('lightbox-legende');
    
    lightboxImage.src = imageSrc;
    lightboxImage.alt = legende;
    lightboxLegende.textContent = legende;
    lightbox.style.display = 'flex';
}

function fermerLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('modal-details');
    const lightbox = document.getElementById('lightbox');
    
    if (event.target === modal) {
        modal.style.display = 'none';
    }
    
    if (event.target === lightbox) {
        lightbox.style.display = 'none';
    }











    

}

function validerInscription(event) {
    event.preventDefault();
    
    let valide = true;
    
    const nom = document.getElementById('nom').value.trim();
    if (nom === '') {
        document.getElementById('erreur-nom').textContent = 'Le nom est obligatoire';
        valide = false;
    } else {
        document.getElementById('erreur-nom').textContent = '';
    }
    
    const prenom = document.getElementById('prenom').value.trim();
    if (prenom === '') {
        document.getElementById('erreur-prenom').textContent = 'Le prénom est obligatoire';
        valide = false;
    } else {
        document.getElementById('erreur-prenom').textContent = '';
    }
    
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('erreur-email').textContent = 'Email invalide';
        valide = false;
    } else {
        document.getElementById('erreur-email').textContent = '';
    }
    
    const telephone = document.getElementById('telephone').value.trim();
    const telRegex = /^[0-9]{10}$/;
    if (!telRegex.test(telephone)) {
        document.getElementById('erreur-telephone').textContent = 'Téléphone invalide (10 chiffres)';
        valide = false;
    } else {
        document.getElementById('erreur-telephone').textContent = '';
    }
    
    const conditions = document.getElementById('conditions').checked;
    if (!conditions) {
        document.getElementById('erreur-conditions').textContent = 'Vous devez accepter les conditions';
        valide = false;
    } else {
        document.getElementById('erreur-conditions').textContent = '';
    }
    
    if (valide) {
        const confirmation = document.getElementById('message-confirmation');
        confirmation.textContent = 'Votre inscription a été enregistrée avec succès. Nous vous contacterons sous 48h.';
        confirmation.className = 'confirmation succes';
        document.getElementById('form-inscription').reset();
    }
    
    return false;





}

function validerContact(event) {
    event.preventDefault();
    
    let valide = true;
    
    const nom = document.getElementById('nom-contact').value.trim();
    if (nom === '') {
        document.getElementById('erreur-nom-contact').textContent = 'Le nom est obligatoire';
        valide = false;
    } else {
        document.getElementById('erreur-nom-contact').textContent = '';
    }
    
    const email = document.getElementById('email-contact').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('erreur-email-contact').textContent = 'Email invalide';
        valide = false;
    } else {
        document.getElementById('erreur-email-contact').textContent = '';
    }
    
    const sujet = document.getElementById('sujet').value.trim();
    if (sujet === '') {
        document.getElementById('erreur-sujet').textContent = 'Le sujet est obligatoire';
        valide = false;
    } else {
        document.getElementById('erreur-sujet').textContent = '';
    }
    
    const message = document.getElementById('message').value.trim();
    if (message === '') {
        document.getElementById('erreur-message').textContent = 'Le message est obligatoire';
        valide = false;
    } else {
        document.getElementById('erreur-message').textContent = '';
    }
    
    if (valide) {
        const confirmation = document.getElementById('message-confirmation-contact');
        confirmation.textContent = 'Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.';
        confirmation.className = 'confirmation succes';
        document.getElementById('form-contact').reset();
    }
    
    return false;
}
