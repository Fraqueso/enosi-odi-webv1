import FakeCountdown from '../components/FakeCountdown';
import FakeSalesPopup from '../components/FakeSalesPopup';

export default function UglyHero() {
  return (
    <section id="top" className="garish" aria-label="The ugly funnel">
      <div className="garish-badge">AS SEEN ON: Forbes? (we wish)</div>
      <div className="garish-badge">100% NOT A SCAM</div>
      <h1 className="garish-headline">Does your funnel look like this?</h1>
      <p style={{ fontWeight: 'bold', color: '#fff' }}>
        WORLD'S #1 FUNNEL!!! (according to us)
      </p>
      <div style={{ margin: '1rem 0' }}>
        OFFER EXPIRES IN <FakeCountdown start={299} />
      </div>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
        <span className="garish-starburst">FREE</span>
        <button className="garish-buy" type="button">BUY NOW!!!</button>
        <FakeSalesPopup />
      </div>
      <p className="garish-review">"This changed my life" - J*** D***, ***</p>
      <p className="garish-review">"5 stars no notes" - Anonymous, somewhere</p>
      <div className="garish-marquee"><span>LIMITED SPOTS (since 2021) - ACT NOW - $9,997 VALUE - YOURS FREE - </span></div>
      <p style={{ fontSize: '0.8rem', color: '#fff' }}>You are visitor #0000147</p>
    </section>
  );
}
