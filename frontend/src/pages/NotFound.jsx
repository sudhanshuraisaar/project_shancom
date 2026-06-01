import Button from "../components/ui/Button.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";

export default function NotFound() {
  return (
    <>
      <SEO title="Not Found" description="Page not found." />
      <Section className="pt-24" eyebrow="404" title="This page is not in the product map">
        <Button to="/">Return Home</Button>
      </Section>
    </>
  );
}
