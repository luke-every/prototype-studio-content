// Where Checkout in the cart goes. Shopify's checkout isn't part of the prototype: this is where it would open.
import Link from "next/link";

export default async function CheckoutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-serif text-3xl">Checkout</h1>
      <p className="text-sm opacity-70">Shopify&apos;s checkout opens here on the site.</p>
      <Link href={`/${locale}/collections/all-products`} className="underline">
        Back to the meals
      </Link>
    </main>
  );
}
