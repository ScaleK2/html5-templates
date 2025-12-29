(function () {

  function bannerClick() {
    if (window.clickTag) {
      window.open(clickTag, "_blank");
    }
  }

  function applyConfig() {
    if (typeof CONFIG === "undefined") {
      console.error("CONFIG missing");
      return;
    }

    // Assets
    document.getElementById("bg").src = CONFIG.assets.background;
    document.getElementById("logo").src = CONFIG.assets.logo;

    var product = document.getElementById("product");
    product.src = CONFIG.assets.product;
    product.style.opacity = 1;

    var cta = document.getElementById("cta");
    cta.textContent = CONFIG.copy.ctaText || "";

    // Copy
    var headline = document.getElementById("headline");
    headline.textContent = CONFIG.copy.headline || "";

    // Layout
    headline.style.left = CONFIG.layout.headlineX + "px";
    headline.style.top = CONFIG.layout.headlineY + "px";
    headline.style.width = CONFIG.layout.headlineWidth + "px";

    product.style.left = CONFIG.layout.productX + "px";
    product.style.top = CONFIG.layout.productY + "px";

    // Product sizing (optional knob)
    if (CONFIG.layout.productWidth) {
  	product.style.width = CONFIG.layout.productWidth + "px";
  	product.style.height = "auto";
}

    // CTA layout (optional knobs)
    cta.style.left = (CONFIG.layout.ctaX || 0) + "px";
    cta.style.top = (CONFIG.layout.ctaY || 0) + "px";
    if (CONFIG.layout.ctaWidth) cta.style.width = CONFIG.layout.ctaWidth + "px";

}


  function animate() {
    if (typeof TweenMax === "undefined") {
      console.error("GSAP not loaded");
      return;
    }

    var tl = new TimelineMax();

    tl.set(["#headline", "#product", "#cta"], { opacity: 0, y: 10 });

    tl.to("#headline", CONFIG.timing.in, { opacity: 1, y: 0 })
      .to("#product", CONFIG.timing.in, { opacity: 1, y: 0 }, "-=0.25")
      .to("#cta", 0.5, { opacity: 1, y: 0 }, "+=0.15");
  }

  function init() {
    applyConfig();
    document.getElementById("container").addEventListener("click", bannerClick);
    animate();
  }

  window.addEventListener("load", init);

})();