# Décisions

**But :** une page lue en 2 à 3 minutes par un recruteur. Priorité aux projets, puis au parcours.

- **Contenu :** en-tête, à propos, trois projets avec la même fiche (problème, construction, choix technique, ce que je referais autrement), parcours, compétences, contact.
- **Confidentialité :** aucun nom de client, aucun numéro de téléphone. Le projet de livres audio décrit le procédé, sans nommer d'œuvre ni de voix.
- **Style :** sombre, police Outfit, paysage de points animé. La palette se règle dans `src/config.ts`.
- **Animations :** elles illustrent les projets. Elles s'arrêtent avec un bouton et sont coupées si le visiteur a demandé moins de mouvement.
- **Technique :** Astro, aucun framework côté navigateur, polices servies par le site, aucune requête externe, aucun suivi.
- **Contact :** lien e-mail et bouton de copie, car un formulaire demanderait un serveur ou un service tiers.
- **Langues :** les textes sont dans `src/contenu/`, séparés des composants.
- **Hébergement :** OVH en production, image Docker prête pour un auto-hébergement.
