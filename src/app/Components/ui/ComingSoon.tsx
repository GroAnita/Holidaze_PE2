import Button from "./Button";
import StatusCard from "./StatusCard";

type ComingSoonProps = {
  title: string;
  text: string;
  showContactLink?: boolean;
};

// Placeholder for pages that are not built yet (Contact, Terms, Privacy).
// Uses StatusCard so it looks like the 404 and error pages
export default function ComingSoon({
  title,
  text,
  showContactLink,
}: ComingSoonProps) {
  return (
    <StatusCard
      eyebrow="Coming soon"
      title={title}
      text={text}
      image="/not-found-island.png"
      showContactLink={showContactLink}
      actions={
        <>
          <Button href="/#venues" variant="primary">
            Explore stays
          </Button>
          <Button href="/" variant="outline">
            Back to home
          </Button>
        </>
      }
    />
  );
}
