import type { Metadata } from "next";
import { isLoggedIn } from "@/lib/auth";
import {
  getAccounts,
  getAllReviews,
  getFaqs,
  getHistory,
  getSettings,
  getTestimonials,
} from "@/lib/data";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminClient from "@/components/admin/AdminClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "itemgti admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!(await isLoggedIn())) {
    return <AdminLogin />;
  }

  const [settings, accounts, faqs, testimonials, history, reviews] =
    await Promise.all([
      getSettings(),
      getAccounts(),
      getFaqs(),
      getTestimonials(),
      getHistory(),
      getAllReviews(),
    ]);

  return (
    <AdminClient
      settings={settings}
      accounts={accounts}
      faqs={faqs}
      testimonials={testimonials}
      history={history}
      reviews={reviews}
    />
  );
}
