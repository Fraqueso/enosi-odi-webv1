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

  // 4. Call Funnel System, Installed, $2,997. Sold on the strategy call now, so it points at the application.
  callFunnelInstalledCheckout: "apply.html",

  // 5. Done-for-you, from $5k. The strategy-call application.
  doneForYouApply: "apply.html",

  // 6. Webinar Funnel System, coming next. Waitlist form.
  webinarWaitlist: "#",

  // ---------- VSL call funnel (/, /apply, /book, /booked, /not-a-fit) ----------
  // Application POST target: HQ "DFY Application" inbound webhook (hubuild-artifactswebhooks.json, key "application").
  // The pages also hard-code this URL as their fallback WEBHOOK constant; change both if the hook moves.
  applyWebhook: "https://services.leadconnectorhq.com/hooks/JdX1Y9BtAXNkYO342Hx2/webhook-trigger/5da1b0b4-424d-42a4-bee2-442381f6ac96",

  // Where /booked (call_booked) and /not-a-fit (dq_view) send their page events. EMPTY = nothing is sent.
  // Needs its own HQ inbound webhook (or an "event" branch on the Application workflow) before go-live.
  funnelEventsWebhook: "",

  // GHL "Strategy Call" calendar widget URL, e.g. https://api.leadconnectorhq.com/widget/booking/<calendarId>.
  // Set the calendar's redirect to https://enosiodi.com/booked. EMPTY = /book shows a labeled placeholder.
  strategyCallEmbed: "",
  // Full-page booking link for the "calendar not loading?" fallback. Usually the same calendar's public link.
  strategyCallUrl: "",

  // Wistia media IDs (player color is forced to the site accent #dc4519). EMPTY = labeled 16:9 placeholder.
  vslWistiaId: "",
  bookedWistiaId: "",
  breakout1WistiaId: "",
  breakout2WistiaId: "",
  breakout3WistiaId: "",

  // Support inbox.
  supportEmail: "mailto:support@enosiodi.com"
};
