import FakeCountdown from '../components/FakeCountdown';

export default function UglyHero() {
  return (
    <section id="top" className="garish" aria-label="A painfully familiar funnel">
      <div className="specimen-frame">
        <span className="frame-label">Be honest</span>
        <h1 className="frame-h1">Does your funnel look like this?</h1>
        <p className="frame-sub">You have seen this one. You might have built this one.</p>
        <p className="frame-cue">scroll down &#8595;</p>
      </div>

      <div className="exhibit-label">Exhibit A: a funnel we did not make</div>

      <div className="dfy-topbar">
        <span className="t">Book Your FREE Demo Call To Have Us Run Your Funnels</span>
        <span className="dfy-callbtn">Book Your Call Now<small>DONE FOR YOU ADS + FUNNELS</small></span>
      </div>
      <div className="dfy-yellowbar">
        Have Questions About This Exciting Offer? Call Us Now: <span className="dfy-phone">(602) 555-0142</span>
      </div>
      <div className="dfy-guaranteebar">🏆 Funnels That Convert Or You DO NOT Pay</div>

      <div className="dfy-stage">
        <div className="dfy-card">
          <div className="dfy-copy">
            <h2 className="garish-headline">Get A <span className="hl">9-Figure</span> Leading Funnel Agency</h2>
            <p className="dfy-body">
              Running your funnels, <span className="hl">scaling you</span> profitably and consistently
              <span className="hl"> month after month</span>, and hitting that <span className="hl">6/7 figure mark!</span>
            </p>
            <p className="dfy-body">
              We also write and create your <span className="hl">ads, funnels, landing pages, emails,</span>
              and edit your <span className="hl">video ads</span> to push out world-class funnels that convert.
            </p>
            <p className="guru-eyebrow">⏰ This demo slot expires in</p>
            <FakeCountdown start={299} />
          </div>

          <div className="dfy-media">
            <div className="dfy-guru"><span>🫵</span>founder.jpg<br />(pointing at his own revenue)</div>
            <div className="dfy-dash dfy-dash-a">
              <div className="lbl">Total sales</div>
              <div className="big">$105.1k</div>
              <div className="sub">▲ 13 orders today</div>
              <div className="dfy-bars"><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
            <div className="dfy-dash dfy-dash-b">
              <div className="lbl">Pipeline value</div>
              <div className="big">$6,667,050</div>
              <div className="sub">▲ 159.29%</div>
            </div>
            <div className="dfy-dash dfy-dash-c">
              <div className="lbl">Total sales over time</div>
              <div className="big">$497,502.66</div>
              <div className="sub">▲ 5,871 orders</div>
              <div className="dfy-bars"><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
          </div>
        </div>

        <div className="dfy-cta-wrap">
          <button className="garish-buy" type="button">
            Book Your Call Now<small>DONE FOR YOU FUNNELS [ ROI OR DO NOT PAY ]</small>
          </button>
        </div>
      </div>

      <div className="guru-logos">
        <span className="lbl">As seen on</span>
        <span className="guru-logo">FORBES</span>
        <span className="guru-logo">Entrepreneur</span>
        <span className="guru-logo">YAHOO!</span>
        <span className="guru-logo">INC</span>
      </div>

      <div className="garish-marquee">
        <span>⭐ $100M+ generated ⭐ 53 brands scaled to 7 and 8 figures ⭐ ROI or you do not pay ⭐ only 3 slots left this week ⭐ as featured in forbes (we wish) ⭐ </span>
      </div>
    </section>
  );
}
