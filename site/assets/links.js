/*
  Enosi Odi: every buy, download, apply and waitlist button on the site
  reads its URL from this one object. Swap the "#" placeholders for the real
  GHL order-form / form / calendar URLs when they exist. Nothing else changes.

  In the HTML, a button opts in with data-link="<key>".
*/
window.ENOSI_LINKS = {
  // 1. Show-Rate Engine (lite), free snapshot. GHL form or free order form that delivers the share link.
  showRateEngineFree: "#",

  // 2. AI Booked-Call Setter, $29. GHL order form.
  aiSetterCheckout: "#",

  // 3. High-Ticket Call Funnel System, $997 one-time. GHL order form.
  callFunnelCheckout: "#",

  // 4. Call Funnel System, Installed, $2,997. GHL order form (or deposit form).
  callFunnelInstalledCheckout: "#",

  // 5. Done-for-you, from $5k. Application form / booking funnel.
  doneForYouApply: "#",

  // 6. Webinar Funnel System, coming next. Waitlist form.
  webinarWaitlist: "#",

  // Support inbox.
  supportEmail: "mailto:support@enosiodi.com"
};
