import ContactForm from "../components/ContactForm";

const services = [
  ["Business websites", "Clear, professional sites that explain what you do and make it easy to contact you."],
  ["Landing pages", "Focused pages for ads and campaigns, built to turn visitors into enquiries."],
  ["E-commerce websites", "Shopify stores with custom themes, payments and shipping connected."],
  ["Website maintenance", "Updates, backups, security checks and uptime monitoring every month."],
];
const build = [["Landing page", "$900", ["One focused page", "Lead form saved to Supabase", "GA4 conversion tracking"]],
  ["Business website", "$2,400", ["Up to 8 pages", "On-page SEO and Search Console", "Google Workspace email setup"], 1],
  ["Shopify store", "$4,500", ["Custom theme", "Up to 50 products", "Payments and shipping setup"]]];
const care = [["Essential", "$79/mo", ["Updates and backups", "Uptime monitoring", "1 hour of changes"]],
  ["Growth", "$199/mo", ["Everything in Essential", "Monthly GA4 report", "4 hours of changes"], 1],
  ["Premium", "$449/mo", ["Everything in Growth", "4-hour support reply", "10 hours of changes"]]];

const Plans = ({ title, items }) => (
  <>
    <h3 className="sub">{title}</h3>
    <div className="grid">{items.map(([n, p, f, feat]) => (
      <div key={n} className={"card" + (feat ? " feat" : "")}><h3>{n}</h3><div className="price">{p}</div>
        <ul>{f.map((x) => <li key={x}>{x}</li>)}</ul></div>))}</div>
  </>
);

export default function Home() {
  return (
    <>
      <header><div className="wrap bar"><a className="logo" href="#top">◇ Lattice Digital</a>
        <nav><a href="#services">Services</a><a href="#pricing">Pricing</a><a href="#contact" className="btn sm">Get a quote</a></nav></div></header>
      <main id="top">
        <section className="hero"><div className="wrap">
          <h1>Websites built with the care of a luxury brand.</h1>
          <p>We design, build and maintain business websites, landing pages and Shopify stores. Fast, secure, found on Google and looked after after launch.</p>
          <a className="btn" href="#contact">Start your project</a></div></section>
        <section id="services"><div className="wrap"><h2>Four services, one team</h2>
          <div className="grid">{services.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
        <section id="pricing" className="alt"><div className="wrap"><h2>Clear pricing</h2>
          <Plans title="One-time build" items={build} /><Plans title="Monthly care" items={care} /></div></section>
        <section id="contact" className="deep"><div className="wrap two">
          <div><h2>Tell us about your project</h2><p>We reply within one working day with next steps and a price range.</p></div>
          <ContactForm /></div></section>
      </main>
      <footer><div className="wrap">© 2026 Lattice Digital. All rights reserved.</div></footer>
    </>
  );
}
