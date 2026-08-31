(function () {
  if (document.getElementById("consult-pay-bar")) return;

  var css = document.createElement("style");
  css.textContent =
    "#consult-pay-bar{position:fixed;left:0;right:0;bottom:0;z-index:40;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding:12px 20px;background:#1a140c;color:#f4efe6;font-family:IBM Plex Sans,Segoe UI,sans-serif;box-shadow:0 -8px 24px rgba(0,0,0,.25)}" +
    "#consult-pay-bar .k{letter-spacing:.08em;text-transform:uppercase;font-size:10px;color:#c4a574;margin:0}" +
    "#consult-pay-bar strong{display:block;font-size:15px}" +
    "#consult-pay-bar p{margin:2px 0 0;color:#b7ada0;font-size:12px}" +
    "#consult-pay-bar .btns{display:flex;gap:8px;flex-wrap:wrap}" +
    "#consult-pay-bar a{text-decoration:none;font-weight:700;border-radius:999px;padding:8px 14px;white-space:nowrap;font-size:14px}" +
    "#consult-pay-bar .pay{background:#c4a574;color:#1a140c}" +
    "#consult-pay-bar .ghost{background:transparent;color:#f4efe6;border:1px solid #3a342c}" +
    "#vince-money-bar{display:none !important}";
  document.head.appendChild(css);

  var bar = document.createElement("div");
  bar.id = "consult-pay-bar";
  bar.innerHTML =
    '<div><div class="k">Safety Snapshot</div><strong>Pay $149 before the walk</strong><p>Zelle 916-634-2083 · not a Cal/OSHA certificate</p></div>' +
    '<div class="btns"><a class="pay" href="tel:+19166342083">Call / Zelle</a><a class="ghost" href="index.html#contact">Book</a></div>';
  document.body.appendChild(bar);
})();
