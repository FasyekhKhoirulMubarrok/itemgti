import {
  getAccounts,
  getApprovedReviews,
  getFaqs,
  getSettings,
  getTestimonials,
} from "@/lib/data";
import HomeClient from "@/components/home/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, accounts, faqs, testimonials, reviews] = await Promise.all([
    getSettings(),
    getAccounts(),
    getFaqs(),
    getTestimonials(),
    getApprovedReviews(),
  ]);

  // Teaser mengutamakan akun Ready lebih dulu.
  const sorted = [...accounts].sort((a, b) =>
    a.status === b.status ? 0 : a.status === "Ready" ? -1 : 1
  );

  return (
    <HomeClient
      settings={settings}
      accounts={sorted}
      faqs={faqs}
      testimonials={testimonials}
      reviews={reviews}
    />
  );
}
