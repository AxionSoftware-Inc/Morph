const morphComponentFallbacks = {
  "components/site-header.html": `
    <header id="top" class="site-header" data-header>
      <a class="wordmark" href="index.html#top" aria-label="Morph home"><span class="wordmark-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>MORPH</span></a>
      <nav class="primary-nav" aria-label="Primary navigation"><a href="products.html">Products</a><a href="index.html#platform">Platform</a><a href="plugins.html">Plugins</a><a href="index.html#approach">Approach</a></nav>
      <div class="header-actions"><a class="text-button" href="index.html#contact">Talk to the team</a><button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark theme"><span class="theme-toggle-mark" aria-hidden="true"></span><span data-theme-label>Dark</span></button><button class="menu-button" type="button" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span><span class="sr-only">Open menu</span></button></div>
      <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation"><a href="products.html">Products</a><a href="index.html#platform">Platform</a><a href="plugins.html">Plugins</a><a href="index.html#approach">Approach</a><a class="button button-dark" href="index.html#contact">Start a conversation</a><button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark theme"><span class="theme-toggle-mark" aria-hidden="true"></span><span data-theme-label>Dark theme</span></button></nav>
    </header>`,
  "components/site-footer.html": `
    <footer class="site-footer">
      <div class="footer-top"><a class="wordmark footer-wordmark" href="index.html#top"><span class="wordmark-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>MORPH</span></a><p>Software for the built world.</p><a class="back-to-top" href="#top">Back to top <span>↟</span></a></div>
      <div class="footer-bottom"><span>© <span data-year></span> Morph Systems</span><div><a href="products.html">Products</a><a href="kanso.html">Kanso</a><a href="lumen.html">Lumen</a><a href="plugins.html">Plugins</a><a href="index.html#contact">Contact</a></div><span>Designed for the work ahead.</span></div>
    </footer>`,
  "components/landing-product-video.html": `
    <section id="products" class="products section-pad">
      <div class="section-intro reveal"><div class="section-kicker"><span>01</span><span>Product family</span></div><div><h2>Tools with a point of view.</h2><p>Two focused tools for the built world — connected by the moment when a model becomes a decision.</p><a class="inline-link" href="products.html">Explore the products <span>↗</span></a></div></div>
      <div class="landing-video-layout reveal reveal-delay">
        <div class="tablet-device" aria-label="Product animation playing inside a tablet frame"><div class="tablet-camera" aria-hidden="true"></div><div class="tablet-screen"><div class="video-frame"><iframe src="https://www.youtube.com/embed/qjBpxg67sEc?rel=0&modestbranding=1" title="Realtime architectural visualization animation" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div></div><div class="tablet-home-indicator" aria-hidden="true"></div></div>
        <aside class="video-side-note"><span class="eyebrow-muted">Featured reference / D5 Official</span><h3>See the model move<br /><em>before the room exists.</em></h3><p>A realtime architecture animation is a useful preview of the visual language behind Lumen. The product pages carry the full story.</p><div class="video-product-links"><a href="kanso.html"><span class="product-symbol">K</span><span><strong>Kanso</strong><small>Building information modeling</small></span><b>↗</b></a><a href="lumen.html"><span class="product-symbol lumen-symbol">L</span><span><strong>Lumen</strong><small>Real-time visualizer</small></span><b>↗</b></a></div><a class="source-link" href="https://www.youtube.com/watch?v=qjBpxg67sEc" target="_blank" rel="noreferrer">Open video source <span>↗</span></a></aside>
      </div>
    </section>`,
  "components/product-directory-kanso.html": `<a class="product-directory-card product-directory-kanso reveal" href="kanso.html"><div class="directory-card-copy"><span class="eyebrow"><span class="status-dot"></span>01 / Building information modeling</span><h2>Kanso</h2><p>The model, in your hand. A full mobile editor for geometry, data and documentation.</p><span class="directory-open">Open Kanso <b>↗</b></span></div><div class="product-art kanso-art directory-art" aria-hidden="true"><div class="kanso-ruler"><span>0</span><span>5</span><span>10</span><span>15</span></div><div class="kanso-plan"><span class="plan-wall wall-a"></span><span class="plan-wall wall-b"></span><span class="plan-wall wall-c"></span><span class="plan-wall wall-d"></span><span class="plan-door"></span><span class="plan-dim dim-a">4.20</span><span class="plan-dim dim-b">3.60</span></div><div class="kanso-side-panel"><span class="side-line active"></span><span class="side-line"></span><span class="side-line short"></span><span class="side-divider"></span><span class="side-line short"></span><span class="side-line"></span></div><div class="kanso-coordinates">KANSO / MODEL SPACE</div></div></a>`,
  "components/product-directory-lumen.html": `<a class="product-directory-card product-directory-lumen reveal" href="lumen.html"><div class="directory-card-copy"><span class="eyebrow"><span class="status-dot"></span>02 / Real-time visualizer</span><h2>Lumen</h2><p>See the idea in its light. A scene editor for realtime material, light and atmosphere.</p><span class="directory-open">Open Lumen <b>↗</b></span></div><div class="product-art lumen-art directory-art" aria-hidden="true"><div class="lumen-sky"></div><span class="lumen-sun"></span><span class="lumen-horizon"></span><span class="lumen-tower tower-a"></span><span class="lumen-tower tower-b"></span><span class="lumen-tower tower-c"></span><span class="lumen-tree tree-a"></span><span class="lumen-tree tree-b"></span><span class="lumen-ground"></span><div class="lumen-controls"><span>EXPOSURE</span><span class="control-track"><i></i></span><span>+0.3</span></div><div class="lumen-mode">REALTIME / EXTERIOR</div></div></a>`
};

(function mountMorphComponents() {
  async function getComponent(path) {
    try {
      const response = await fetch(path);
      if (response.ok) return response.text();
    } catch (_) {
      // file:// pages cannot fetch partials; use the embedded fallback below.
    }
    return morphComponentFallbacks[path] || "";
  }

  async function mount() {
    const placeholders = [...document.querySelectorAll("[data-component]")];
    await Promise.all(placeholders.map(async (placeholder) => {
      placeholder.outerHTML = await getComponent(placeholder.dataset.component);
    }));
    document.dispatchEvent(new CustomEvent("components:ready"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
