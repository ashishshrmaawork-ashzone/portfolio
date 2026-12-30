import hero from "./hero.module.css";
import directory from "@/app/services/directory.module.css";
import Link from "next/link";
import { HomepageScripts } from "@/components/homepage-scripts";
import { HomePortfolioSection } from "@/components/home-portfolio-section";

export function Homepage() {
  return (
    <>
      <main className="main-page-wrapper">
        <HeroSection />
        <ServicesSection />
        <HomePortfolioSection />
        <ResumeSection />
        <TestimonialsSection />
        <ContactSection />
        <HomepageDecorations />
      </main>
      <QuoteModal />
      <HomepageScripts />
    </>
  );
}

const heroTechnologies = [
  ["PHP", <path key="php" d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" />],
  ["Laravel", <path key="laravel" d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10L3 7m9 5 9-5m-9 5v10" />],
  ["React", <g key="react">
    {[0, 60, 120].map(angle => <ellipse key={angle} cx="12" cy="12" rx="11" ry="4" transform={`rotate(${angle} 12 12)`} />)}
    <circle cx="12" cy="12" r="1" />
  </g>],
  ["Next.js", <path key="next" d="M3 3h18v18H3z M7 8l4 4-4 4m6 0h4" />],
  ["SQL", <g key="sql"><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" /></g>],
  ["CodeIgniter", <path key="ci" d="M12 2c3 7-4 7-2 12 2-1 4-3 5-6 8 9 4 14-3 14-8 0-12-8 0-20Z" />],
] as const;

function HeroSection() {
  return (
    <section id="home" className={hero.cover} aria-labelledby="page-top">
      <div className={hero.wrap}>
        <div className={hero.copy}>
          <div className={hero.role}>Full Stack Developer</div>
          <h1 id="page-top">Hi, I&rsquo;m <span>Ashish Sharma.</span></h1>
          <p id="about">
            I build websites and web apps with React, Next.js, PHP and WordPress.
            I also handle hosting, performance and updates after launch.
          </p>
          <div className={hero.actions}>
            <a href="#portfolio">View my work <span aria-hidden="true">↗</span></a>
            <a href="#contacts">Start a project <span aria-hidden="true">&rarr;</span></a>
          </div>
          <Link className={hero.resume} href="/resume">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
            </svg>
            Download resume
          </Link>
        </div>
        <div className={hero.visual} aria-hidden="true">
          <div className={hero.editor}>
            <div className={hero.bar}><i />portfolio.ts</div>
            <div className={hero.code}>
              <div><b>const</b> developer = {"{"}</div>
              <div>  name: <span>&quot;Ashish Sharma&quot;</span>,</div>
              <div>  frontend: <span>&quot;React + Next.js&quot;</span>,</div>
              <div>  backend: <span>&quot;PHP + Node.js&quot;</span>,</div>
              <div>  cms: <span>&quot;WordPress&quot;</span></div>
              <div>{"};"}</div>
            </div>
            <div className={hero.prompt}><span>$</span> npm run build</div>
          </div>
          <div className={hero.badge}><span>&#10003;</span> Build successful</div>
        </div>
        <div className={hero.tech} aria-hidden="true">
          {heroTechnologies.map(([name, icon]) => (
            <span key={name}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">{icon}</svg>
              {name}
            </span>
          ))}
        </div>
        <dl className={hero.stats}>
          <div><dt>Years of experience</dt><dd>10+</dd></div>
          <div><dt>Projects delivered</dt><dd>50+</dd></div>
          <div><dt>Technical support</dt><dd>24/7</dd></div>
        </dl>
      </div>
    </section>
  );
}

const homeServices = [
  ["frontend", "Frontend Development", "React, Next.js, JavaScript, HTML, CSS and Tailwind CSS.", "nextjs-development", "M3 4h18v16H3z M3 9h18 M9 9v11"],
  ["backend", "Backend Development", "Node.js, Express, PHP, SQL, NoSQL and API integrations.", "php-development", "M3 3h18v7H3z M3 14h18v7H3z M7 6.5h1 M7 17.5h1"],
  ["commerce", "E-Commerce Development", "WooCommerce, Shopify and custom online stores.", "ecommerce-development", "M2 3h3l3 12h11l3-9H6 M10 20h.5 M18 20h.5"],
  ["performance", "Performance Optimization", "Page speed, SEO and Core Web Vitals improvements.", "speed-optimization", "M14 2L3 14h8l-1 8 11-12h-8z"],
  ["maintenance", "Website Maintenance", "Updates, security checks and bug fixes.", "website-maintenance", "M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M8 11l3 3 5-5"],
  ["server", "Server Management", "Hosting, SSL, deployment and backups.", "", "M3 11l4-8h10l4 8v9H3z M3 11h18 M7 16h1 M12 16h1"],
];

function ServicesSection() {
  return (
    <section id="features" className="section-separator" aria-labelledby="home-services-title">
      <div className={directory.directory}>
        <div className={directory.intro}>
          <span>Services</span>
          <h2 id="home-services-title" className={directory.homeTitle}>What I <em>Do</em></h2>
        </div>
        <div className={directory.cards} data-home-services="">
          {homeServices.map(([key, title, description, slug, path]) => (
            <a key={key} data-service={key} className={directory.card} href={slug ? "/services/" + slug : "#contacts"}>
              <svg width="54" height="54" viewBox="0 0 24 24" aria-hidden="true"
                fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={path} />
              </svg>
              <h3>{title}</h3>
              <p>{description}</p>
              <span>{slug ? "View service" : "Discuss hosting"} <b aria-hidden="true">&rarr;</b></span>
            </a>
          ))}
        </div>
        <Link className={directory.allServices} href="/services">Explore all services &rarr;</Link>
      </div>
    </section>
  );
}
function ResumeSection() {
  return (
    <section className="rn-resume-area rn-section-gap section-separator" id="resume">
      <div className="container">
        <div className="resume-cta-panel">
          <div className="resume-cta-mark" aria-hidden="true">
            <i className="feather-file-text" />
          </div>
          <div className="resume-cta-copy">
            <span className="resume-cta-eyebrow">Career snapshot</span>
            <h2 className="resume-cta-title">My Resume</h2>
            <p>Explore my professional experience, education, skills, and projects.</p>
          </div>
          <Link className="rn-btn resume-cta-link" href="/resume">
            <span>View and download full resume</span>
            <i className="feather-arrow-up-right" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
<div className="rn-testimonial-area rn-section-gap section-separator" id="testimonial">
      {" "}
      <div className="container">
        {" "}
        <div className="row">
          {" "}
          <div className="col-lg-12">
            {" "}
            <div className="section-title text-center">
              {" "}
              <span className="subtitle">
                {"Client testimonials"}
              </span>
              {" "}
              <h2 className="title">
                {"Good work. "}
                <br />
                {"Great partnerships."}
              </h2>
              {" "}
              <p className="testimonial-intro">
                {"A space for client stories, shared experiences and the details that make a difference."}
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="row">
          {" "}
          <div className="col-lg-12">
            {" "}
            <div className="testimonial-carousel owl-carousel" id="google-reviews-list" aria-live="polite">
              {" "}
              {" "}
              <div className="testimonial mt--50">
                {" "}
                <div className="inner">
                  {" "}
                  <div className="card-info google-review-brand">
                    {" "}
                    <div className="card-thumbnail">
                      {" "}
                      <img src="assets/images/portfolio-01.jpg" alt="Website performance optimization project" />
                      {" "}
                    </div>
                    {" "}
                    <div className="card-content">
                      {" "}
                      <span className="google-badge">
                        {"G"}
                      </span>
                      {" "}
                      <span className="subtitle mt--10">
                        {"Google Business Profile"}
                      </span>
                      {" "}
                      <h3 className="title">
                        {"See what clients say"}
                      </h3>
                      {" "}
                      <span className="designation">
                        {"Real reviews • Verified on Google"}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="card-description">
                    {" "}
                    <div className="review-heading">
                      {" "}
                      <div className="google-mark" aria-hidden="true">
                        {"G"}
                      </div>
                      {" "}
                      <div>
                        {" "}
                        <span className="review-kicker">
                          {"Reviews"}
                        </span>
                        {" "}
                        <h3 className="title">
                          {"Sharma House"}
                        </h3>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="title-area">
                      {" "}
                      <div className="title-info">
                        {" "}
                        <h3 className="title">
                          {"Your experience matters"}
                        </h3>
                        {" "}
                        <span className="date">
                          {"Read genuine feedback on Google"}
                        </span>
                        {" "}
                      </div>
                      {" "}
                      <span className="review-stars" aria-label="Google reviews">
                        <span>
                          {"★★★★★"}
                        </span>
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <div className="seperator" />
                    {" "}
                    <p className="discription">
                      {"\r\n                                    Explore the latest customer feedback, service experience and public business\r\n                                    information directly on the Google Business Profile.\r\n                                "}
                    </p>
                    {" "}
                    <a className="google-review-button" href="https://www.google.com/maps/place/Sharma+House+Ganga+Sagar+Scheme/@26.9188671,75.6531865,13z/data=!4m10!1m2!2m1!1ssharma+house+ganga+sagar+scheme!3m6!1s0x396c4da605679271:0x3d5f81095ee51a04!8m2!3d26.9188671!4d75.7294042!15sCh9zaGFybWEgaG91c2UgZ2FuZ2Egc2FnYXIgc2NoZW1lWiEiH3NoYXJtYSBob3VzZSBnYW5nYSBzYWdhciBzY2hlbWWSAR1jb21wdXRlcl9zdXBwb3J0X2FuZF9zZXJ2aWNlc-ABAA!16s%2Fg%2F11fp42yrlb?entry=ttu&g_ep=EgoyMDI2MDkyMi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">
                      {"\r\n                                    View reviews on Google "}
                      <i className="feather-arrow-up-right" />
                      {" "}
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="testimonial mt--50">
                {" "}
                <div className="inner">
                  {" "}
                  <div className="card-info google-review-brand">
                    {" "}
                    <div className="card-thumbnail">
                      {" "}
                      <img src="assets/images/portfolio-02.jpg" alt="Full stack web application project" />
                      {" "}
                    </div>
                    {" "}
                    <div className="card-content">
                      {" "}
                      <span className="google-badge">
                        {"G"}
                      </span>
                      {" "}
                      <span className="subtitle mt--10">
                        {"Public feedback"}
                      </span>
                      {" "}
                      <h3 className="title">
                        {"Trusted by clients"}
                      </h3>
                      {" "}
                      <span className="designation">
                        {"Open the listing to read reviews"}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="card-description">
                    {" "}
                    <div className="review-heading">
                      {" "}
                      <div className="google-mark" aria-hidden="true">
                        {"G"}
                      </div>
                      {" "}
                      <div>
                        {" "}
                        <span className="review-kicker">
                          {"Google Business Profile"}
                        </span>
                        {" "}
                        <h3 className="title">
                          {"Sharma House Ganga Sagar Scheme"}
                        </h3>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="title-area">
                      {" "}
                      <div className="title-info">
                        {" "}
                        <h3 className="title">
                          {"Verified public profile"}
                        </h3>
                        {" "}
                        <span className="date">
                          {"Services • Location • Client feedback"}
                        </span>
                        {" "}
                      </div>
                      {" "}
                      <span className="review-stars" aria-label="Google reviews">
                        <span>
                          {"★★★★★"}
                        </span>
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <div className="seperator" />
                    {" "}
                    <p className="discription">
                      {"\r\n                                    Visit the listing to see the latest reviews and learn more before starting\r\n                                    your next project.\r\n                                "}
                    </p>
                    {" "}
                    <a className="google-review-button" href="https://www.google.com/maps/search/?api=1&query=Sharma+House+Ganga+Sagar+Scheme" target="_blank" rel="noopener noreferrer">
                      {"\r\n                                    Open Google profile "}
                      <i className="feather-arrow-up-right" />
                      {" "}
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
  );
}
function ContactSection() {
  return (
<div className="rn-contact-area rn-section-gap section-separator" id="contacts">
      {" "}
      <div className="container">
        {" "}
        <div className="row">
          {" "}
          <div className="col-lg-12">
            {" "}
            <div className="section-title text-center">
              {" "}
              <span className="subtitle">
                {"Contact"}
              </span>
              {" "}
              <h2 className="title">
                {"Let's build something great."}
              </h2>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="row mt--50 mt_md--40 mt_sm--40 mt-contact-sm">
          {" "}
          <div className="col-lg-5">
            {" "}
            <div className="contact-about-area">
              {" "}
              <span className="contact-availability">
                <span aria-hidden="true" />
                {" Available for freelance projects"}
              </span>
              {" "}
              <h3 className="contact-intro-title">
                {"Your idea."}
                <br />
                {"Our next project."}
              </h3>
              {" "}
              <p className="contact-intro-copy">
                {"Need a website, an application or a better experience for your users? Tell me what you have in mind."}
              </p>
              {" "}
              <div className="contact-direct-links">
                {" "}
                <a href="mailto:ashishshrmaa@outlook.com">
                  <span className="contact-link-icon" aria-hidden="true">
                    {"@"}
                  </span>
                  <span>
                    <small>
                      {"Email me"}
                    </small>
                    <strong>
                      {"ashishshrmaa@outlook.com"}
                    </strong>
                  </span>
                  <span aria-hidden="true">
                    {"↗"}
                  </span>
                </a>
                {" "}
                <a href="https://wa.me/919928686337" target="_blank" rel="noopener noreferrer">
                  <span className="contact-link-icon" aria-hidden="true">
                    {"↗"}
                  </span>
                  <span>
                    <small>
                      {"Chat on WhatsApp"}
                    </small>
                    <strong>
                      {"+91 99286 86337"}
                    </strong>
                  </span>
                  <span aria-hidden="true">
                    {"↗"}
                  </span>
                </a>
                {" "}
              </div>
              {" "}
              <p className="contact-closing">
                {"Build thoughtfully. Keep it simple."}
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div data-aos-delay="600" className="col-lg-7 contact-input">
            {" "}
            <div className="contact-form-wrapper">
              {" "}
              <div className="introduce">
                {" "}
                <div className="contact-form-heading">
                  {" "}
                  <span className="contact-form-kicker">
                    {"LET'S BUILD TOGETHER"}
                  </span>
                  {" "}
                  <h3>
                    {"Tell me about your project"}
                  </h3>
                  {" "}
                  <p>
                    {"Share a few details and I will get back to you."}
                  </p>
                  {" "}
                  <div className="contact-form-points">
                    {" "}
                    <span>
                      <i className="feather-check" />
                      {" Fast response"}
                    </span>
                    {" "}
                    <span>
                      <i className="feather-check" />
                      {" Clear estimates"}
                    </span>
                    {" "}
                    <span>
                      <i className="feather-check" />
                      {" Scalable solutions"}
                    </span>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <form className="rnt-contact-form row" id="contact-form" method="POST" action="">
                  {" "}
                  <div className="col-lg-6">
                    {" "}
                    <div className="form-group">
                      {" "}
                      <label htmlFor="contact-name">
                        {"Your Name"}
                      </label>
                      {" "}
                      <input className="form-control form-control-lg" name="contact-name" id="contact-name" type="text" autoComplete="name" placeholder="Your full name" required />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="col-lg-6">
                    {" "}
                    <div className="form-group">
                      {" "}
                      <label htmlFor="contact-phone">
                        {"Phone Number"}
                      </label>
                      {" "}
                      <input className="form-control" name="contact-phone" id="contact-phone" type="tel" autoComplete="tel" placeholder="Phone (optional)" />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="col-lg-12">
                    {" "}
                    <div className="form-group">
                      {" "}
                      <label htmlFor="contact-email">
                        {"Email"}
                      </label>
                      {" "}
                      <input className="form-control form-control-sm" id="contact-email" name="contact-email" type="email" autoComplete="email" placeholder="you@example.com" required />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="col-lg-12">
                    {" "}
                    <div className="form-group">
                      {" "}
                      <label htmlFor="subject">
                        {"Project type"}
                      </label>
                      {" "}
                      <input className="form-control form-control-sm" id="subject" name="subject" type="text" placeholder="Website, app or maintenance" />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="col-lg-12">
                    {" "}
                    <div className="form-group">
                      {" "}
                      <label htmlFor="contact-message">
                        {"Your Message"}
                      </label>
                      {" "}
                      <textarea name="contact-message" id="contact-message" cols={30} rows={3} placeholder="A little about your goals and timeline..." required />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="col-lg-12">
                    {" "}
                    <div className="form-group contact-captcha-group">
                      {" "}
                      <label htmlFor="contact-captcha">
                        {"Security check"}
                      </label>
                      {" "}
                      <div className="contact-captcha">
                        {" "}
                        <span className="captcha-question" id="captcha-question">
                          {"----"}
                        </span>
                        {" "}
                        <input className="form-control" id="contact-captcha" name="contact-captcha" type="text" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} placeholder="4-digit code" autoComplete="off" aria-label="Enter the 4-digit security code" required />
                        {" "}
                        <button type="button" className="captcha-refresh" id="captcha-refresh" aria-label="Generate a new 4-digit code">
                          {"↻"}
                        </button>
                        {" "}
                      </div>
                      {" "}
                      <small className="captcha-help" id="captcha-help">
                        {"Enter the 4-digit code to send your message."}
                      </small>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="col-lg-12">
                    {" "}
                    <button name="submit" type="submit" id="submit" className="rn-btn">
                      {" "}
                      <span>
                        {"SEND MESSAGE"}
                      </span>
                      {" "}
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-arrow-right">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                      {" "}
                    </button>
                    {" "}
                  </div>
                  {" "}
                </form>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
  );
}

function HomepageDecorations() {
  return (
    <>
<div className="backto-top" style={{ "opacity": "0" }}>
      {" "}
      <div>
        {" "}
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-arrow-up">
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
        {" "}
      </div>
      {" "}
    </div>
<div className="side-contact-rail" aria-label="Connect with Ashish">
      {" "}
      <a className="side-contact-link whatsapp" href="https://wa.me/919928686337?text=Hi%20Ashish%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        {" "}
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {" "}
          <path d="M20.5 3.5A11.8 11.8 0 0 0 12.08 0C5.55 0 .24 5.3.24 11.83c0 2.08.54 4.1 1.57 5.88L.14 24l6.43-1.64a11.8 11.8 0 0 0 5.51 1.36h.01c6.53 0 11.84-5.31 11.84-11.84 0-3.16-1.23-6.13-3.43-8.38ZM12.09 21.7h-.01a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.82.98 1.02-3.72-.23-.38a9.82 9.82 0 1 1 8.41 4.7Zm5.4-7.36c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.28-.47-2.43-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          {" "}
        </svg>
        {" "}
        <span>
          {"WhatsApp"}
        </span>
        {" "}
      </a>
      {" "}
      <a className="side-contact-link" href="mailto:ashishsharmaaa@outlook.com?subject=Project%20Enquiry" aria-label="Email Ashish">
        {" "}
        <i className="feather-mail" />
        <span>
          {"Email"}
        </span>
        {" "}
      </a>
      {" "}
      <a className="side-contact-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Connect on Instagram">
        {" "}
        <i className="feather-instagram" />
        <span>
          {"Instagram"}
        </span>
        {" "}
      </a>
      {" "}
    </div>
    </>
  );
}

function QuoteModal() {
  return (
<div className="modal fade" id="quoteModal" tabIndex={-1} aria-labelledby="quote-title" aria-describedby="quote-description" aria-hidden="true">
      {" "}
      <div className="modal-dialog modal-dialog-centered">
        {" "}
        <div className="modal-content quote-modal">
          {" "}
          <button type="button" className="custom-close" data-bs-dismiss="modal" aria-label="Close quote request">
            <span aria-hidden="true">
              {"×"}
            </span>
          </button>
          {" "}
          <div className="modal-body p-0">
            {" "}
            <div className="quote-header">
              {" "}
              <span className="quote-kicker">
                {"LET'S BUILD TOGETHER"}
              </span>
              {" "}
              <h2 id="quote-title">
                {"Start with an idea."}
              </h2>
              {" "}
              <p id="quote-description">
                {"Tell me a little about your project to request a quote."}
              </p>
              {" "}
            </div>
            {" "}
            <form className="quote-form">
              {" "}
              <div className="form-group">
                {" "}
                <label htmlFor="quote-name">
                  {"Your name "}
                  <span>
                    {"*"}
                  </span>
                </label>
                {" "}
                <input id="quote-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required />
                {" "}
              </div>
              {" "}
              <div className="form-group">
                {" "}
                <label htmlFor="quote-email">
                  {"Email address "}
                  <span>
                    {"*"}
                  </span>
                </label>
                {" "}
                <input id="quote-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                {" "}
              </div>
              {" "}
              <div className="form-group">
                {" "}
                <label htmlFor="quote-phone">
                  {"Phone "}
                  <small>
                    {"(optional)"}
                  </small>
                </label>
                {" "}
                <input id="quote-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" />
                {" "}
              </div>
              {" "}
              <div className="form-group">
                {" "}
                <label htmlFor="quote-service">
                  {"Service "}
                  <span>
                    {"*"}
                  </span>
                </label>
                {" "}
                <select id="quote-service" name="service" defaultValue="" required>
                  {" "}
                  <option value="" disabled>
                    {"Choose a service"}
                  </option>
                  {" "}
                  <option>
                    {"Website Development"}
                  </option>
                  <option>
                    {"WordPress Development"}
                  </option>
                  <option>
                    {"React / Next.js"}
                  </option>
                  <option>
                    {"E-Commerce"}
                  </option>
                  <option>
                    {"SEO"}
                  </option>
                  {" "}
                </select>
                {" "}
              </div>
              {" "}
              <div className="form-group quote-full">
                {" "}
                <label htmlFor="quote-budget">
                  {"Estimated budget "}
                  <small>
                    {"(optional)"}
                  </small>
                </label>
                {" "}
                <select id="quote-budget" name="budget">
                  {" "}
                  <option value="">
                    {"Choose your budget range"}
                  </option>
                  {" "}
                  <option>
                    {"$500 - $1000"}
                  </option>
                  <option>
                    {"$1000 - $3000"}
                  </option>
                  <option>
                    {"$3000 - $5000"}
                  </option>
                  <option>
                    {"$5000+"}
                  </option>
                  <option>
                    {"Let's discuss"}
                  </option>
                  {" "}
                </select>
                {" "}
              </div>
              {" "}
              <div className="form-group quote-full">
                {" "}
                <label htmlFor="quote-details">
                  {"Project details "}
                  <span>
                    {"*"}
                  </span>
                </label>
                {" "}
                <textarea id="quote-details" name="details" rows={3} placeholder="What would you like to build? Include any goals or timelines." required />
                {" "}
              </div>
              {" "}
              <div className="form-group quote-full">
                {" "}
                <label htmlFor="quote-captcha">
                  {"Security check "}
                  <span>
                    {"*"}
                  </span>
                </label>
                {" "}
                <div className="quote-captcha-row">
                  {" "}
                  <span id="quote-captcha-question" aria-live="polite">
                    {"..."}
                  </span>
                  {" "}
                  <input id="quote-captcha" name="quote-captcha" type="text" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} placeholder="4-digit code" autoComplete="off" aria-describedby="quote-captcha-question quote-captcha-help" required />
                  {" "}
                  <button id="quote-captcha-refresh" type="button" aria-label="Generate a new 4-digit code">
                    {"↻"}
                  </button>
                  {" "}
                </div>
                {" "}
                <small id="quote-captcha-help" role="status">
                  {"Enter the 4-digit code to continue."}
                </small>
                {" "}
              </div>
              {" "}
              <button type="submit" className="quote-submit quote-full">
                {"Send quote request "}
                <span aria-hidden="true">
                  {"→"}
                </span>
              </button>
              {" "}
              <p className="privacy-note quote-full">
                {"Share only the details needed to discuss your project."}
              </p>
              {" "}
            </form>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
  );
}
