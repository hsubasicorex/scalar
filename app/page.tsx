const services = [
  { number: "01", title: "Structural Steel Erection", copy: "Installation of columns, beams, joists and bracing in accordance with the contract drawings and project erection sequence.", image: "/media/service-erection.jpg" },
  { number: "02", title: "Metal Roof Systems", copy: "Installation of commercial metal roof panels, insulated panel systems, trim, closures and flashing.", image: "/media/service-roofing.jpg" },
  { number: "03", title: "Metal Wall Systems", copy: "Installation of insulated metal wall panels, exterior metal cladding, trim, closures and framed-opening details.", image: "/media/service-envelope.jpg" },
];

const process = [
  ["01", "Scope Review", "We review drawings, specifications, bid packages, inclusions and exclusions before submitting a proposal."],
  ["02", "Preconstruction", "Site access, crane locations, delivery sequence, lifts and manpower requirements are reviewed before mobilization."],
  ["03", "Steel Erection", "Structural members are received and erected in the planned sequence, with field progress coordinated to the project schedule."],
  ["04", "Roof & Wall Panels", "Specified roof panels, wall panels, trim, closures and flashing are installed to complete the contracted enclosure scope."],
];

const gallery = [
  ["/media/gallery-aerial.jpg", "Aerial view of structural framing and roof progress", "Structure + Roof"],
  ["/media/gallery-frame.jpg", "Wide-span industrial steel frame", "Wide-Span Framing"],
  ["/media/gallery-envelope.jpg", "Completed commercial metal wall system", "Building Envelope"],
  ["/media/gallery-detail.jpg", "Bolted structural steel roof assembly", "Connection Detail"],
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <video className="hero-media hero-desktop-video" autoPlay muted loop playsInline poster="/media/hero-steel.jpg" aria-label="Large commercial steel building under construction">
          <source src="/media/hero-desktop.m4v" type="video/mp4" />
        </video>
        <video className="hero-media hero-mobile-video" autoPlay muted loop playsInline poster="/media/hero-steel.jpg" aria-label="Aerial view of a commercial steel frame under construction">
          <source src="/media/hero-mobile.m4v" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Scalar Structures home">
            <span className="brand-mark">S</span><span className="brand-name">SCALAR</span><span className="brand-sub">STRUCTURES</span>
          </a>
          <nav aria-label="Primary navigation"><a href="#capabilities">Capabilities</a><a href="#approach">Approach</a><a href="#contact">Contact</a></nav>
          <a className="header-cta" href="mailto:estimating@scalarstructures.com">Send Plans <span aria-hidden="true">↗</span></a>
        </header>
        <div className="hero-content">
          <p className="eyebrow"><span /> Steel Erection · Metal Roof &amp; Wall Systems</p>
          <h1>Built to scale.<br /><em>Built to stand.</em></h1>
          <p className="hero-copy">Structural steel erection and commercial metal panel installation for general contractors, steel fabricators and building owners across New Jersey, New York and Pennsylvania.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:estimating@scalarstructures.com">Request an Estimate <span>↗</span></a>
            <a className="button button-quiet" href="#capabilities">Explore Capabilities <span>↓</span></a>
          </div>
        </div>
        <div className="hero-rail" aria-label="Service area and focus">
          <div><small>Service Area</small><strong>NJ · NY · PA</strong></div><div><small>Core Scope</small><strong>Structure → Envelope</strong></div><div><small>Project Focus</small><strong>Commercial · Industrial</strong></div>
        </div>
      </section>
      <section className="capabilities" id="capabilities">
        <div className="section-intro">
          <p className="eyebrow dark"><span /> Contracted scopes</p>
          <h2>One structure.<br />One envelope.<br /><em>One accountable team.</em></h2>
          <p id="approach">Structural framing, roof panels and wall panels can be priced as individual scopes or coordinated under one subcontract.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-image-wrap"><img src={service.image} alt="" className="service-image" /><span>{service.number}</span></div>
              <h3>{service.title}</h3><p>{service.copy}</p><a href="mailto:estimating@scalarstructures.com">Discuss your scope <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="proof-section">
        <div className="proof-image"><img src="/media/scale-warehouse.jpg" alt="Large industrial warehouse steel framing under construction" /><span>Built for demanding commercial and industrial scopes.</span></div>
        <div className="proof-copy">
          <p className="eyebrow dark"><span /> From frame to enclosure</p>
          <h2>One subcontract. Defined responsibility.</h2>
          <p>When structural steel and metal panel installation are awarded together, delivery sequence, crane access and trade interfaces can be reviewed under one field plan.</p>
          <dl><div><dt>01</dt><dd>Defined inclusions and exclusions</dd></div><div><dt>02</dt><dd>Coordinated erection sequence</dd></div><div><dt>03</dt><dd>Direct field communication</dd></div></dl>
        </div>
      </section>

      <section className="process-section">
        <div className="process-heading"><p className="eyebrow"><span /> Project sequence</p><h2>From bid documents<br />to field installation.</h2></div>
        <div className="process-list">
          {process.map(([number,title,copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>

      <section className="planning-section">
        <div className="planning-copy"><p className="eyebrow dark"><span /> Preconstruction review</p><h2>Review the scope before the crew arrives.</h2><p>Before mobilization, we review the contract drawings, specifications, site access, delivery requirements, crane and lift needs, erection sequence and interfaces with adjacent trades.</p><a className="text-link" href="mailto:estimating@scalarstructures.com?subject=Project%20Plans%20for%20Review">Send plans for review <span>↗</span></a></div>
        <img src="/media/planning.jpg" alt="Construction professionals reviewing project details on site" />
      </section>

      <section className="safety-section">
        <img src="/media/safety-worker.jpg" alt="Steel worker wearing fall protection equipment" />
        <div><p className="eyebrow"><span /> Site safety</p><h2>Hazards are reviewed with the work plan.</h2><p>Fall protection requirements, lift access, crane activity, material handling and work-area conditions are reviewed as part of mobilization and daily field coordination.</p><ul><li>Fall protection planning</li><li>Lift and access review</li><li>Crane-area coordination</li><li>Daily field communication</li></ul></div>
      </section>

      <section className="gallery-section">
        <div className="gallery-heading"><p className="eyebrow dark"><span /> Scope overview</p><h2>Structural framing.<br />Roof and wall systems.</h2><p>Representative industry imagery showing the types of commercial and industrial construction included in our service scope.</p></div>
        <div className="gallery-grid">{gallery.map(([src,alt,label],index)=><figure className={`gallery-${index+1}`} key={src}><img src={src} alt={alt}/><figcaption><span>{String(index+1).padStart(2,"0")}</span>{label}</figcaption></figure>)}</div>
      </section>

      <section className="region-section"><p>Serving commercial and industrial projects across</p><div><span>New Jersey</span><span>New York</span><span>Pennsylvania</span></div></section>
      <section className="contact-band" id="contact">
        <p>Plans ready?</p><h2>Let’s price the work.</h2>
        <div className="contact-lines">
          <a href="mailto:estimating@scalarstructures.com"><small>Email</small><strong>estimating@scalarstructures.com</strong><span>↗</span></a>
          <a href="tel:+15513796083"><small>Phone</small><strong>+1 551 379 6083</strong><span>↗</span></a>
          <a href="https://maps.google.com/?q=239+New+Road+Ste+B210+Parsippany+NJ+07054" target="_blank" rel="noreferrer"><small>Office</small><strong>239 New Road, Ste B210<br/>Parsippany, NJ 07054</strong><span>↗</span></a>
        </div>
      </section>
    </main>
  );
}
