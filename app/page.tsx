export default function Home() {
  return (
    <main>
      <header className="navbar">
        <ul>
          <li><a href="#">Store</a></li>
          <li><a href="#">Mac</a></li>
          <li><a href="#">iPad</a></li>
          <li><a href="#">iPhone</a></li>
          <li><a href="#">Watch</a></li>
          <li><a href="#">Vision</a></li>
          <li><a href="#">AirPods</a></li>
          <li><a href="#">TV & Home</a></li>
          <li><a href="#">Entertainment</a></li>
          <li><a href="#">Accessories</a></li>
          <li><a href="#">Support</a></li>
        </ul>
      </header>
      <section className="hero dark">
        <h1>iPhone 16 Pro</h1>
        <p>Titanium. Built for Apple Intelligence.</p>
        <div className="cta">
          <a href="#">Learn more &gt;</a>
          <a href="#">Buy &gt;</a>
        </div>
        <img
          src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-16-pro-finish-select-202409-6-9inch-naturaltitanium?wid=2560&hei=1440&fmt=jpeg&qlt=95&.v=1724805596123"
          alt="iPhone 16 Pro"
          className="hero-img"
        />
      </section>
      <section className="hero light">
        <h1>iPhone 16</h1>
        <p>A total powerhouse.</p>
        <div className="cta dark">
          <a href="#">Learn more &gt;</a>
          <a href="#">Buy &gt;</a>
        </div>
        <img
          src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-finish-select-202409-6-9inch-blacktitanium?wid=2560&hei=1440&fmt=jpeg&qlt=95&.v=1724678415512"
          alt="iPhone 16"
          className="hero-img"
        />
      </section>
      <section className="grid">
        <div className="card light">
          <h2>Apple Watch</h2>
          <p>Fine-tuned for life.</p>
          <img
            src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/45-cell-alum-silver-sport-band-storm-blue-s9?wid=2000&hei=2000&fmt=jpeg&qlt=95&.v=1693325586544"
            alt="Apple Watch"
          />
        </div>
        <div className="card dark">
          <h2>MacBook Pro</h2>
          <p>Mind-blowing. Head-turning.</p>
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.9vXy5w9KSxfmb_ua-5viaAHaEK?w=321&h=180&c=7&r=0&o=7&dpr=1.2&pid=1.7&rm=3"
            alt="MacBook Pro"
          />
        </div>
      </section>
      <footer className="footer">
        <p>© 2026 Apple Clone — For Educational Purposes Only.</p>
      </footer>

    </main>
  );
}
