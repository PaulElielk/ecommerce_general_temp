import { CartPageContent } from "@/components/commerce/CartPageContent";
import { Section } from "@/components/ui/Section";

export default function CartPage() {
  return (
    <Section
      description="Quantity controls, remove actions, and a reusable summary block keep the cart flow clear without overcomplicating the template."
      eyebrow="Cart"
      title="Review selections before checkout."
    >
      <CartPageContent />
    </Section>
  );
}
