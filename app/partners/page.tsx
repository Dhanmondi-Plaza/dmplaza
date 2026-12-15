import './partners.css';

export const metadata = {
  title: 'Partner with DM Plaza | Jamaica, Queens',
  description: 'Explore vendor, event and community partnerships with DM Plaza on Hillside Avenue in Jamaica, Queens.',
  alternates: {canonical: '/partners'},
};

const partners = [
  'Food & beverage brands', 'Specialty retail', 'Dessert & pastry', 'Wellness products',
  'Event vendors', 'Florists & decorators', 'DJs & performers', 'Photographers & creators',
  'Cakes & confections', 'Henna & beauty artists', 'Pop-ups & activations', 'Community collaborators',
];

const opportunities = [
  ['Introductions across the plaza', 'A guest who tries your dessert at Meridian Hill could find it again on the shelves at Nature’s Bazaar.'],
  ['Event partnerships', 'Introduce your work to families planning weddings, birthdays and cultural celebrations in Queens.'],
  ['Retail placement', 'Pitch a pantry staple, drink or specialty product for the shelves at Nature’s Bazaar.'],
  ['Vendor stories', 'Show neighbors how you make your products through interviews, short videos and event coverage.'],
  ['Tastings & pop-ups', 'Bring a new recipe or product to a tasting and hear directly from local shoppers.'],
  ['Long-term partnerships', 'Start with a small collaboration and explore repeat orders, seasonal launches or recurring events together.'],
];

export default function Partners() {
  return <main className="partnership">
    <header className="plaza-masthead">
      <p className="directory-kicker">Partnerships at DM Plaza</p>

      <h1>Partner with<br/><em>the ecosystem.</em></h1>
      <p>We’re looking for food and beverage brands, specialty retailers, event vendors, artists and community groups to help shape DM Plaza on Hillside Avenue.</p>
      <p>If you’re building something in Queens, we’d like to hear what a lasting partnership could look like.</p>
      <a href="#contact">Get in touch ↓</a>
    </header>
    <div className="partner-wrap">
      <section>
        <h2>Who we work with</h2>
        <ul>{partners.map(name => <li key={name}>{name}</li>)}</ul>
      </section>
      <section>
        <h2>What partners get</h2>
        <ol>{opportunities.map(([name, description], i) => <li key={name}>
          <span aria-hidden="true">0{i+1}</span>
          <h3>{name}</h3>
          <p>{description}</p>
        </li>)}</ol>
      </section>
      <section id="contact">
        <h2>Get in touch</h2>
        <p>Tell us what you make or do, which business you’d like to work with and how to reach you.</p>
        <div className="partner-mail">
          <a href="mailto:info@dhanmondiplaza.com?subject=Partnership%20Inquiry%20%E2%80%94%20DM%20Plaza">Email a partnership idea ↗</a>
          <a href="mailto:info@dhanmondiplaza.com?subject=Vendor%20Inquiry%20%E2%80%94%20DM%20Plaza">Email a vendor inquiry ↗</a>
        </div>
      </section>
    </div>
  </main>;
}
