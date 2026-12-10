# Ma Commande : bon de commande pour le magasin

Application mobile (PWA) qui s'installe sur le téléphone et fonctionne **sans internet**.

1. **Commande** : la liste de tes produits, rangés par catégorie. Tu indiques la quantité avec `−` / `+` ou en la tapant (les décimales comme `2,5` sont acceptées). Sous chaque produit, le bouton **Unité ⇄ Pack** choisit si tu commandes à l'unité ou en pack. L'appli retient ton dernier choix pour la commande suivante.
2. **Récap** : la liste de ce que tu as commandé, par catégorie (ex. « 2 packs de 24 », « 6 unités »), avec le total des packs et des unités. Tu peux la **partager (WhatsApp…)**, la **copier**, l'**imprimer ou l'enregistrer en PDF**.
3. **Produits** : ajouter, modifier, supprimer ou déplacer des produits et des catégories. Pour chaque produit, tu choisis l'unité par défaut (Unité ou Pack) et, si tu veux, le nombre d'unités dans un pack. Tu peux aussi importer ta liste bloc-notes et l'exporter en `.txt`.
4. **Historique** : tes commandes terminées. Tu peux les revoir, les renvoyer ou les **reprendre** comme point de départ.

Les données restent enregistrées sur le téléphone. Pense à faire de temps en temps une « Sauvegarde complète (.json) » (Produits → Paramètres et sauvegarde).

## Écrire sa liste dans le bloc-notes

Une catégorie sur sa propre ligne, puis un produit par ligne :

```
# Boissons
Coca-Cola 33cl
Fanta Orange 33cl

# Épicerie
Sucre 1kg
```

Pour un produit vendu en pack, ajoute `(pack 24)` à la fin de la ligne, ou `(pack)` sans nombre. `- pack de 24` et `[carton 12]` marchent aussi :

```
Coca-Cola 33cl (pack 24)
Eau minérale 1,5L (pack 6)
```

Ces formats sont aussi reconnus : `[Boissons]`, `Boissons :`, `=== Boissons ===`, une catégorie en MAJUSCULES, ou `Produit ; Catégorie` sur une seule ligne. Les tirets et numéros en début de ligne (`- `, `1) `, `2. `) sont ignorés. Voir `exemple-produits.txt`.

L'import peut **ajouter** des produits à ta liste (les doublons sont ignorés) ou la **remplacer** entièrement.

## Application Android (APK)

**Lien de téléchargement, toujours à jour :**
https://github.com/afif-yassine/ma-commande/releases/latest/download/ma-commande.apk

1. Ouvre ce lien **sur le téléphone Android**. Le fichier `ma-commande.apk` se télécharge.
2. Ouvre le fichier. Android demande d'autoriser l'installation depuis Chrome (ou « Fichiers ») : accepte une fois.
3. Appuie sur **Installer**. L'icône « Ma Commande » apparaît avec les autres applis.

À chaque modification poussée sur GitHub, une nouvelle version est compilée toute seule (onglet *Actions*, puis *Releases*). Elle s'installe par-dessus l'ancienne sans perdre les données.

Côté technique : l'APK est construit avec [Capacitor](https://capacitorjs.com) (`capacitor.config.json`, dossier `android/`) par le workflow `.github/workflows/android.yml`. La clé de signature est stockée dans les secrets du dépôt (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`). Une copie reste en local dans `cle-signature-android/`, un dossier exclu de git.

Sur iPhone, une appli compilée demande un Mac et un compte développeur Apple : utilise plutôt la version web ci-dessous (« Sur l'écran d'accueil »).

## Mettre l'application web sur le téléphone

Elle doit être servie en **https** pour s'installer. Le plus simple, c'est un hébergement gratuit :

- **GitHub Pages** : mets les fichiers dans un dépôt, puis Settings → Pages → Branch `main` / dossier `/`.
- **Netlify Drop** (https://app.netlify.com/drop) : glisse le dossier dans la page.

Ouvre ensuite le lien sur le téléphone :
- **Android (Chrome)** : bouton « Installer » en haut de l'app, ou menu ⋮ → « Ajouter à l'écran d'accueil ».
- **iPhone (Safari)** : bouton Partager → « Sur l'écran d'accueil ».

Pour l'essayer sur le PC : `python -m http.server 8000` dans ce dossier, puis ouvre http://localhost:8000.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | toute l'application (interface + logique) |
| `sw.js` | fonctionnement hors ligne (penser à changer `ma-commande-v1` en `v2`… après une modification) |
| `manifest.webmanifest`, `icons/` | nom, couleurs et icônes de l'app installée |
| `exemple-produits.txt` | exemple de liste à importer |
| `android/`, `capacitor.config.json`, `package.json` | projet de l'application Android (Capacitor) |
| `.github/workflows/android.yml` | compilation automatique de l'APK sur GitHub |
