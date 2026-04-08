const sectionTitle =
  "text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mt-12 mb-4 first:mt-0 scroll-mt-28";
const subTitle = "text-lg font-semibold text-[#2C2C2C] dark:text-[#FAF8F3] mt-8 mb-3";
const body = "text-[#6B6B6B] dark:text-[#A3A3A3] leading-relaxed";
const list = "list-disc pl-6 space-y-2 text-[#6B6B6B] dark:text-[#A3A3A3]";

/** Marketing/legal body for Privacy Policy */
export function PrivacyContent() {
  return (
    <div className="max-w-3xl mx-auto">
      <p className={`${body} text-sm`}>
        <strong className="text-[#2C2C2C] dark:text-[#FAF8F3]">
          Last updated:{" "}
        </strong>
        April 8, 2026
      </p>
      <p className={`${body} mt-4`}>
        Digithela (&ldquo;Digithela,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
        &ldquo;our&rdquo;) respects your privacy. This Privacy Policy explains how
        we collect, use, store, and share personal data when you use our website,
        dashboard, and related services (the &ldquo;Service&rdquo;). It should be
        read together with our{" "}
        <a
          href="/terms"
          className="text-orange-600 dark:text-orange-500 font-medium hover:underline"
        >
          Terms &amp; Conditions
        </a>
        .
      </p>
      <p className={`${body} mt-4`}>
        If you do not agree with this Policy, please do not use the Service.
      </p>

      <h2 id="controller" className={sectionTitle}>
        1. Who is responsible?
      </h2>
      <p className={body}>
        The operator of Digithela (the data controller for personal data described
        here) is the entity operating the Service and the website at the domain
        where you access Digithela. For questions about this Policy, use the
        contact methods we publish on the Service (for example, in the footer or
        your account area).
      </p>

      <h2 id="collect" className={sectionTitle}>
        2. Data we collect
      </h2>
      <p className={body}>
        Depending on how you use Digithela, we may process the following
        categories of information:
      </p>
      <h3 className={subTitle}>Account &amp; authentication</h3>
      <ul className={`${list} mt-2`}>
        <li>
          Information you provide when registering or signing in (for example,
          email address, name, and authentication identifiers managed by our
          identity provider).
        </li>
        <li>
          Profile and session data needed to keep you logged in securely.
        </li>
      </ul>
      <h3 className={subTitle}>Shop &amp; catalog content</h3>
      <ul className={`${list} mt-2`}>
        <li>
          Business details you add to your shop (such as name, slug, address,
          phone, description, social handles, currency).
        </li>
        <li>
          Optional payment-related images you upload for display to customers
          (for example, a UPI or other payment QR code), which we store and may
          show on your public catalog when you choose to expose that section.
        </li>
        <li>
          Catalog and menu data you create or upload (items, prices,
          descriptions, images, and uploaded source files for analysis).
        </li>
        <li>
          Technical metadata tied to uploads (for example, storage paths and
          timestamps) needed to run the Service.
        </li>
      </ul>
      <h3 className={subTitle}>Payments &amp; billing</h3>
      <ul className={`${list} mt-2`}>
        <li>
          Subscription status, plan identifiers, and payment-related references
          processed by our payment partner. We do not store full payment card
          numbers on Digithela servers; card or wallet data is handled by the
          payment provider according to its terms and PCI standards.
        </li>
        <li>
          If you redeem a complimentary or promotional code for paid-tier
          access, we process that code on our servers to update your subscription
          record; we do not display your code on public pages.
        </li>
      </ul>
      <h3 className={subTitle}>AI-assisted processing</h3>
      <ul className={`${list} mt-2`}>
        <li>
          When you use AI features (for example, catalog or image analysis),
          content you submit may be sent to our AI providers to generate results
          for you. Do not submit sensitive personal data in uploads unless
          necessary and lawful for your use case.
        </li>
      </ul>
      <h3 className={subTitle}>Usage &amp; technical data</h3>
      <ul className={`${list} mt-2`}>
        <li>
          Log, device, and diagnostic information (such as IP address, browser
          type, approximate location derived from network data, and error logs)
          to secure and improve the Service.
        </li>
        <li>
          Analytics events where enabled (for example, page views and
          interactions) to understand how the Service is used.
        </li>
      </ul>

      <h2 id="use" className={sectionTitle}>
        3. How we use your data
      </h2>
      <p className={body}>We use personal data to:</p>
      <ul className={`${list} mt-3`}>
        <li>Provide, operate, and maintain accounts and the Service.</li>
        <li>
          Display your public catalog and shop pages to visitors you choose to
          share links with.
        </li>
        <li>
          Process subscriptions and payments, and communicate about billing or
          service changes.
        </li>
        <li>
          Run optional AI features you request, and improve reliability and
          quality of those features.
        </li>
        <li>
          Detect abuse, fraud, and security incidents; enforce our terms; and
          comply with law.
        </li>
        <li>
          Analyze usage in aggregate to improve product experience (where
          permitted).
        </li>
      </ul>

      <h2 id="public" className={sectionTitle}>
        4. Public information
      </h2>
      <p className={body}>
        Information you publish as part of your public catalog or shop page
        (for example, business name, items, prices, and images you mark as
        visible) may be accessible to anyone with the link or who finds your
        listing in public directories we operate. If you add a payment QR or
        similar image, anyone who can view your public page may see it when you
        choose to show that section—only upload what you intend customers to see.
        Do not publish data you are not allowed to share publicly.
      </p>

      <h2 id="sharing" className={sectionTitle}>
        5. Sharing &amp; subprocessors
      </h2>
      <p className={body}>
        We share data with trusted providers who help us run the Service,
        including:
      </p>
      <ul className={`${list} mt-3`}>
        <li>
          <strong className="text-[#2C2C2C] dark:text-[#FAF8F3]">
            Hosting &amp; infrastructure
          </strong>{" "}
          — for example, deployment and edge hosting (such as Vercel).
        </li>
        <li>
          <strong className="text-[#2C2C2C] dark:text-[#FAF8F3]">
            Database, auth &amp; storage
          </strong>{" "}
          — for example, Supabase for authentication, application data, and file
          storage for images you upload.
        </li>
        <li>
          <strong className="text-[#2C2C2C] dark:text-[#FAF8F3]">
            Payments
          </strong>{" "}
          — for example, Razorpay (or successor providers) to process
          subscriptions and related notifications.
        </li>
        <li>
          <strong className="text-[#2C2C2C] dark:text-[#FAF8F3]">
            Artificial intelligence
          </strong>{" "}
          — for example, Google&apos;s AI services when you use AI catalog or
          vision features, subject to their terms and safeguards.
        </li>
        <li>
          <strong className="text-[#2C2C2C] dark:text-[#FAF8F3]">
            Analytics
          </strong>{" "}
          — where enabled, tools such as Vercel Analytics to measure site usage.
        </li>
      </ul>
      <p className={`${body} mt-4`}>
        We do not sell your personal data. We may disclose information if required
        by law, court order, or to protect our rights, users, or the public.
      </p>

      <h2 id="transfers" className={sectionTitle}>
        6. Cross-border transfers
      </h2>
      <p className={body}>
        Our providers may process data in India and other countries where they
        operate. Where required, we rely on appropriate safeguards (such as
        contractual clauses or provider certifications) and limit sharing to what
        is needed to provide the Service.
      </p>

      <h2 id="retention" className={sectionTitle}>
        7. Retention
      </h2>
      <p className={body}>
        We keep personal data only as long as needed for the purposes above,
        including to provide the Service, comply with legal obligations, resolve
        disputes, and enforce agreements. When you delete content or close your
        account (where supported), we delete or anonymize data within a
        reasonable period, subject to backup and legal retention requirements.
      </p>

      <h2 id="security" className={sectionTitle}>
        8. Security
      </h2>
      <p className={body}>
        We implement technical and organizational measures appropriate to the
        nature of the Service (such as access controls, encryption in transit
        where standard for web apps, and secure credential handling). No method
        of transmission or storage is 100% secure; we cannot guarantee absolute
        security.
      </p>

      <h2 id="rights" className={sectionTitle}>
        9. Your rights
      </h2>
      <p className={body}>
        Depending on applicable law (including India&apos;s Digital Personal Data
        Protection Act, 2023, where it applies to you), you may have rights to
        access, correct, update, or request deletion of your personal data;
        withdraw consent where processing is consent-based; and lodge a complaint
        with a supervisory authority where available.
      </p>
      <p className={`${body} mt-4`}>
        To exercise rights, contact us through the official channels we provide.
        We may need to verify your identity before responding. If we cannot fulfill
        a request (for example, due to legal retention), we will explain why.
      </p>

      <h2 id="cookies" className={sectionTitle}>
        10. Cookies &amp; similar technologies
      </h2>
      <p className={body}>
        We use cookies and similar technologies for essential functions (such as
        session and security), preferences (such as theme), and, where enabled,
        analytics. You can control cookies through your browser settings; blocking
        some cookies may affect functionality.
      </p>

      <h2 id="children" className={sectionTitle}>
        11. Children
      </h2>
      <p className={body}>
        The Service is not directed at children under 16 (or the minimum age in
        your jurisdiction). We do not knowingly collect personal data from
        children. If you believe we have, contact us and we will take appropriate
        steps.
      </p>

      <h2 id="changes" className={sectionTitle}>
        12. Changes to this Policy
      </h2>
      <p className={body}>
        We may update this Privacy Policy from time to time. We will post the new
        version on this page and change the &ldquo;Last updated&rdquo; date.
        Continued use after changes may constitute notice where permitted by law;
        material changes may require additional notice if required.
      </p>

      <h2 id="contact" className={sectionTitle}>
        13. Contact
      </h2>
      <p className={body}>
        For privacy-related requests or questions, contact us through the official
        channels published on our website or in the application (for example,
        support or contact information in the footer or dashboard).
      </p>
    </div>
  );
}
