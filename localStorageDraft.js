

// Persistance des données saisies : draft dans localStorage
const DRAFT_KEY = 'formulaire_draft';

function saveDraft() {
    try {
        const draft = {
            C1: document.getElementById('C1')?.value || '',
            C2: document.getElementById('C2')?.value || '',
            C3: document.getElementById('C3')?.value || '',
            C4: document.getElementById('C4')?.value || '',
            C5: document.getElementById('C5')?.value || '',
            pays: document.getElementById('lepays')?.value || '',
            // ajouter d'autres champs si nécessaire
        };
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (e) {
        console.error('Erreur saveDraft:', e);
    }
}

function restoreDraft() {
    try {
        const raw = localStorage.getItem(DRAFT_KEY);
        if (!raw) return;
        const draft = JSON.parse(raw);
        if (draft.C1 !== undefined) document.getElementById('C1').value = draft.C1;
        if (draft.C2 !== undefined) document.getElementById('C2').value = draft.C2;
        if (draft.C3 !== undefined) document.getElementById('C3').value = draft.C3;
        if (draft.C4 !== undefined) document.getElementById('C4').value = draft.C4;
        if (draft.C5 !== undefined) document.getElementById('C5').value = draft.C5;
        if (draft.pays !== undefined) document.getElementById('lepays').value = draft.pays;
        // ré-exécuter validations / calculs liés aux champs restaurés
        verifiernom();
        verifieradresse();
        verifiercodepostal();
    } catch (e) {
        console.error('Erreur restoreDraft:', e);
    }
}

// attacher sauvegarde automatique sur input/change
function bindDraftAutosave() {
    const ids = ['C1', 'C2', 'C3', 'C4', 'C5'];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', saveDraft);
        // pour le champ pays (select) on utilise 'change'
        if (id === 'C5') el.addEventListener('change', saveDraft);
    });
    const selectPays = document.getElementById('lepays');
    if (selectPays) selectPays.addEventListener('change', saveDraft);

    // supprimer le draft si l'utilisateur clique sur "Effacer" (reset du formulaire)
    const formulaire = document.forms['F'] || document.querySelector('form[name="F"]');
    if (formulaire) {
        formulaire.addEventListener('reset', function () {
            // délai pour laisser le navigateur appliquer le reset avant suppression
            setTimeout(() => localStorage.removeItem(DRAFT_KEY), 0);
        });
    }
}

// mettre à jour le draft après un enregistrement
const originalEnregistrer = enregistrer;
if (typeof originalEnregistrer === 'function') {
    document.getElementById('enregistrer').removeEventListener('click', enregistrer);
    function enregistrerAvecDraft(event) {
        originalEnregistrer(event); // conserve le comportement existant
        saveDraft(); // met à jour le draft avec les valeurs actuellement enregistrées
    }
    document.getElementById('enregistrer').addEventListener('click', enregistrerAvecDraft);
}

// initialisation au chargement
document.addEventListener('DOMContentLoaded', function () {
    restoreDraft();
    bindDraftAutosave();
});