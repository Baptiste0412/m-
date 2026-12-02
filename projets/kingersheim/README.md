# Kingersheim – page projet (m+ architecture urbanisme)

Projet 0810 · catégorie **Habiter** · slug `extension-kingersheim`

## Contenu du dossier

| Fichier | Rôle |
| --- | --- |
| `kingersheim.json` | Tout le contenu du projet, découpé selon les blocs du CMS du site, dans l'ordre de la page |
| `KingersheimPage.tsx` | Page de référence en React + Tailwind, qui lit `kingersheim.json` |
| `images/` | Les 12 images en WebP (1800 px max) |

Les images sont aussi accessibles en ligne, sans upload :
`https://raw.githubusercontent.com/Baptiste0412/m-/main/projets/kingersheim/images/<fichier>.webp`

Cadrage : `cover` pour les photos, `contain` (image entière sur fond #F6F3EF) pour les plans, axonométries et perspectives au trait.

## Blocs du CMS utilisés (dans l'ordre)

Header (étiquette + titre + image) → Fiche projet → Citation et introduction → Vidéo du projet → Texte « Le contexte » → Texte « Parti architectural général » → Croquis (5 axonométries) → Plans et coupe → Galerie photos → Texte « Des cadrages sur le site » → Texte « Trois estampes japonaises » (+ chiffre clé) → Texte « Une démarche environnementale » (+ chiffres clés)

## Prompt pour Figma Make

```
Ajoute le projet Kingersheim au CMS à partir du dépôt GitHub Baptiste0412/m-, dossier projets/kingersheim/ (fichier kingersheim.json).

Règles :
- Utilise uniquement les blocs qui existent déjà dans le CMS des pages projet (ceux de /projets/planetarium-du-jardin-des-sciences) : Fiche projet, Citation et introduction, Vidéo du projet, Texte (avec chiffres clés), Croquis, Plans et coupe, Galerie photos. Chaque entrée de "blocks" indique le bloc à utiliser dans son champ "block". Ne crée aucun nouveau bloc, composant ni style.
- Respecte l'ordre de "blocks". Un même bloc peut être utilisé plusieurs fois.
- Recopie les textes, légendes et chiffres clés tels quels, sans les reformuler.
- Pour les images, utilise les URL "src" du JSON et leur "caption" comme légende. "fit": "cover" pour les photos, "contain" pour les axonométries et plans (image entière, pas de recadrage).
- Le bloc « Vidéo du projet » n'a pas de vidéo : mets seulement l'image.
- Le bloc « Plans et coupe » doit afficher ses propres images (pas celles de « Croquis »).
- Étiquette de catégorie : « habiter [logements] ». Renseigne le slug, le meta title et la meta description depuis le JSON, et ajoute le projet à la page Projets avec "carte" comme carte.
- Si un champ du JSON n'a pas d'équivalent dans le CMS, ne l'invente pas : liste-le à la fin de ta réponse.

Quand c'est fait, donne-moi le lien de la page et la liste des champs non utilisés.
```
