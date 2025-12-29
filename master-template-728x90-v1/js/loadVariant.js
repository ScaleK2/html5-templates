(function () {
  var params = new URLSearchParams(window.location.search);

  // URL: index.html?v=fenix
  var variant = (params.get("v") || "instinct").toLowerCase();

  // Whitelist variants
  var allowed = {
    fenix: true,
    instinct: true
  };

  if (!allowed[variant]) {
    console.warn("Unknown variant:", variant, "– falling back to instinct");
    variant = "instinct";
  }

  var script = document.createElement("script");
  script.src = "variants/config_" + variant + ".js";

  script.onload = function () {
    if (typeof window.CONFIG === "undefined") {
      console.error("CONFIG not defined in", script.src);
    }
  };

  script.onerror = function () {
    console.error("Failed to load variant config:", script.src);
  };

  document.head.appendChild(script);
})();