# RIHAL SOUSS — boutique e-commerce

Boutique statique bilingue FR/AR (RTL), conçue avec HTML, CSS et JavaScript natifs. GitHub Pages sert les pages ; Google Apps Script reçoit les demandes de commande et les inscrit dans un Google Sheets privé. Le paiement est exclusivement à la livraison.

## Architecture

```text
index.html / shop.html / product.html / cart.html / checkout.html
about.html / contact.html / faq.html / privacy.html / terms.html
assets/
  css/style.css, responsive.css
  js/config.js, products.js, cart.js, checkout.js, main.js
  images/                         (ajouter ici les images officielles)
google-apps-script/Code.gs
robots.txt, sitemap.xml
```

- `products.js` contient les produits importés du catalogue RIHAL SOUSS, avec prix affichés, anciens prix, réductions, noms FR/AR, catégories et images. Les prix visibles lors de la consultation ont été repris ; ils peuvent évoluer sur la boutique source.
- `cart.js` gère le panier et son stockage local.
- `checkout.js` valide les données et n’efface le panier qu’après la confirmation du serveur.
- `config.js` contient l’URL Apps Script, le WhatsApp et le tarif indicatif.
- `Code.gs` valide de nouveau le téléphone, les références et les quantités et recalcule les prix côté serveur. Il crée un numéro de commande et traite les répétitions avec une clé anti-doublon.

## Avant toute publication

Le dossier de départ ne contenait aucun fichier image/logo en pièce jointe. Le monogramme typographique RS de l’en-tête est donc un repère provisoire, pas le logo officiel. Ajoutez le logo officiel fourni par la coopérative dans `assets/images/` et remplacez ce repère dans les en-têtes/pieds de page sans retoucher le fichier du logo.

