/**
 * RIHAL SOUSS — récepteur des commandes.
 * Déployer comme application Web exécutée en tant que propriétaire et autorisée
 * à recevoir les requêtes du site. Garder la feuille de réponses privée.
 */
var SHEET_NAME = "Commandes";
var DELIVERY_FEE_MAD = 35;
var ORDER_STATUS = ["Nouvelle", "Confirmée", "En préparation", "Expédiée", "Livrée", "Annulée"];
var REQUEST_ID_COLUMN = 15;
var HEADERS = [
  "Numéro de commande", "Date et heure", "Nom du client", "Téléphone", "Ville",
  "Adresse", "Produits commandés", "Quantités", "Sous-total (MAD)",
  "Frais de livraison (MAD)", "Total à payer (MAD)", "Mode de paiement",
  "Statut de la commande", "Commentaires", "Clé anti-doublon (interne)"
];
var CATALOG = {
  "miel-genevrier": { name: "Miel de Genévrier", originalPrice: 249.99, price: 200 },
  "miel-eucalyptus": { name: "Miel d’Eucalyptus", originalPrice: 200.01, price: 150 },
  "miel-oranger": { name: "Miel d’Oranger", originalPrice: 80, price: 70 },
  "miel-chardon": { name: "Miel de Chardon", originalPrice: 249.98, price: 200 },
  "miel-thym": { name: "Miel de Thym", originalPrice: 300, price: 250 },
  "miel-jujubier": { name: "Miel de Jujubier", originalPrice: 250, price: 200 },
  "miel-euphorbe": { name: "Miel d’Euphorbe (Daghmous)", originalPrice: 400, price: 350 },
  "miel-herbes": { name: "Miel d’Herbes", originalPrice: 169.99, price: 150 },
  "miel-caroubier": { name: "Miel de Caroubier", originalPrice: 250, price: 200 },
  "amlou-cacahuete": { name: "Amlou de cacahuète", originalPrice: 60, price: 40 },
  "amlou-amande": { name: "Amlou d’amande", originalPrice: 160, price: 140 },
  "smen": { name: "Smen (Ghee)", originalPrice: 150, price: 130 },
  "safran": { name: "Safran", originalPrice: 30, price: 25 },
  "huile-amande": { name: "Huile d’Amande", originalPrice: 39.98, price: 30 },
  "huile-olive": { name: "Huile d’Olive", originalPrice: 99.99, price: 90 },
  "huile-argan-alimentaire": { name: "Huile d’Argan Alimentaire", originalPrice: 449.99, price: 400 },
  "huile-argan-cosmetique": { name: "Huile d’Argan Cosmétique", originalPrice: 450, price: 400 },
  "loban-dakar": { name: "Luban Dakar", originalPrice: 9.99, price: 7 },
  "nola": { name: "Poudre de Nila", originalPrice: 10, price: 7 },
  "tbrima-nila": { name: "Tbrima sahraouia à la nila", originalPrice: 29.99, price: 25 },
  "tbrima-akr-fasi": { name: "Tbrima sahraouia à l’Aker Fassi", originalPrice: 30, price: 25 },
  "produits-de-la-ruche": { name: "Produits de la ruche", originalPrice: 200, price: 150 }
};

/** À lancer une fois dans l’éditeur Apps Script. Crée/en-tête/filtre la feuille. */
function setupSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error("Associez ce script à un Google Sheets avant de lancer setupSheet.");
  var sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  } else {
    var current = sheet.getRange(1, 1, 1, HEADERS.length).getDisplayValues()[0];
    if (current[0] !== HEADERS[0]) throw new Error("La première ligne ne correspond pas aux en-têtes RIHAL SOUSS. Utilisez une feuille vide.");
    if (current.length < HEADERS.length || current[REQUEST_ID_COLUMN - 1] !== HEADERS[REQUEST_ID_COLUMN - 1]) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    }
  }
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#075B43").setFontColor("#FFFFFF");
  if (!sheet.getFilter()) sheet.getRange(1, 1, Math.max(sheet.getMaxRows(), 2), HEADERS.length).createFilter();
  var statusRule = SpreadsheetApp.newDataValidation().requireValueInList(ORDER_STATUS, true).setAllowInvalid(false).build();
  sheet.getRange(2, 13, Math.max(sheet.getMaxRows() - 1, 1), 1).setDataValidation(statusRule);
  sheet.setColumnWidth(1, 170);
  sheet.setColumnWidth(3, 180);
  sheet.setColumnWidth(6, 260);
  sheet.setColumnWidth(7, 300);
  sheet.setColumnWidth(14, 240);
  sheet.hideColumns(REQUEST_ID_COLUMN);
  return "Feuille Commandes configurée. Gardez le classeur privé.";
}

function doGet() {
  return jsonResponse({ service: "RIHAL SOUSS", status: "ready" });
}

