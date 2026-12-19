/* Affiliate links. Paste your tracking links between the quotes, then re-upload this file.
   A box is shown under the results ONLY for the links you fill in. Leave blank to show nothing. */
window.AFFILIATE_LINKS = {
  wise: "",      // e.g. your Wise partner link
  remitly: "",   // e.g. your Remitly partner link
  xe: "",        // e.g. your Xe partner link
  instarem: ""   // e.g. your Instarem partner link
};

(function () {
  var NAMES = { wise: "Wise", remitly: "Remitly", xe: "Xe", instarem: "Instarem" };
  var T = {
    en: { h: "Sending your money home?", p: "Compare ways to transfer your settlement abroad:", d: "Affiliate links: we may earn a commission at no cost to you." },
    ar: { h: "تريد تحويل أموالك إلى بلدك؟", p: "قارن طرق تحويل مستحقاتك إلى الخارج:", d: "روابط تابعة: قد نحصل على عمولة دون أي تكلفة عليك." }
  };
  window.renderAffiliates = function (links) {
    var lang = document.documentElement.lang === "ar" ? "ar" : "en";
    var anchor = document.getElementById("result");
    if (!anchor || document.getElementById("aff-box")) return;
    var items = Object.keys(NAMES).filter(function (k) { return links[k] && /^https:\/\//.test(links[k]); });
    if (!items.length) return;
    var box = document.createElement("div");
    box.id = "aff-box"; box.className = "card";
    box.innerHTML = "<strong>" + T[lang].h + "</strong><p>" + T[lang].p + "</p><ul>" +
      items.map(function (k) { return '<li><a href="' + links[k] + '" rel="sponsored noopener" target="_blank">' + NAMES[k] + "</a></li>"; }).join("") +
      '</ul><p style="font-size:.85rem;color:#5d6877">' + T[lang].d + "</p>";
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  };
  window.renderAffiliates(window.AFFILIATE_LINKS);
})();