Le catalogue visible a été repris depuis [rihalsouss.youcan.store](https://rihalsouss.youcan.store/) : prix actuels et anciens prix, catégories, noms et images affichés au moment de l’import. Les pourcentages de réduction sont calculés à partir des prix de la boutique source et arrondis à l’entier le plus proche ; ils ne sont donc pas uniformément de 10 %. Vérifiez les changements de prix et disponibilité avant publication et synchronisez les tarifs dans `products.js` et `Code.gs`. Les fiches de la boutique source ne donnaient pas toujours le format/poids dans les informations lisibles ; ces champs sont omis plutôt que supposés. Les images référencées sont celles de la boutique source.

Le numéro WhatsApp `212708173391` est déjà configuré dans `config.js`. Vérifiez les textes juridiques avec l’exploitant et complétez ses coordonnées légales avant la mise en production. Le tarif côté Apps Script (`DELIVERY_FEE_MAD`) et le tarif client (`deliveryFee`) doivent rester identiques ; les frais réels doivent être confirmés avec le client avant expédition.

Le badge « Coopérative certifiée ONSSA » est volontairement masqué tant que `onssaCertificateReference` dans `config.js` est vide. Ajoutez la référence exacte uniquement après vérification du certificat et de l’autorisation d’utiliser cette mention. Le site ne présume pas cette certification.

## Installation et configuration Google Sheets

1. Connectez-vous au compte Google de la coopérative et créez un classeur Google Sheets, par exemple **RIHAL SOUSS — Commandes**. Gardez-le privé et ne partagez jamais son contenu publiquement.
2. Dans le classeur, ouvrez **Extensions → Apps Script**. Le script lié au classeur est important : il permet au code d’identifier le bon tableur sans exposer son identifiant.
3. Remplacez le contenu de `Code.gs` par le contenu de `google-apps-script/Code.gs`, enregistrez, puis choisissez `setupSheet` dans la liste des fonctions et cliquez **Exécuter**. Autorisez l’accès au classeur. La fonction crée la feuille `Commandes`, ses en-têtes, un filtre et une liste de statuts.
4. Dans Google Sheets, seuls les collaborateurs autorisés doivent avoir accès. Le filtre de la première ligne permet de filtrer par date/statut ; utilisez les filtres de la feuille et un tableau croisé dynamique pour suivre les ventes. Les statuts disponibles sont Nouvelle, Confirmée, En préparation, Expédiée, Livrée et Annulée. La colonne technique anti-doublon est masquée.
5. Dans Apps Script, sélectionnez **Déployer → Nouveau déploiement → Application Web**. Exécutez en tant que **vous** (propriétaire du classeur) et choisissez l’accès **Toute personne** pour autoriser les commandes publiques. Déployez et copiez l’URL qui se termine par `/exec`. L’accès public permet aux visiteurs d’envoyer des commandes ; ne publiez jamais l’URL de la feuille elle-même.
6. Pour un changement ultérieur de `Code.gs`, utilisez **Déployer → Gérer les déploiements → Modifier → Nouvelle version → Déployer**. L’URL `/exec` du déploiement est normalement conservée.
7. Testez d’abord avec une commande réelle de faible montant avec l’équipe : confirmez que la ligne apparaît dans le bon tableur et que le navigateur affiche le numéro renvoyé. L’application nécessite une connexion HTTPS, en pratique GitHub Pages ou un serveur local HTTPS.

### Configuration du site

Dans `assets/js/config.js`, renseignez :

```js
appsScriptUrl: "https://script.google.com/macros/s/VOTRE_ID_DE_DEPLOIEMENT/exec",
whatsappNumber: "212708173391",
deliveryFee: 35
```

Le numéro WhatsApp s’écrit au format international, sans `+`, espaces ni tirets. Modifiez aussi `DELIVERY_FEE_MAD` dans `Code.gs` si vous changez `deliveryFee`. Les montants envoyés par le navigateur ne sont pas considérés comme fiables : Apps Script recalcule les prix du catalogue.

Une page statique ne peut pas confirmer une commande sans réponse lisible du serveur. Le site utilise `fetch` CORS et ne bascule volontairement pas en `no-cors` : une réponse opaque ne permettrait pas de prouver que la ligne a été inscrite. Si le navigateur signale une erreur CORS lors du test du déploiement Google, aucune confirmation ne sera affichée et le panier restera intact. Dans ce cas, vérifiez que le déploiement est accessible à toute personne et que l’URL `/exec` est utilisée ; ne contournez pas le contrôle en affichant une fausse confirmation.

La clé de requête est gardée dans `sessionStorage` lors des tentatives : une répétition après délai ou perte de réponse renvoie le numéro déjà créé au lieu d’insérer une deuxième commande. Vérifiez manuellement dans Sheets avant de répéter un test après un délai réseau ambigu.

## Publication sur GitHub Pages

1. Créez un dépôt GitHub pour le site et ajoutez tous les fichiers de ce dossier à la racine du dépôt.
2. Dans **Settings → Pages**, choisissez **Deploy from a branch**, sélectionnez la branche publiée (par exemple `main`) et le dossier `/ (root)`, puis enregistrez.
3. Après le déploiement, ouvrez l’adresse affichée par GitHub Pages et testez les liens, le panier, la version mobile et le formulaire. Le site est statique : aucune compilation ni serveur Node/PHP n’est nécessaire.
4. Si le dépôt est un projet publié dans un sous-chemin (par exemple `nom.github.io/rihal-souss-store/`), les chemins de scripts, styles et liens de navigation sont relatifs ; remplacez dans `sitemap.xml` l’URL canonique par celle qui est réellement publiée.
5. Pour un domaine personnalisé, ajoutez-le dans **Settings → Pages → Custom domain**, configurez chez votre bureau DNS les enregistrements indiqués par GitHub (A/AAAA pour un domaine racine, ou CNAME pour un sous-domaine), puis activez **Enforce HTTPS** après propagation. Utilisez ensuite le domaine final dans `sitemap.xml` et les métadonnées Open Graph.

## Vérifications

- Dans la boutique, ajouter un article, ouvrir le panier, augmenter/réduire la quantité et vérifier le total ; recharger la page pour confirmer la persistance.
- Tester une catégorie, une fiche produit invalide, un panier vide et l’affichage à largeur mobile.
- Dans le formulaire, essayer les champs vides et un téléphone invalide : aucune requête ne doit partir. Le formulaire ne présente plus de case à cocher.
- Sans URL Apps Script, le site explique que la commande n’est pas activée. Après configuration, vérifier la ligne Sheets et son numéro avant de considérer la commande confirmée.
- Changer la langue avec **العربية** pour activer le sens RTL. La navigation, les principaux textes de l’accueil, de la boutique, du panier, du formulaire et de la FAQ sont traduits ; les pages légales et certains textes éditoriaux restent en français et doivent être traduits avant de présenter le site comme entièrement bilingue.

L’administration des commandes se fait directement dans le classeur privé Google Sheets. N’ajoutez jamais un accès public ou un tableau de commandes côté site.
