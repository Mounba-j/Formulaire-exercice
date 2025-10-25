/*fonction pour ajouter un nouveau pays dans la liste d'option*/

function Myfonction() {
    const ajoutPays = document.getElementById('C5').value;
    if (!ajoutPays) return; // rien si champ vide
    const lepays = document.getElementById('lepays');
    const newOp = document.createElement('option');
    newOp.textContent = ajoutPays;
    newOp.value = ajoutPays;
    lepays.appendChild(newOp);
}
Myfonction();

//fonction pour verifier le nom et prenom

function verifiernom() {
    const nom = document.getElementById('C1');
    const nomValue = nom.value;
    nom.style.backgroundColor = "white";
    const erreurNom=document.getElementById('erreurNom');
    erreurNom.textContent="Le nom et prénom doivent contenir entre 8 et 20 caractères";
    erreurNom.style.display="none";
    if (nomValue.length < 8 || nomValue.length > 20) {
        erreurNom.style.display="block";
        erreurNom.style.color="red";
        // alert("Le nom et prénom doivent contenir entre 8 et 20 caractères.");
        if (nomValue.length === 0) {
            nom.style.backgroundColor = "red";
            erreurNom.textContent="Veuillez saisir votre nom et prénom !";
            erreurNom.style.color="red"
            // alerte("Le champ nom ne peut pas être vide.");
         }

    }   
}

document.getElementById('C1').addEventListener('blur', verifiernom);

//fonction gerer les erreurs adress
function verifieradresse() {
    const adresse = document.getElementById('C2');
    const adresseValue = adresse.value;
    adresse.style.backgroundColor = "white";

//premier cas d'erreur si l'adress est courte
    const erreurAdresse=document.getElementById('erreurAdresse2');
    erreurAdresse.textContent="L'adresse doit contenir au moins 20 caractères";
    erreurAdresse.style.display="none";

//deusième cas d'erreur si l'adress n'est pas saisie 
    // const erreurAdresse2=document.getElementById('erreurAdresse2');
    // erreurAdresse2.textContent="Veuillez saisir une adresse!";
    // erreurAdresse2.style.display="none";

//conditions
    if (adresseValue.length < 20 ) {
      
         erreurAdresse.style.display="block";
        erreurAdresse.style.color="red";
        
        // alert("L'adresse doit contenir au moins 20 caractères.");    
        if (adresseValue.length === 0) {
            adresse.style.backgroundColor = "red";
          erreurAdresse.textContent="Veuillez saisir une adresse!";
          erreurAdresse.style.color="red";
        }
    } 
}

document.getElementById('C2').addEventListener('blur', verifieradresse);


function verifiercodepostal() {
    const codepostal = document.getElementById('C3');
    codepostal.style.backgroundColor = "white";
    const codepostalValue = codepostal.value.trim();
    const localite = document.getElementById('C4');
    const erreurPostal = document.getElementById('erreurPostal');
    erreurPostal.style.display = "none";

    if (codepostalValue === '') {
        codepostal.style.backgroundColor = "red";
        erreurPostal.textContent = "Veuillez saisir un code postal!";
        erreurPostal.style.display = "block";
        erreurPostal.style.color = "red";
        localite.value = "";
        return;
    }

    const codePostalNum = parseInt(codepostalValue, 10);
    if (!Number.isFinite(codePostalNum)) {
        codepostal.style.backgroundColor = "red";
        erreurPostal.textContent = "Le code postal doit être un nombre.";
        erreurPostal.style.display = "block";
        erreurPostal.style.color = "red";
        localite.value = "";
        return;
    }

    if (codePostalNum === 3000) {
        localite.value = "ville1";
        erreurPostal.style.display = "none";
    } else if (codePostalNum === 4000) {
        localite.value = "ville2";
        erreurPostal.style.display = "none";
    } else {
        codepostal.style.backgroundColor = "red";
        erreurPostal.textContent = "Le code ne correspond pas!";
        erreurPostal.style.display = "block";
        erreurPostal.style.color = "red";
        localite.value = "";
    }
}

document.getElementById('C3').addEventListener('blur', verifiercodepostal);



afficher();
function afficher() {
    const bouton = document.getElementById('verif');   
    bouton.addEventListener('click', function() {
        const nom = document.getElementById('C1').value;
        const adresse = document.getElementById('C2').value;
        const codepostal = document.getElementById('C3').value;
        const localite = document.getElementById('C4').value;
        const pays = document.getElementById('lepays').value;

       
        if (nom === "" || adresse === "" || codepostal === "" || localite === "" || pays === "") {
            alert("Veuillez remplir tous les champs du formulaire avant de soumettre.");
            return;
        }       
        if (document.getElementById('erreurNom').style.display === "block" || document.getElementById('erreurAdresse2').style.display === "block") {
            alert("Veuillez corriger les erreurs dans le formulaire avant de soumettre." + document.getElementById('erreurNom').textContent + document.getElementById('erreurAdresse2').textContent);
            return;
        }

        alert("Nom: " + nom + "\nAdresse: " + adresse + "\nCode Postal: " + codepostal + "\nLocalité: " + localite + "\nPays: " + pays);
    });
}


function forme() {
  const formulaire =
    document.forms["F"] || document.querySelector('form[name="F"]');
  if (!formulaire) return;
  formulaire.addEventListener("submit", function (event) {
    event.preventDefault(); // Empêche l'envoi du formulaire
    // logique de validation déjà gérée ailleurs
  });
}

// Enregistrer les données valides dans localStorage
function enregistrer(event) {
  if (event && typeof event.preventDefault === "function")
    event.preventDefault();

  // relancer les validations pour mettre à jour les messages d'erreur
  verifiernom();
  verifieradresse();
  verifiercodepostal();

  const nom = document.getElementById("C1").value.trim();
  const adresse = document.getElementById("C2").value.trim();
  const codepostal = document.getElementById("C3").value.trim();
  const localite = document.getElementById("C4").value.trim();
  const pays = document.getElementById("lepays").value;

  const errNomVisible =
    document.getElementById("erreurNom").style.display === "block";
  const errAdrVisible =
    document.getElementById("erreurAdresse2").style.display === "block";
  const errPostalVisible =
    document.getElementById("erreurPostal").style.display === "block";

  if (!nom || !adresse || !codepostal || !localite || !pays) {
    alert(
      "Veuillez remplir tous les champs du formulaire avant d'enregistrer."
    );
    return;
  }

  if (errNomVisible || errAdrVisible || errPostalVisible) {
    alert(
      "Veuillez corriger les erreurs dans le formulaire avant d'enregistrer."
    );
    return;
  }
  //enregistrement des données dans le localStorage.
  const enregistrement = {
    nom,
    adresse,
    codepostal,
    localite,
    pays,
    sauvegardeLe: new Date().toISOString(),
  };

  const cle = "formulaire_clients";
  const existant = JSON.parse(localStorage.getItem(cle) || "[]");
  existant.push(enregistrement);
  localStorage.setItem(cle, JSON.stringify(existant));

  // LOG pour vérifier en console
  console.log("Enregistrement sauvegardé :", enregistrement);
  console.log(
    "Contenu localStorage (" + cle + "):",
    JSON.parse(localStorage.getItem(cle))
  );

  alert("Données enregistrées avec succès dans le localStorage.");
}

document.getElementById("enregistrer").addEventListener("click", enregistrer);