function doPost(event) {
  var lock = LockService.getScriptLock();
  try {
    var raw = event && event.postData && event.postData.contents;
    if (!raw || raw.length > 20000) throw new Error("Requête vide ou trop volumineuse.");
    var data = JSON.parse(raw);
    var order = validateAndPrice(data);
    lock.waitLock(10000);
    var sheet = getOrdersSheet();
    var duplicate = findExistingRequest(sheet, order.requestId);
    if (duplicate) return jsonResponse({ success: true, orderNumber: duplicate, duplicate: true });
    var orderNumber = "RS-" + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyyMMdd") + "-" + Utilities.getUuid().substring(0, 8).toUpperCase();
    var productNames = order.items.map(function (item) { return item.name; }).join(", ");
    var quantities = order.items.map(function (item) { return item.quantity; }).join(", ");
    var productDetail = JSON.stringify(order.items.map(function (item) {
      return { name: item.name, originalPrice: item.originalPrice, unitPrice: item.unitPrice, discountPercent: item.discountPercent, quantity: item.quantity, lineTotal: item.lineTotal };
    }));
    sheet.appendRow([
      safeCell(orderNumber),
      new Date(),
      safeCell(order.customer.name),
      safeCell(order.customer.phone),
      safeCell(order.customer.city),
      safeCell(order.customer.address),
      safeCell(productNames + " | " + productDetail),
      safeCell(quantities),
      order.subtotal,
      DELIVERY_FEE_MAD,
      order.subtotal + DELIVERY_FEE_MAD,
      "Paiement à la livraison",
      "Nouvelle",
      safeCell(order.customer.comments),
      order.requestId
    ]);
    SpreadsheetApp.flush();
    return jsonResponse({ success: true, orderNumber: orderNumber });
  } catch (error) {
    console.error("Commande RIHAL SOUSS non enregistrée: " + error.message);
    return jsonResponse({ success: false, error: error.message || "Erreur lors de l’enregistrement." });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function validateAndPrice(data) {
  if (!data || typeof data !== "object" || !data.customer || !Array.isArray(data.items)) throw new Error("Format de commande invalide.");
  if (String(data.website || "").trim()) throw new Error("Requête refusée.");
  var requestId = String(data.requestId || "");
  if (!/^[a-f0-9-]{36}$/i.test(requestId)) throw new Error("Clé de commande invalide.");
  var customer = {
    name: cleanText(data.customer.name, 100, "Nom"),
    phone: String(data.customer.phone || "").replace(/[\s().-]/g, ""),
    city: cleanText(data.customer.city, 80, "Ville"),
    address: cleanText(data.customer.address, 500, "Adresse"),
    comments: cleanText(data.customer.comments || "", 1000, "Commentaires", true)
  };
  if (!/^(?:(?:\+|00)212|0)([5-7]\d{8})$/.test(customer.phone)) throw new Error("Numéro de téléphone marocain invalide.");
  if (data.items.length < 1 || data.items.length > 22) throw new Error("Nombre de produits invalide.");
  var items = [];
  var seen = {};
  data.items.forEach(function (rawItem) {
    var id = String(rawItem && rawItem.id || "");
    var catalogItem = CATALOG[id];
    var quantity = Number(rawItem && rawItem.quantity);
    if (!catalogItem || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) throw new Error("Produit ou quantité invalide.");
    if (seen[id]) throw new Error("Chaque produit doit apparaître une seule fois.");
    seen[id] = true;
    items.push({
      name: catalogItem.name,
      originalPrice: catalogItem.originalPrice,
      discountPercent: Math.round((catalogItem.originalPrice - catalogItem.price) * 100 / catalogItem.originalPrice),
      quantity: quantity,
      unitPrice: catalogItem.price,
      lineTotal: catalogItem.price * quantity
    });
  });
  var subtotal = items.reduce(function (sum, item) { return sum + item.lineTotal; }, 0);
  if (!Number.isSafeInteger(subtotal) || subtotal <= 0) throw new Error("Montant de commande invalide.");
  return { requestId: requestId, customer: customer, items: items, subtotal: subtotal };
}

function cleanText(value, maxLength, label, optional) {
  var text = String(value == null ? "" : value).trim();
  if ((!optional && !text) || text.length > maxLength) throw new Error(label + " manquant ou trop long.");
  return text;
}

function getOrdersSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet && spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 1) throw new Error("La feuille Commandes n’est pas configurée. Lancez setupSheet().");
  var headers = sheet.getRange(1, 1, 1, HEADERS.length).getDisplayValues()[0];
  if (headers[0] !== HEADERS[0] || headers[REQUEST_ID_COLUMN - 1] !== HEADERS[REQUEST_ID_COLUMN - 1]) {
    throw new Error("Les en-têtes de la feuille Commandes sont incorrects. Lancez setupSheet().");
  }
  return sheet;
}

function findExistingRequest(sheet, requestId) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return "";
  var matches = sheet.getRange(2, REQUEST_ID_COLUMN, lastRow - 1, 1).createTextFinder(requestId).matchEntireCell(true).findNext();
  return matches ? String(sheet.getRange(matches.getRow(), 1).getDisplayValue()) : "";
}

function safeCell(value) {
  var text = String(value == null ? "" : value);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
