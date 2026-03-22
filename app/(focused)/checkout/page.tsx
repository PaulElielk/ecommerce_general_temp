import { CheckoutForm } from "@/components/forms/CheckoutForm";
import { Section } from "@/components/ui/Section";

export default function CheckoutPage() {
  return (
    <Section
      description="A slim, distraction-free checkout layout with shipping, billing, and summary modules ready for your real commerce integration."
      eyebrow="Checkout"
      title="Finish the purchase in a focused flow."
    >
      <CheckoutForm />
    </Section>
  );
}
