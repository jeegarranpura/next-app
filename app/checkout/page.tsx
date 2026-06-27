import CheckoutHeader from "@/components/layout/CheckoutHeader";
import Footer from "@/components/layout/Footer";
import CheckoutForm from "@/components/checkout/CheckoutForm";

export default function CheckoutPage() {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen">
      <CheckoutHeader />
      <CheckoutForm />
      <Footer variant="compact" />
    </div>
  );
}
