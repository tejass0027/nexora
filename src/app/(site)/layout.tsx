import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";

/** JSON escape for "<" (backslash + u003c), so the JSON can never close its script tag. */
const LT_ESCAPE = String.fromCharCode(92) + "u003c";

/** Public website chrome: navigation, footer and organisation details for search engines. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  const url = getSiteUrl();
  const organisation = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url,
    logo: `${url}/brand/nexora-logo.png`,
    email: site.contact.email,
    telephone: `+91${site.contact.phone}`,
    areaServed: "IN",
    sameAs: [site.contact.instagramUrl],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.contact.email,
      telephone: `+91${site.contact.phone}`,
      availableLanguage: ["English"],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, LT_ESCAPE) }}
      />
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
