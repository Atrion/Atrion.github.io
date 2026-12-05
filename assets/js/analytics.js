/* Google Analytics 4 (free) for Musings from Gravel Hill.
   Property: blog.fromgravelhill.ca (From Gravel Hill Enterprises account, fromgravelhill@gmail.com).
   Set the Measurement ID once here; every page loads this file.
   Built and maintained by From Gravel Hill Enterprises - https://fromgravelhill.ca/
*/
(() => {
  const GA_ID = "G-N101NENS17";
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return;
  // Only count visits on the live site (skips local testing and GitHub preview URLs).
  if (!/^(www\.)?blog\.fromgravelhill\.ca$/.test(location.hostname)) return;
  // Respect the browser's Do Not Track / Global Privacy Control signals.
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID, {
    allow_google_signals: false,            // no cross-device / demographics tracking
    allow_ad_personalization_signals: false // never used for ads
  });
})();
