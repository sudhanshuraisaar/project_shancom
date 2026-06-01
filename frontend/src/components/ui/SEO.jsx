import { Helmet } from "react-helmet-async";

export default function SEO({ title, description }) {
  const fullTitle = `${title} | Shancom`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={import.meta.env.VITE_SITE_URL || "https://shancom.in"} />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
