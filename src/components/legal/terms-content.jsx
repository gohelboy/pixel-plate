const sectionTitle =
  "text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mt-12 mb-4 first:mt-0 scroll-mt-28";
const subTitle = "text-lg font-semibold text-[#2C2C2C] dark:text-[#FAF8F3] mt-8 mb-3";
const body = "text-[#6B6B6B] dark:text-[#A3A3A3] leading-relaxed";
const list = "list-disc pl-6 space-y-2 text-[#6B6B6B] dark:text-[#A3A3A3]";

/** Marketing/legal body for Terms & Conditions */
export function TermsContent() {
  return (
    <div className="max-w-3xl mx-auto">
      <p className={`${body} text-sm`}>
        <strong className="text-[#2C2C2C] dark:text-[#FAF8F3]">
          Last updated:{" "}
        </strong>
        April 8, 2026
      </p>
      <p className={`${body} mt-4`}>
        These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to
        and use of Digithela (&ldquo;Digithela,&rdquo; &ldquo;we,&rdquo;
        &ldquo;us,&rdquo; or &ldquo;our&rdquo;), including our website, dashboard,
        APIs, and related services (collectively, the &ldquo;Service&rdquo;).
        By creating an account or using the Service, you agree to these Terms.
        If you do not agree, do not use the Service.
      </p>

      <h2 id="service" className={sectionTitle}>
        1. The Service
      </h2>
      <p className={body}>
        Digithela provides tools to create and publish visual catalogs and menu
        experiences for businesses, including shop profiles, catalog uploads,
        public-facing menu pages, QR-friendly sharing, and optional AI-assisted
        features to help extract or enrich catalog items from images or
        documents. Features may change over time; we may add, modify, or
        discontinue functionality with reasonable notice where appropriate.
      </p>

      <h2 id="eligibility" className={sectionTitle}>
        2. Eligibility &amp; accounts
      </h2>
      <p className={body}>
        You must provide accurate registration information and keep your account
        credentials secure. You are responsible for all activity under your
        account. You must be legally able to enter into a binding agreement in
        your jurisdiction. If you use the Service on behalf of a business, you
        represent that you have authority to bind that business to these
        Terms.
      </p>

      <h2 id="content" className={sectionTitle}>
        3. Your content &amp; license
      </h2>
      <p className={body}>
        You retain ownership of content you upload or submit (including images,
        text, prices, and shop information) (&ldquo;Your Content&rdquo;). To
        operate the Service, you grant us a worldwide, non-exclusive,
        royalty-free license to host, store, reproduce, display, and process
        Your Content solely to provide, secure, and improve the Service for you
        and your customers (for example, serving public catalog pages and running
        AI analysis you initiate).
      </p>
      <p className={`${body} mt-4`}>
        You represent that you have the rights necessary to submit Your Content
        and that it does not violate applicable law or third-party rights. We
        may remove content or suspend access where we reasonably believe there is
        a legal or policy violation.
      </p>

      <h3 className={subTitle}>Payment information you display (e.g. UPI QR)</h3>
      <p className={body}>
        You may upload images such as a UPI or other payment QR code so visitors
        to your public catalog can pay you directly. Digithela only hosts and
        displays that image as part of your shop page; we do not process,
        settle, or guarantee those peer-to-peer or bank-app payments. You are
        solely responsible for the accuracy of payment details, compliance with
        payment and advertising rules in your jurisdiction, and any disputes
        between you and your customers.
      </p>

      <h2 id="ai" className={sectionTitle}>
        4. AI-assisted features
      </h2>
      <p className={body}>
        Some features use artificial intelligence to suggest or extract
        catalog information. AI outputs may be incomplete or inaccurate. You are
        solely responsible for reviewing, editing, and publishing accurate
        information to your customers (including prices, allergens, and
        compliance with trade and advertising rules). AI features may be limited
        to subscribed plans as described in our{" "}
        <a
          href="/pricing"
          className="text-orange-600 dark:text-orange-500 font-medium hover:underline"
        >
          Pricing
        </a>{" "}
        page and in-app billing screens.
      </p>

      <h2 id="acceptable-use" className={sectionTitle}>
        5. Acceptable use
      </h2>
      <p className={body}>You agree not to:</p>
      <ul className={`${list} mt-3`}>
        <li>
          Use the Service for unlawful, fraudulent, or harmful purposes, or to
          distribute malware or spam.
        </li>
        <li>
          Attempt to gain unauthorized access to our systems, other users&apos;
          accounts, or data.
        </li>
        <li>
          Scrape, overload, or interfere with the Service except through
          documented interfaces we provide.
        </li>
        <li>
          Misrepresent your identity, your business, or the origin of Your
          Content.
        </li>
      </ul>

      <h2 id="billing" className={sectionTitle}>
        6. Fees, subscriptions &amp; taxes
      </h2>
      <p className={body}>
        Paid plans (for example, Pro) are offered at the prices and currency
        shown at checkout (currently INR for eligible subscriptions). Payments
        are processed by our payment partner (e.g. Razorpay). By subscribing,
        you authorize recurring charges according to the plan you select until
        you cancel in accordance with the options we provide. Taxes may apply
        based on your location and applicable law.
      </p>
      <p className={`${body} mt-4`}>
        You may cancel renewal as described in the billing area of your
        dashboard; unless stated otherwise at purchase, cancellation typically
        stops future renewals while allowing use of paid features until the end
        of the current billing period. Refunds, if any, are handled according to
        our policies and payment provider rules at the time of purchase.
      </p>
      <p className={`${body} mt-4`}>
        We may also offer complimentary or promotional access to paid-tier
        features (for example, Pro), including through redemption codes you enter
        in the Service. Such access is granted at our discretion, may be subject
        to limits or eligibility rules we publish, and may be changed or ended
        where permitted by law and these Terms.
      </p>

      <h2 id="third-parties" className={sectionTitle}>
        7. Third-party services
      </h2>
      <p className={body}>
        The Service relies on infrastructure and providers (for example,
        hosting, authentication, storage, payment processing, and AI APIs).
        Their terms and privacy practices may also apply. We are not responsible
        for third-party services outside our reasonable control.
      </p>

      <h2 id="ip" className={sectionTitle}>
        8. Our intellectual property
      </h2>
      <p className={body}>
        The Digithela name, logo, software, and materials we provide (excluding
        Your Content) are owned by us or our licensors. Except for the limited
        rights needed to use the Service, these Terms do not grant you any
        ownership rights in our intellectual property.
      </p>

      <h2 id="disclaimers" className={sectionTitle}>
        9. Disclaimers
      </h2>
      <p className={body}>
        THE SERVICE IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS
        AVAILABLE.&rdquo; TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE DISCLAIM ALL
        WARRANTIES, WHETHER EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY,
        FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT
        WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED OR ERROR-FREE.
      </p>

      <h2 id="liability" className={sectionTitle}>
        10. Limitation of liability
      </h2>
      <p className={body}>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, DIGITHELA AND ITS AFFILIATES,
        OFFICERS, AND EMPLOYEES WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
        SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR LOSS OF PROFITS,
        DATA, OR GOODWILL, ARISING FROM YOUR USE OF THE SERVICE. OUR TOTAL
        LIABILITY FOR ANY CLAIM ARISING OUT OF THESE TERMS OR THE SERVICE WILL
        NOT EXCEED THE GREATER OF (A) THE AMOUNTS YOU PAID US FOR THE SERVICE IN
        THE TWELVE (12) MONTHS BEFORE THE CLAIM, OR (B) WHERE NO FEES APPLY, ONE
        HUNDRED INDIAN RUPEES (INR 100). SOME JURISDICTIONS DO NOT ALLOW CERTAIN
        LIMITATIONS; IN THOSE CASES, OUR LIABILITY IS LIMITED TO THE FULLEST
        EXTENT ALLOWED BY LAW.
      </p>

      <h2 id="indemnity" className={sectionTitle}>
        11. Indemnity
      </h2>
      <p className={body}>
        You will defend and indemnify Digithela against claims, damages, and
        expenses (including reasonable legal fees) arising from Your Content,
        your use of the Service in violation of these Terms, or your violation
        of applicable law or third-party rights.
      </p>

      <h2 id="termination" className={sectionTitle}>
        12. Suspension &amp; termination
      </h2>
      <p className={body}>
        You may stop using the Service at any time. We may suspend or terminate
        access if you materially breach these Terms, if we are required to by
        law, or if we discontinue the Service with reasonable notice where
        feasible. Provisions that by their nature should survive (including
        ownership, disclaimers, limitation of liability, and indemnity) will
        survive termination.
      </p>

      <h2 id="changes" className={sectionTitle}>
        13. Changes to these Terms
      </h2>
      <p className={body}>
        We may update these Terms from time to time. We will post the revised
        Terms on this page and update the &ldquo;Last updated&rdquo; date.
        Continued use after changes become effective constitutes acceptance of
        the revised Terms, except where applicable law requires a different
        process.
      </p>

      <h2 id="law" className={sectionTitle}>
        14. Governing law &amp; disputes
      </h2>
      <p className={body}>
        These Terms are governed by the laws of India, without regard to
        conflict-of-law principles. Subject to mandatory consumer protections in
        your jurisdiction, courts in India shall have exclusive jurisdiction
        over disputes arising from these Terms or the Service.
      </p>

      <h2 id="contact" className={sectionTitle}>
        15. Contact
      </h2>
      <p className={body}>
        For questions about these Terms, please contact us through the official
        channels we publish on our website or application (for example, support
        or contact details in the footer or dashboard).
      </p>

      <h3 className={subTitle}>Severability</h3>
      <p className={body}>
        If any provision of these Terms is held invalid or unenforceable, the
        remaining provisions remain in full force and effect.
      </p>
    </div>
  );
}
