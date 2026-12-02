# Kingersheim – page projet (m+ architecture urbanisme)

Projet 0810 · catégorie **Habiter** · slug `extension-kingersheim`

## Contenu du dossier

| Fichier | Rôle |
| --- | --- |
| `kingersheim.json` | Tout le contenu du projet pour le CMS : fiche, SEO, introduction, citation, média, sections contenu et galeries, dans l'ordre de la page |
| `KingersheimPage.tsx` | Page de référence en React + Tailwind, qui lit `kingersheim.json` |
| `images/` | Les 12 images en WebP (1800 px max) |

Les images sont aussi accessibles en ligne, sans upload :
`https://raw.githubusercontent.com/Baptiste0412/m-/main/projets/kingersheim/images/<fichier>.webp`

Cadrage : `cover` pour les photos, `contain` (image entière sur fond #F6F3EF) pour les plans, axonométries et perspectives au trait.

## Prompt pour Figma Make

```
Ajoute le projet Kingersheim au CMS à partir du dépôt GitHub Baptiste0412/m-, dossier projets/kingersheim/.

Règles :
- Le contenu est dans projets/kingersheim/kingersheim.json. KingersheimPage.tsx montre la mise en page attendue, mais n'en copie pas le code : utilise uniquement les sections qui existent déjà dans le modèle de page projet (celui de /projets/batiment-demontable-et-remontable-en-ossature-bois-massif). Ne crée aucun nouveau composant ni nouveau style.
- Respecte l'ordre des sections du JSON : introduction, citation, média, puis chaque entrée de "sections" (type "content" = section contenu, type "gallery" = galerie ; réutilise le même type autant de fois que nécessaire).
- Recopie les textes tels quels, sans les reformuler ni les raccourcir.
- Pour les images, utilise les URL "src" du JSON. Respecte "fit" : "cover" pour les photos, "contain" pour les plans et axonométries.
- Renseigne le slug, la catégorie « Habiter », le meta title et la meta description depuis le JSON, et ajoute le projet à la liste de la page Projets avec "cover" comme image de carte.
- Si un champ du JSON n'a pas d'équivalent dans le modèle, ne l'invente pas : liste-le à la fin de ta réponse.

Quand c'est fait, donne-moi le lien de la page et la liste des champs non utilisés.
```
