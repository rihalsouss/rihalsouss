(function () {
  "use strict";
  var config = window.RIHAL_CONFIG;
  var messages = {
    fr: { home: "Accueil", shop: "Boutique", about: "Notre coopérative", contact: "Contact", added: " ajouté au panier" },
    ar: { home: "الرئيسية", shop: "المتجر", about: "تعاونيتنا", contact: "اتصل بنا", added: " أضيف إلى السلة" }
  };
  var arabicCopy = {
    "Les saveurs authentiques du Souss, livrées chez vous au Maroc": "نكهات سوس الأصيلة تصلكم أينما كنتم في المغرب",
    "L’OR PUR DU SOUSS": "الذهب الخالص لسوس",
    "La nature marocaine,": "الطبيعة المغربية،",
    "dans chaque cuillerée.": "في كل ملعقة.",
    "Des miels et produits de terroir sélectionnés auprès de notre coopérative, avec le goût vrai des montagnes et des fleurs du Souss.": "عسل ومنتجات محلية نختارها بعناية من تعاونيتنا، بنكهة جبال سوس وأزهارها الأصيلة.",
    "Récolte soigneuse": "جني بعناية",
    "Paiement à la livraison uniquement": "الدفع عند الاستلام فقط",
    "LA SÉLECTION RIHAL": "اختيارات رحال سوس",
    "UN SAVOIR-FAIRE VIVANT": "خبرة متوارثة",
    "À CHACUN SA SAVEUR": "لكل ذوق نكهته",
    "COOPÉRATIVE DU SOUSS": "تعاونية سوس",
    "LA NATURE À VOTRE TABLE": "الطبيعة على مائدتكم",
    "BESOIN D’INFORMATIONS ?": "هل تحتاجون إلى معلومات؟",
    "VOTRE SÉLECTION": "اختياراتكم",
    "COMMANDE ENREGISTRÉE": "تم تسجيل الطلب",
    "Votre commande a bien été enregistrée dans notre système.": "تم تسجيل طلبكم بنجاح في نظامنا.",
    "Notre équipe vous contactera pour confirmer la disponibilité et la livraison.": "سيتواصل فريقنا معكم لتأكيد التوفر والتوصيل.",
    "Format :": "الحجم:",
    "Boutique": "المتجر", "Accueil": "الرئيسية", "Notre coopérative": "تعاونيتنا", "FAQ": "الأسئلة الشائعة", "Contact": "اتصل بنا",
    "Panier": "السلة", "Découvrir la boutique": "اكتشفوا المتجر", "Notre histoire": "قصتنا", "Voir toute la boutique": "عرض جميع المنتجات",
    "Nos incontournables": "اختياراتنا المميزة", "Du Souss à votre table": "من سوس إلى مائدتكم",
    "RIHAL SOUSS célèbre les richesses naturelles de notre région et le travail des femmes et des hommes qui les cultivent. Chaque produit raconte un terroir, une saison et une histoire.": "تحتفي تعاونية رحال سوس بخيرات منطقتنا الطبيعية وبجهود النساء والرجال الذين يعتنون بها. لكل منتج حكاية أرض وموسم وتراث.",
    "En savoir plus": "اكتشفوا المزيد", "Explorer nos familles": "اكتشفوا مجموعاتنا", "Miels naturels": "عسل طبيعي",
    "Trésors du terroir": "خيرات محلية", "Nature & bien-être": "الطبيعة والعافية",
    "La nature nous offre le meilleur. Notre métier est de le partager avec vous.": "تمنحنا الطبيعة أجمل ما لديها، ومهمتنا أن نتقاسمه معكم.",
    "Découvrir": "اكتشفوا", "La boutique": "المتجر", "La coopérative": "التعاونية", "FAQ & livraison": "الأسئلة والتوصيل",
    "Informations": "معلومات", "Conditions de vente": "شروط البيع", "Confidentialité": "الخصوصية",
    "Nous contacter": "اتصلوا بنا", "Parlons ensemble": "لنتحدث معاً", "Une question sur nos produits ?": "لديكم سؤال عن منتجاتنا؟",
    "Nous écrire sur WhatsApp ↗": "راسلونا عبر واتساب ↗", "Fait avec soin au Maroc": "صُنع بعناية في المغرب",
    "La nature à votre table": "الطبيعة على مائدتكم", "La boutique": "المتجر",
    "Des produits choisis pour leur authenticité et leur qualité.": "منتجات نختارها لأصالتها وجودتها.",
    "Filtrer par catégorie": "التصفية حسب الفئة", "Toutes les familles": "جميع الفئات",
    "Miels naturels": "العسل الطبيعي", "Produits du terroir": "منتجات محلية", "Produits naturels": "منتجات طبيعية",
    "Produits de la ruche & autres": "منتجات الخلية وأخرى",
    "Coopérative certifiée ONSSA": "تعاونية معتمدة من أونسا",
    "Consultez les ": "يرجى الاطلاع على ",
    "conditions générales de vente": "الشروط العامة للبيع",
    " et la ": " و",
    "politique de confidentialité": "سياسة الخصوصية",
    "Aucun produit dans cette catégorie pour le moment.": "لا توجد منتجات في هذه الفئة حالياً.",
    "SÉLECTION RIHAL SOUSS": "اختيارات رحال سوس", "Ajouter au panier": "أضف إلى السلة", "Indisponible": "غير متوفر",
    "Disponible": "متوفر", "Retour à la boutique": "العودة إلى المتجر", "Produit introuvable": "المنتج غير موجود",
    "Ce produit n’est pas disponible dans notre catalogue.": "هذا المنتج غير متوفر في قائمتنا.",
    "Votre sélection": "اختياراتكم", "Mon panier": "سلتي", "Vérifiez votre sélection avant de poursuivre.": "راجعوا اختياراتكم قبل المتابعة.",
    "Votre panier est encore vide": "سلتكم فارغة حالياً", "Partez à la découverte des saveurs du Souss.": "اكتشفوا نكهات سوس الأصيلة.",
    "Continuer mes achats": "متابعة التسوق", "Sous-total": "المجموع الفرعي", "Livraison (indicative)": "التوصيل (تقديري)",
    "Total estimé": "المجموع التقديري", "Frais de livraison à confirmer selon votre ville.": "يتم تأكيد رسوم التوصيل حسب مدينتكم.",
    "Passer la commande": "إتمام الطلب", "Produit": "المنتج", "Prix": "السعر", "Quantité": "الكمية", "Total": "المجموع",
    "PAIEMENT À LA LIVRAISON": "الدفع عند الاستلام", "Votre commande": "طلبكم",
    "Vos coordonnées sont utilisées uniquement pour traiter cette commande.": "تُستخدم بياناتكم لمعالجة هذا الطلب فقط.",
    "Vos coordonnées": "بياناتكم", "Nom et prénom": "الاسم الكامل", "Téléphone marocain": "رقم الهاتف المغربي",
    "Ville": "المدينة", "Adresse complète": "العنوان الكامل", "Remarques": "ملاحظات",
    "Instructions de livraison (facultatif)": "تعليمات التوصيل (اختياري)", "Récapitulatif": "ملخص الطلب",
    "Total estimé à payer": "المبلغ التقديري عند الاستلام", "Paiement à la livraison uniquement. Frais de livraison à confirmer.": "الدفع عند الاستلام فقط. يتم تأكيد رسوم التوصيل.",
    "J’accepte les ": "أوافق على ", "conditions générales de vente": "الشروط العامة للبيع",
    " et la ": " و", "politique de confidentialité": "سياسة الخصوصية",
    "Confirmer ma commande": "تأكيد الطلب", "Paiement exclusivement à la livraison. Votre commande n’est confirmée qu’après enregistrement effectif.": "الدفع عند الاستلام حصرياً. لا يتم تأكيد طلبكم إلا بعد تسجيله بنجاح.",
    "SIMPLE & SÉCURISÉ": "بكل سهولة وأمان", "Nous prenons soin de votre commande": "نهتم بطلبكم",
    "Notre équipe vous contactera pour confirmer la disponibilité et les détails de livraison.": "سيتواصل فريقنا معكم لتأكيد التوفر وتفاصيل التوصيل.",
    "Modifier mon panier": "تعديل سلتي", "ANCRÉS DANS NOTRE TERROIR": "متجذرون في أرضنا",
    "Une histoire de nature, de partage et de savoir-faire marocain.": "حكاية الطبيعة والتشارك والخبرة المغربية.",
    "La richesse du Souss, avec simplicité.": "خيرات سوس بكل بساطة.",
    "RIHAL SOUSS est une coopérative marocaine dédiée à la valorisation des produits naturels et du terroir. Nous souhaitons faire découvrir des saveurs authentiques, inspirées par la diversité des paysages et des traditions du Souss.": "رحال سوس تعاونية مغربية تعمل على تثمين المنتجات الطبيعية والمحلية. نسعى إلى تعريفكم بنكهات أصيلة مستوحاة من تنوع المناظر والتقاليد في سوس.",
    "Notre sélection réunit des miels, de l’amlou, de l’huile d’argan et d’autres produits choisis avec attention. Nous privilégions une relation de confiance avec nos clients et une présentation transparente de chaque produit.": "تضم مجموعتنا العسل وأملو وزيت الأركان ومنتجات أخرى نختارها بعناية. نحرص على بناء علاقة ثقة مع عملائنا والتعريف بكل منتج بكل شفافية.",
    "Nous croyons au travail collectif, à la transmission des savoir-faire et à la valeur des ressources locales. Merci de soutenir une coopérative marocaine.": "نؤمن بالعمل الجماعي ونقل الخبرات وتثمين الموارد المحلية. شكراً لدعمكم تعاونية مغربية.",
    "Découvrir nos produits": "اكتشفوا منتجاتنا", "Authenticité": "الأصالة", "Respect": "الاحترام", "Proximité": "القرب",
    "Une réponse humaine, toujours.": "دائماً، تجدون من يصغي إليكم.",
    "BESOIN D’INFORMATIONS ?": "هل تحتاجون إلى معلومات؟", "Les réponses aux questions les plus fréquentes.": "إجابات عن الأسئلة الأكثر شيوعاً.",
    "Comment passer commande ?": "كيف أطلب المنتجات؟",
    "Ajoutez les produits souhaités à votre panier, renseignez vos coordonnées et confirmez. La coopérative reçoit votre demande et vous contacte pour la confirmer.": "أضيفوا المنتجات إلى السلة، وأدخلوا بياناتكم ثم أكدوا الطلب. ستتلقى التعاونية طلبكم وتتواصل معكم لتأكيده.",
    "Quels moyens de paiement acceptez-vous ?": "ما طرق الدفع المتاحة؟",
    "Le paiement est exclusivement effectué à la livraison (Cash on Delivery). Aucun paiement en ligne n’est demandé.": "الدفع عند الاستلام حصرياً. لا يُطلب أي دفع عبر الإنترنت.",
    "Livrez-vous partout au Maroc ?": "هل توصلون إلى جميع أنحاء المغرب؟",
    "Nous proposons la livraison dans les villes du Maroc selon la disponibilité du transporteur. Les frais et délais applicables vous sont confirmés par la coopérative avant expédition. Le montant indicatif affiché est configurable.": "نوفر التوصيل إلى مدن المغرب حسب توفر شركة النقل. تؤكد لكم التعاونية الرسوم والمدة قبل الإرسال. ويمكن تعديل المبلغ التقديري المعروض.",
    "Comment sont calculés les frais de livraison ?": "كيف تُحسب رسوم التوصيل؟",
    "Un tarif indicatif est ajouté au panier. Les frais définitifs dépendent de votre ville et vous sont confirmés avant expédition. Modifiez le tarif configuré pour refléter les conditions réelles de livraison.": "تُضاف رسوم تقديرية إلى السلة. تعتمد الرسوم النهائية على مدينتكم وتُؤكد قبل الإرسال. يرجى ضبط الرسوم المعروضة لتتوافق مع تكلفة التوصيل الفعلية.",
    "Comment conserver le miel ?": "كيف أحفظ العسل؟",
    "Conservez le miel bien fermé, à température ambiante et à l’abri de l’humidité. La cristallisation naturelle est un phénomène normal.": "يُحفظ العسل محكم الإغلاق في درجة حرارة الغرفة بعيداً عن الرطوبة. التبلور الطبيعي ظاهرة عادية.",
    "Comment vous joindre ?": "كيف أتواصل معكم؟",
    "Utilisez le bouton WhatsApp de la page ": "استخدموا زر واتساب في صفحة ",
    "Le numéro doit être renseigné dans le fichier de configuration.": "يجب إدخال الرقم في ملف الإعدادات.",
    "Le goût authentique des produits naturels marocains.": "المذاق الأصيل للمنتجات الطبيعية المغربية.",
    "Paiement à la livraison": "الدفع عند الاستلام",
    "◉ Paiement à la livraison": "◉ الدفع عند الاستلام",
    "J’accepte les": "أوافق على",
    "et la": "و",
    "← Modifier mon panier": "→ تعديل سلتي",
    "NOUS SOMMES À VOTRE ÉCOUTE": "نحن في خدمتكم",
    "Contactez-nous": "اتصلوا بنا",
    "Un conseil, une question sur votre commande ? Écrivons-nous.": "هل لديكم سؤال عن طلبكم؟ يسعدنا تواصلكم.",
    "Parlons de vos envies": "أخبرونا بما ترغبون",
    "Pour toute demande concernant nos produits, la disponibilité ou les livraisons, notre coopérative est à votre disposition.": "لأي استفسار حول منتجاتنا أو توفرها أو التوصيل، تعاونيّتنا رهن إشارتكم.",
    "Contacter RIHAL SOUSS sur WhatsApp": "تواصلوا مع رحال سوس عبر واتساب",
    "Le numéro WhatsApp est à renseigner dans la configuration JavaScript.": "يجب إدخال رقم واتساب في إعدادات JavaScript.",
    "NOTRE ENGAGEMENT": "التزامنا",
    "Nous faisons notre possible pour vous répondre rapidement et vous accompagner jusqu’à la réception de votre commande.": "نبذل قصارى جهدنا للرد سريعاً ومرافقتكم حتى استلام طلبكم.",
    "Consulter les questions fréquentes →": "← اطلعوا على الأسئلة الشائعة",
    "Politique de livraison": "سياسة التوصيل",
    "RETROUVEZ-NOUS": "زورونا",
    "La coopérative RIHAL SOUSS": "تعاونية رحال سوس",
    "Notre emplacement à Aït Baha, dans la région du Souss.": "موقعنا في آيت باها، بمنطقة سوس.",
    "Les délais, frais définitifs, disponibilité et zone de livraison sont confirmés par notre équipe après réception de votre demande et avant expédition. Si une commande ne peut être honorée, nous vous contactons pour convenir de la suite. Aucun montant n’est prélevé en ligne.": "يؤكد فريقنا مدة التوصيل ورسومه النهائية والتوفر ونطاق التوصيل بعد استلام طلبكم وقبل الإرسال. إذا تعذر تنفيذ الطلب فسنتواصل معكم للاتفاق على الخطوة التالية. لا يتم تحصيل أي مبلغ عبر الإنترنت.",
    "La prise de commande n’est pas encore activée. L’administrateur doit configurer l’URL de l’application Google Apps Script.": "الطلبات غير مفعّلة بعد. يجب على المسؤول إعداد رابط تطبيق Google Apps Script.",
    "Veuillez renseigner tous les champs obligatoires.": "يرجى ملء جميع الحقول المطلوبة.",
    "Saisissez un numéro marocain valide, par exemple 0612345678 ou +212612345678.": "يرجى إدخال رقم هاتف مغربي صحيح، مثل 0612345678 أو ‎+212612345678.",
    "Veuillez accepter les conditions générales avant de continuer.": "يرجى الموافقة على الشروط العامة قبل المتابعة.",
    "Votre panier est vide.": "سلتكم فارغة.", "Erreur": "خطأ"
  };

  function money(value) {
    return new Intl.NumberFormat(config.locale, { style: "currency", currency: config.currency, maximumFractionDigits: 2 }).format(value);
  }
  function priceMarkup(product) {
    return '<span class="price-current">' + money(product.price) + '</span>' +
      (product.originalPrice > product.price
        ? '<span class="price-old" aria-label="' + (isArabic() ? "السعر السابق" : "Ancien prix") + '">' + money(product.originalPrice) + '</span><span class="discount-badge">' + (isArabic() ? "خصم " + product.discountPercent + "٪" : "-" + product.discountPercent + "%") + '</span>'
        : "");
  }
  function isArabic() { return localStorage.getItem("rihal-language") === "ar"; }
  function productName(product) { return isArabic() ? product.nameAr : product.name; }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
    });
  }
  function productCard(product) {
    var arabic = isArabic();
    return '<article class="product-card"><a class="product-photo" href="product.html?id=' + encodeURIComponent(product.id) + '"><img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(productName(product)) + '" loading="lazy">' + (product.format ? '<span class="product-tag">' + escapeHtml(product.format) + '</span>' : '') + (product.discountPercent ? '<span class="photo-discount">' + (arabic ? "خصم " + product.discountPercent + "٪" : "-" + product.discountPercent + "%") + '</span>' : '') + '</a><div class="product-info"><div class="product-title-row"><a href="product.html?id=' + encodeURIComponent(product.id) + '"><h3>' + escapeHtml(productName(product)) + '</h3>' + (arabic ? "" : '<span class="arabic-name" lang="ar" dir="rtl">' + escapeHtml(product.nameAr) + '</span>') + '</a><strong class="price">' + priceMarkup(product) + '</strong></div><p>' + escapeHtml(arabic ? product.descriptionAr : product.description) + '</p><button class="button button-small button-outline add-to-cart" data-add="' + escapeHtml(product.id) + '"' + (!product.available ? " disabled" : "") + '>' + (product.available ? (arabic ? "أضف إلى السلة" : "Ajouter au panier") : (arabic ? "غير متوفر" : "Indisponible")) + '</button></div></article>';
  }

  function updateCounters() {
    document.querySelectorAll(".cart-count").forEach(function (element) { element.textContent = window.RIHAL_CART.count(); });
  }
  function renderProducts() {
    var list = document.querySelector("[data-product-list]");
    if (!list) return;
    var params = new URLSearchParams(window.location.search);
    var selected = params.get("category") || "all";
    var filter = document.getElementById("category-filter");
    if (filter) {
      filter.value = selected;
      filter.onchange = function () {
        var url = new URL(window.location.href);
        if (filter.value === "all") url.searchParams.delete("category");
        else url.searchParams.set("category", filter.value);
        window.history.replaceState({}, "", url);
        renderProducts();
      };
    }
    var products = window.RIHAL_PRODUCTS.filter(function (product) { return selected === "all" || product.category === selected; });
    var limit = Number(list.dataset.limit || 0);
    if (limit) products = products.slice(0, limit);
    list.innerHTML = products.map(productCard).join("");
    var empty = document.querySelector("[data-empty]");
    if (empty) empty.hidden = products.length !== 0;
  }

  function renderProductDetail() {
    var target = document.querySelector("[data-product-detail]");
    if (!target) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var product = window.RIHAL_PRODUCTS.find(function (item) { return item.id === id; });
    if (!product) {
      target.innerHTML = '<div class="empty-cart"><h2>Produit introuvable</h2><p>Ce produit n’est pas disponible dans notre catalogue.</p><a class="button button-green" href="shop.html">Retour à la boutique</a></div>';
      return;
    }
    document.title = product.name + " — RIHAL SOUSS";
    target.innerHTML = '<div class="detail-photo"><img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(productName(product)) + '"></div><div class="detail-copy"><span class="eyebrow">' + (isArabic() ? "اختيارات رحال سوس" : "SÉLECTION RIHAL SOUSS") + '</span><h1>' + escapeHtml(productName(product)) + '</h1>' + (isArabic() ? "" : '<span class="arabic-name large-arabic" lang="ar" dir="rtl">' + escapeHtml(product.nameAr) + '</span>') + '<p class="detail-description">' + escapeHtml(isArabic() ? product.descriptionAr : product.description) + '</p>' + (product.format ? '<p class="detail-format">' + (isArabic() ? "الحجم: " : "Format : ") + '<strong>' + escapeHtml(product.format) + '</strong></p>' : '') + '<p class="detail-availability">' + (product.available ? (isArabic() ? "● متوفر" : "● Disponible") : (isArabic() ? "● غير متوفر" : "● Indisponible")) + '</p><div class="detail-buy"><strong class="detail-price">' + priceMarkup(product) + '</strong><button class="button button-green add-to-cart" data-add="' + escapeHtml(product.id) + '"' + (!product.available ? " disabled" : "") + '>' + (isArabic() ? "أضف إلى السلة" : "Ajouter au panier") + '</button></div><p class="secure-note">' + (isArabic() ? "الدفع عند الاستلام · التوصيل في جميع أنحاء المغرب" : "Paiement à la livraison · Livraison partout au Maroc") + '</p></div>';
  }

  function renderCart() {
    var target = document.querySelector("[data-cart-content]");
    if (!target) return;
    var lines = window.RIHAL_CART.entries();
    if (!lines.length) {
      target.innerHTML = '<div class="empty-cart"><span class="empty-cart-icon">♡</span><h2>' + (isArabic() ? "سلتكم فارغة حالياً" : "Votre panier est encore vide") + '</h2><p>' + (isArabic() ? "اكتشفوا نكهات سوس الأصيلة." : "Partez à la découverte des saveurs du Souss.") + '</p><a class="button button-green" href="shop.html">' + (isArabic() ? "اكتشفوا المتجر" : "Découvrir la boutique") + '</a></div>';
      return;
    }
    var subtotal = window.RIHAL_CART.subtotal();
    var fee = config.deliveryFee;
    target.innerHTML = '<div class="cart-table"><div class="cart-table-head"><span>Produit</span><span>Prix</span><span>Quantité</span><span>Total</span><span></span></div>' + lines.map(function (line) {
      var label = productName(line.product);
      return '<div class="cart-row"><div class="cart-product"><img src="' + escapeHtml(line.product.image) + '" alt=""><span><a href="product.html?id=' + encodeURIComponent(line.product.id) + '">' + escapeHtml(label) + '</a>' + (line.product.format ? '<small>' + escapeHtml(line.product.format) + '</small>' : '') + '</span></div><span class="cart-unit">' + priceMarkup(line.product) + '</span><label class="quantity-control"><span class="sr-only">' + (isArabic() ? "الكمية " : "Quantité ") + escapeHtml(label) + '</span><button type="button" data-qty="' + escapeHtml(line.product.id) + '" data-change="-1" aria-label="' + (isArabic() ? "تقليل" : "Diminuer") + '">−</button><input type="number" min="1" max="99" value="' + line.quantity + '" data-quantity="' + escapeHtml(line.product.id) + '" aria-label="' + (isArabic() ? "الكمية" : "Quantité") + '"><button type="button" data-qty="' + escapeHtml(line.product.id) + '" data-change="1" aria-label="' + (isArabic() ? "زيادة" : "Augmenter") + '">+</button></label><strong>' + money(line.product.price * line.quantity) + '</strong><button class="remove-item" data-remove="' + escapeHtml(line.product.id) + '" aria-label="' + (isArabic() ? "حذف " : "Supprimer ") + escapeHtml(label) + '">×</button></div>';
    }).join("") + '</div><div class="cart-bottom"><a class="text-link" href="shop.html">← ' + (isArabic() ? "متابعة التسوق" : "Continuer mes achats") + '</a><div class="order-total"><div><span>' + (isArabic() ? "المجموع الفرعي" : "Sous-total") + '</span><strong>' + money(subtotal) + '</strong></div><div><span>' + (isArabic() ? "التوصيل (تقديري)" : "Livraison (indicative)") + '</span><strong>' + money(fee) + '</strong></div><div class="grand-total"><span>' + (isArabic() ? "المجموع التقديري" : "Total estimé") + '</span><strong>' + money(subtotal + fee) + '</strong></div><p>' + (isArabic() ? "يتم تأكيد رسوم التوصيل حسب مدينتكم." : "Frais de livraison à confirmer selon votre ville.") + '</p><a class="button button-green" href="checkout.html">' + (isArabic() ? "إتمام الطلب" : "Passer la commande") + '</a></div></div>';
  }

  function setupWhatsApp() {
    var number = (config.whatsappNumber || "").replace(/\D/g, "");
    document.querySelectorAll("[data-whatsapp]").forEach(function (link) {
      link.href = number ? "https://wa.me/" + number : "contact.html";
      if (number) link.target = "_blank";
      link.rel = "noopener noreferrer";
      if (!number) link.title = "Configurez whatsappNumber dans assets/js/config.js";
    });
    if (number && !document.querySelector(".floating-whatsapp")) {
      var floating = document.createElement("a");
      floating.className = "floating-whatsapp";
      floating.href = "https://wa.me/" + number;
      floating.target = "_blank";
      floating.rel = "noopener noreferrer";
      floating.setAttribute("aria-label", isArabic() ? "تواصل معنا عبر واتساب" : "Nous contacter sur WhatsApp");
      floating.textContent = "WA";
      document.body.appendChild(floating);
    }
  }
  function setupCertification() {
    document.querySelectorAll("[data-onssa-badge]").forEach(function (badge) {
      var reference = String(config.onssaCertificateReference || "").trim();
      badge.hidden = !reference;
      if (reference) badge.title = reference;
    });
  }
  function setLanguage() {
    var lang = isArabic() ? "ar" : "fr";
    var button = document.querySelector(".language-toggle");
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      var textNode = walker.currentNode;
      var parentTag = textNode.parentElement && textNode.parentElement.tagName;
      if (parentTag === "SCRIPT" || parentTag === "STYLE") continue;
      if (typeof textNode.__rihalFrenchText === "undefined") textNode.__rihalFrenchText = textNode.nodeValue;
      var original = textNode.__rihalFrenchText;
      var trimmed = original.trim();
      if (!trimmed) continue;
      var replacement = lang === "ar" ? arabicCopy[trimmed] : null;
      if (replacement) {
        textNode.nodeValue = original.replace(trimmed, replacement);
      } else if (lang === "fr") {
        textNode.nodeValue = original;
      }
    }
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.dataset.i18n;
      node.textContent = messages[lang][key] || node.textContent;
    });
    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(function (node) {
      if (typeof node.__rihalFrenchPlaceholder === "undefined") node.__rihalFrenchPlaceholder = node.getAttribute("placeholder");
      var placeholder = node.__rihalFrenchPlaceholder;
      var translated = placeholder === "Instructions de livraison (facultatif)" ? "تعليمات التوصيل (اختياري)" : placeholder;
      node.setAttribute("placeholder", lang === "ar" ? translated : placeholder);
    });
    if (button) button.textContent = lang === "ar" ? "Français" : "العربية";
    renderProducts();
    renderProductDetail();
    renderCart();
    window.dispatchEvent(new CustomEvent("rihal:languagechange", { detail: { language: lang } }));
  }

  document.addEventListener("click", function (event) {
    var addButton = event.target.closest("[data-add]");
    if (addButton) {
      if (window.RIHAL_CART.add(addButton.dataset.add, 1)) {
        var product = window.RIHAL_PRODUCTS.find(function (item) { return item.id === addButton.dataset.add; });
        var lang = localStorage.getItem("rihal-language") === "ar" ? "ar" : "fr";
        var original = addButton.textContent;
        addButton.textContent = product.name + messages[lang].added;
        window.setTimeout(function () { addButton.textContent = original; }, 1500);
      }
    }
    var removeButton = event.target.closest("[data-remove]");
    if (removeButton) window.RIHAL_CART.setQuantity(removeButton.dataset.remove, 0);
    var quantityButton = event.target.closest("[data-qty]");
    if (quantityButton) {
      var id = quantityButton.dataset.qty;
      var input = document.querySelector('[data-quantity="' + CSS.escape(id) + '"]');
      window.RIHAL_CART.setQuantity(id, Number(input.value) + Number(quantityButton.dataset.change));
    }
    if (event.target.closest(".language-toggle")) {
      localStorage.setItem("rihal-language", localStorage.getItem("rihal-language") === "ar" ? "fr" : "ar");
      setLanguage();
    }
    if (event.target.closest(".menu-toggle")) {
      var toggle = event.target.closest(".menu-toggle");
      var nav = document.querySelector(".main-nav");
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("nav-open", open);
    }
  });
  document.addEventListener("change", function (event) {
    if (event.target.matches("[data-quantity]")) window.RIHAL_CART.setQuantity(event.target.dataset.quantity, Number(event.target.value));
  });
  window.addEventListener("rihal:cartchange", function () { updateCounters(); renderCart(); });
  document.addEventListener("DOMContentLoaded", function () {
    updateCounters(); renderProducts(); renderProductDetail(); renderCart(); setupWhatsApp(); setupCertification(); setLanguage();
    document.querySelectorAll("[data-year]").forEach(function (node) { node.textContent = new Date().getFullYear(); });
  });
  window.RIHAL_UTILS = Object.freeze({ money: money, escapeHtml: escapeHtml, isArabic: isArabic });
}());
