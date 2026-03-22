import { AuthPanel } from "@/components/forms/AuthPanel";
import { Section } from "@/components/ui/Section";

export default function AuthPage() {
  return (
    <Section
      description="One page handles both sign-in and sign-up so the account entry point stays simple and adaptable."
      eyebrow="Account"
      title="Customer access that matches the rest of the storefront."
    >
      <AuthPanel />
    </Section>
  );
}
