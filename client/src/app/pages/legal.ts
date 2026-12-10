import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../core/seo.service';

@Component({
  selector: 'app-privacy-page',
  template: `<section class="section page-top"><div class="container prose" style="max-width:820px">
    <h1 class="section-title">Privacy Policy</h1>
    <p><em>Template text – review with a legal professional and adapt to your jurisdiction before launch.</em></p>
    <h2>Information I collect</h2><p>Details you submit through the contact, hire-me, testimonial and comment forms (such as name, email, phone and message), and optional file attachments. If analytics is enabled, anonymous usage data (e.g. Google Analytics) and a privacy-friendly daily unique-visitor count are collected.</p>
    <h2>How it is used</h2><p>To respond to your enquiry, provide quotes and services, publish approved reviews or comments, and improve this website.</p>
    <h2>Sharing & retention</h2><p>Your information is not sold. It may be processed by infrastructure and email providers used to run this site. Enquiries are kept as long as needed to handle your request and legal obligations.</p>
    <h2>Your rights</h2><p>You may request access, correction or deletion of your data by emailing the address on the Contact page.</p>
  </div></section>`,
})
export class PrivacyPage { constructor() { inject(SeoService).set({ title: 'Privacy Policy', description: 'How personal data is collected and used on this website.' }); } }

@Component({
  selector: 'app-terms-page',
  template: `<section class="section page-top"><div class="container prose" style="max-width:820px">
    <h1 class="section-title">Terms & Conditions</h1>
    <p><em>Template text – review with a legal professional and adapt to your jurisdiction before launch.</em></p>
    <h2>Use of this website</h2><p>Content on this site is provided for general information. Portfolio work remains the property of its respective owners and may not be copied without permission.</p>
    <h2>Services</h2><p>Services are provided under a written proposal or agreement covering scope, timeline, payment and ownership of deliverables. Quotes shown on this site are indicative only.</p>
    <h2>Liability</h2><p>This website is provided “as is”. To the extent permitted by law, liability is limited to the fees paid for the services in question.</p>
    <h2>Contact</h2><p>Questions about these terms can be sent via the Contact page.</p>
  </div></section>`,
})
export class TermsPage { constructor() { inject(SeoService).set({ title: 'Terms & Conditions', description: 'Terms and conditions for using this website and hiring services.' }); } }
