# Tolle Lege

*« Prends et lis » — les mots entendus par saint Augustin avant sa conversion.*

Application catholique installable sur téléphone (PWA) : liturgie du jour, lectures de la messe, Liturgie des heures, prières en français et en latin, chapelet interactif, Bible Crampon complète et histoire biblique.

## Installer sur Android

1. Ouvrir l'adresse de l'application dans **Chrome**.
2. Menu ⋮ → **Installer l'application** (ou « Ajouter à l'écran d'accueil »).

L'application fonctionne ensuite hors connexion : la Bible entière est enregistrée sur le téléphone, et les lectures des 14 jours suivants sont gardées en mémoire à chaque ouverture avec du réseau.

## Sources

- **Lectures et offices** : textes liturgiques © AELF, chargés depuis `api.aelf.org`.
- **Bible** : traduction du chanoine Augustin Crampon (1923), domaine public. Fichiers JSON tirés du projet libre [De Fide](https://github.com/tristinbaker/DeFide).
- **Calendrier liturgique** : calculé dans l'application (calendrier romain général et propre de France).

## Contenu

- `index.html` : l'application (HTML, CSS et JavaScript)
- `sw.js` : fonctionnement hors connexion
- `manifest.webmanifest`, `icons/` : installation
- `bible/` : un fichier par livre (73 livres)
- `xref/` : renvois entre versets (OpenBible.info, CC BY), convertis à la numérotation de la Bible Crampon
- Explications de mots : Wiktionnaire et Wikipédia en français (CC BY-SA), chargés à la demande quand on touche un mot

Les versets Matthieu 11, 7-15, Matthieu 24, 36 et Sagesse 7, 7-14, absents des fichiers De Fide, ont été complétés à partir de l'édition électronique de la Bible Crampon du projet [gnodet/epubs](https://github.com/gnodet/epubs).
