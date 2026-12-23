# lecteur-plaques

Lecteur de plaques par caméra — HTML autonome, FR/EN/RU.

## Version 2 — base de données

- L'application principale (`index.html`) enregistre chaque plaque acceptée dans une base locale IndexedDB (**version 2**), au fur et à mesure de l'enregistrement, sans attendre la fin de la séance.
- Chaque démarrage de la caméra ouvre une **session d'enregistrement** : les plaques y sont rattachées avec date, heure, horodatage ISO et confiance. Une barre indique le nombre de plaques de la session en cours.
- Une même plaque n'est pas réenregistrée dans l'intervalle réglable (30 s par défaut) pour éviter les doublons d'une même voiture à l'arrêt.
- Les anciennes plaques enregistrées par la version 1 (stockage local) sont reprises automatiquement dans la base à la première ouverture.
- `Lecteur_Plaques_DB.html` contient la même version 2.

Site : https://issatenor2023-ui.github.io/lecteur-plaques/
