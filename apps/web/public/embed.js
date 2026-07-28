/**
 * Embedded Learning Library — Widget Loader
 *
 * Usage on a client's site:
 *
 *   <div id="ell-library" data-client="acme"></div>
 *   <script src="https://library.example.com/embed.js"></script>
 *
 * The script finds every element with an `ell-library` id (or
 * `data-ell-library` attribute), reads its `data-client` and optional
 * `data-book` / `data-chapter` attributes, and injects a responsive
 * iframe pointed at the hosted reader — so the host page never has to
 * know about the app's internal routes.
 */
(function () {
  var ORIGIN = (function () {
    var currentScript =
      document.currentScript ||
      document.querySelector('script[src*="embed.js"]');
    if (!currentScript) return "";
    var src = currentScript.getAttribute("src") || "";
    var match = src.match(/^(https?:\/\/[^/]+)/);
    return match ? match[1] : "";
  })();

  function buildUrl(host) {
    var client = host.getAttribute("data-client");
    var book = host.getAttribute("data-book");
    var chapter = host.getAttribute("data-chapter");
    if (!client) {
      console.error("[embedded-learning-library] Missing data-client attribute.");
      return null;
    }
    var path = "/" + client;
    if (book) {
      path += "/book/" + book;
      if (chapter) path += "/" + chapter;
    }
    return ORIGIN + path;
  }

  function mount(host) {
    var url = buildUrl(host);
    if (!url) return;

    var iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.title = "Embedded Learning Library";
    iframe.style.width = "100%";
    iframe.style.minHeight = host.getAttribute("data-height") || "760px";
    iframe.style.border = "0";
    iframe.style.borderRadius = "8px";
    iframe.setAttribute("loading", "lazy");
    iframe.setAttribute("allow", "clipboard-write");

    host.innerHTML = "";
    host.appendChild(iframe);
  }

  function init() {
    var hosts = document.querySelectorAll(
      "#ell-library, [data-ell-library]"
    );
    hosts.forEach(mount);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
