import FakeCountdown from '../components/FakeCountdown';
import FakeSalesPopup from '../components/FakeSalesPopup';

export default function UglyHero() {
  return (
    <section id="top" className="garish" aria-label="A painfully familiar funnel">
      <div className="specimen-frame">
        <span className="frame-label">Be honest</span>
        <h1 className="frame-h1">Does your funnel look like this?</h1>
        <p className="frame-sub">Keep scrolling. You have seen this exact page a hundred times. It might be yours.</p>
      </div>

      <div className="guru-bar">🔥 Limited time: enrollment closes tonight at midnight 🔥</div>

      <p className="guru-eyebrow">Attention: 6 and 7 figure entrepreneurs</p>
      <h2 className="garish-headline">Turn your expertise into a <span className="hl">$100K / month</span> machine</h2>
      <p className="guru-sub">The exact 3 step system my students use to scale past seven figures without ads, funnels, or working more than 4 hours a week. 🚀</p>

      <div className="guru-video"><span>VSL 47:13 · your video will autoplay (and unmute itself)</span></div>

      <div className="hero-row">
        <span className="garish-starburst">SAVE 90% TODAY</span>
        <FakeSalesPopup />
      </div>

      <p className="guru-eyebrow">⏰ This price disappears in</p>
      <div><FakeCountdown start={299} /></div>

      <div className="hero-cta-wrap">
        <button className="garish-buy" type="button">Yes, I want in. BUY NOW 🚀</button>
      </div>

      <div className="guru-logos">
        <span className="lbl">As seen on</span>
        <span className="guru-logo">FORBES</span>
        <span className="guru-logo">Entrepreneur</span>
        <span className="guru-logo">YAHOO!</span>
        <span className="guru-logo">INC</span>
      </div>

      <p className="garish-review">"This changed my life and my income. I made my whole investment back in 9 days." J*** D***, verified buyer</p>
      <p className="garish-review">"Best decision I ever made. I would give it 10 stars if I could." Anonymous, somewhere</p>

      <div className="guru-stack">
        <div className="row"><span>The Core Program</span><span className="v">$4,997</span></div>
        <div className="row"><span>Bonus: my secret swipe file</span><span className="v">$2,000</span></div>
        <div className="row"><span>Bonus: 47 plug-and-play templates</span><span className="v">$1,500</span></div>
        <div className="row"><span>Bonus: the private inner-circle community</span><span className="v">$1,500</span></div>
        <div className="total">
          <span className="was">Total value: $9,997</span>
          <span className="now">Today: $497</span>
        </div>
      </div>

      <div className="hero-badges">
        <span className="garish-badge">🔒 100% secure checkout</span>
        <span className="garish-badge">✅ 30 day guarantee</span>
        <span className="garish-badge">💯 not a scam</span>
      </div>

      <div className="garish-marquee">
        <span>⭐ 14,000+ students ⭐ as featured in forbes (we wish) ⭐ only 3 spots left ⭐ $9,997 value yours free ⭐ act now before it is gone ⭐ </span>
      </div>

      <p className="hero-fineprint">You are visitor #0000147 · 3 people are looking at this right now</p>
    </section>
  );
}
