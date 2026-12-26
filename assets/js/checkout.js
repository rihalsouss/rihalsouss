(function () {
  "use strict";
  var config = window.RIHAL_CONFIG;
  var form, message, summary, success, submitting = false;
  var phonePattern = /^(?:(?:\+|00)212|0)([5-7]\d{8})$/;
  var REQUEST_KEY = "rihal-pending-order-id";

  function getRequestId() {
    var existing = sessionStorage.getItem(REQUEST_KEY);
    if (existing && /^[a-f0-9-]{36}$/i.test(existing)) return existing;
    var created = window.crypto && typeof window.crypto.randomUUID === "function"
      ? window.crypto.randomUUID()
      : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (character) {
        var random = Math.random() * 16 | 0;
        return (character === "x" ? random : (random & 3 | 8)).toString(16);
      });
    sessionStorage.setItem(REQUEST_KEY, created);
    return created;
  }

  function renderSummary() {
    summary = document.querySelector("[data-checkout-summary]");
    if (!summary) return;
    var arabic = window.RIHAL_UTILS.isArabic();
    var lines = window.RIHAL_CART.entries();
    form.querySelector("button[type=submit]").disabled = lines.length === 0;
    if (!lines.length) {
      summary.innerHTML = '<p>' + (arabic ? "سلتكم فارغة. " : "Votre panier est vide. ") + '<a href="shop.html">' + (arabic ? "اكتشفوا المتجر" : "Découvrir la boutique") + '</a></p>';
      return;
    }
    var subtotal = window.RIHAL_CART.subtotal();
    summary.innerHTML = '<ul class="summary-items">' + lines.map(function (line) {
      var name = arabic ? line.product.nameAr : line.product.name;
      return "<li><span>" + window.RIHAL_UTILS.escapeHtml(name) + " × " + line.quantity + "</span><strong>" + window.RIHAL_UTILS.money(line.quantity * line.product.price) + "</strong></li>";
    }).join("") + '</ul><div class="summary-total-row"><span>' + (arabic ? "المجموع الفرعي" : "Sous-total") + '</span><strong>' + window.RIHAL_UTILS.money(subtotal) + '</strong></div><div class="summary-total-row"><span>' + (arabic ? "التوصيل (تقديري)" : "Livraison (indicative)") + '</span><strong>' + window.RIHAL_UTILS.money(config.deliveryFee) + '</strong></div><div class="summary-total-row summary-grand"><span>' + (arabic ? "المبلغ التقديري عند الاستلام" : "Total estimé à payer") + '</span><strong>' + window.RIHAL_UTILS.money(subtotal + config.deliveryFee) + '</strong></div><p class="secure-note">' + (arabic ? "الدفع عند الاستلام فقط. يتم تأكيد رسوم التوصيل." : "Paiement à la livraison uniquement. Frais de livraison à confirmer.") + '</p>';
  }
  function showMessage(text, type) {
    if (window.RIHAL_UTILS.isArabic()) {
      var arabicMessages = {
        "Veuillez renseigner tous les champs obligatoires.": "يرجى ملء جميع الحقول المطلوبة.",
        "Saisissez un numéro marocain valide, par exemple 0612345678 ou +212612345678.": "يرجى إدخال رقم هاتف مغربي صحيح، مثل 0612345678 أو ‎+212612345678.",
        "Votre panier est vide.": "سلتكم فارغة.",
        "La prise de commande n’est pas encore activée. L’administrateur doit configurer l’URL de l’application Google Apps Script.": "الطلبات غير مفعّلة بعد. يجب على المسؤول إعداد رابط تطبيق Google Apps Script."
      };
      text = arabicMessages[text] || text;
    }
    message.textContent = text;
    message.className = "form-message " + (type || "");
  }
  function validate(formData) {
    var required = ["name", "phone", "city", "address"];
    for (var i = 0; i < required.length; i += 1) {
      if (!String(formData.get(required[i]) || "").trim()) return "Veuillez renseigner tous les champs obligatoires.";
    }
    var phone = String(formData.get("phone")).replace(/[\s().-]/g, "");
    if (!phonePattern.test(phone)) return "Saisissez un numéro marocain valide, par exemple 0612345678 ou +212612345678.";
    if (!window.RIHAL_CART.entries().length) return "Votre panier est vide.";
    if (!config.appsScriptUrl || !/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(config.appsScriptUrl)) {
      return "La prise de commande n’est pas encore activée. L’administrateur doit configurer l’URL de l’application Google Apps Script.";
    }
    return "";
  }
  function renderSuccess(order) {
    form.closest(".checkout-layout").hidden = true;
    success.hidden = false;
    var number = order.orderNumber;
    var whatsapp = (config.whatsappNumber || "").replace(/\D/g, "");
    var waMessage = encodeURIComponent("Bonjour RIHAL SOUSS, je viens de passer la commande " + number + ". Merci de me confirmer sa réception.");
    success.innerHTML = '<div class="success-icon">✓</div><span class="eyebrow">COMMANDE ENREGISTRÉE</span><h2>Merci pour votre confiance !</h2><p>Votre commande a bien été enregistrée dans notre système.</p><div class="order-number">Numéro de commande<strong>' + window.RIHAL_UTILS.escapeHtml(number) + '</strong></div><p>Notre équipe vous contactera pour confirmer la disponibilité et la livraison.</p>' + (whatsapp ? '<a class="button button-green" href="https://wa.me/' + whatsapp + '?text=' + waMessage + '" target="_blank" rel="noopener noreferrer">Confirmer sur WhatsApp</a>' : '<p>Contact WhatsApp non configuré.</p>') + '<p><a class="text-link" href="index.html">Retour à l’accueil</a></p>';
  }
  async function submit(event) {
    event.preventDefault();
    if (submitting) return;
    showMessage("", "");
    var data = new FormData(form);
    var validationMessage = validate(data);
    if (validationMessage) {
      showMessage(validationMessage, "error");
      return;
    }
    var products = window.RIHAL_CART.entries();
    var payload = {
      customer: {
        name: String(data.get("name")).trim(),
        phone: String(data.get("phone")).replace(/[\s().-]/g, ""),
        city: String(data.get("city")).trim(),
        address: String(data.get("address")).trim(),
        comments: String(data.get("comments") || "").trim()
      },
      items: products.map(function (line) {
        return { id: line.product.id, name: line.product.name, nameAr: line.product.nameAr, format: line.product.format, quantity: line.quantity, unitPrice: line.product.price, lineTotal: line.product.price * line.quantity };
      }),
      subtotal: window.RIHAL_CART.subtotal(),
      deliveryFee: config.deliveryFee,
      total: window.RIHAL_CART.subtotal() + config.deliveryFee,
      paymentMethod: "Paiement à la livraison",
      requestId: getRequestId(),
      website: String(data.get("website") || "").trim()
    };
    submitting = true;
    var button = form.querySelector("button[type=submit]");
    button.disabled = true;
    button.textContent = "Enregistrement en cours…";
    var controller = new AbortController();
    var timeout = window.setTimeout(function () { controller.abort(); }, config.orderTimeoutMs);
    try {
      var response = await fetch(config.appsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        mode: "cors",
        redirect: "follow",
        signal: controller.signal
      });
      if (!response.ok) throw new Error("Le service de commande a répondu avec le statut " + response.status + ".");
      var result = await response.json();
      if (!result || result.success !== true || typeof result.orderNumber !== "string" || !result.orderNumber) {
        throw new Error(result && result.error ? result.error : "Le service n’a pas confirmé l’enregistrement de la commande.");
      }
      sessionStorage.removeItem(REQUEST_KEY);
      window.RIHAL_CART.clear();
      renderSuccess(result);
    } catch (error) {
      console.error("Échec de l’envoi de commande.", error);
      showMessage(error.name === "AbortError" ? "Le délai de réponse est dépassé. Votre commande n’a pas été confirmée. Vérifiez votre connexion avant de réessayer." : "Impossible de confirmer l’enregistrement de votre commande. " + error.message + " Votre panier a été conservé.", "error");
    } finally {
      window.clearTimeout(timeout);
      submitting = false;
      if (!success.hidden) return;
      button.disabled = false;
      button.textContent = "Confirmer ma commande";
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    form = document.getElementById("checkout-form");
    message = document.querySelector("[data-form-message]");
    success = document.querySelector("[data-order-success]");
    renderSummary();
    form.addEventListener("submit", submit);
    window.addEventListener("rihal:cartchange", renderSummary);
    window.addEventListener("rihal:languagechange", renderSummary);
  });
}());
