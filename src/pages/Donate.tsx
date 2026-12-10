
import {
  HandHeart,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  LockKeyhole,
  ClipboardCheck,
} from "lucide-react";
import PageHero from "../components/PageHero";
import DonationForm from "../components/Donation Form";

export default function Donate() {
  // Replace this with the exact verified bank account holder name.
  const recipientName = "Verified Village Committee Account Name";

  return (
    <>
      <PageHero
        eyebrow="Your contribution matters"
        title="Support village growth."
        description="Community support can help bring meaningful development projects to life."
      />

      <section className="container-page grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
        {/* Left: Donation information */}
        <div>
          <HandHeart className="text-leaf" size={38} />

          <h2 className="mt-5 font-display text-3xl font-extrabold">
            Let's build a better Kollivalasa, together.
          </h2>

          <p className="mt-5 text-sm leading-7 text-stone-500">
            Your support can help community-led initiatives in education,
            infrastructure, cleanliness and welfare. Every contribution
            supports our shared vision for village development.
          </p>

          <div className="mt-7 flex flex-wrap gap-4 text-xs font-semibold text-forest">
            <span className="flex items-center gap-2">
              <HeartHandshake size={16} />
              Community first
            </span>

            <span className="flex items-center gap-2">
              <Leaf size={16} />
              Transparent impact
            </span>
          </div>

          {/* Security information */}
          <div className="mt-8 rounded-2xl border border-green-100 bg-green-50 p-5">
            <div className="flex items-center gap-2 text-forest">
              <ShieldCheck size={20} />
              <h3 className="font-bold">Safe and transparent contributions</h3>
            </div>

            <ul className="mt-4 space-y-3 text-xs leading-6 text-stone-600">
              <li className="flex items-start gap-2">
                <LockKeyhole size={15} className="mt-1 shrink-0 text-green-700" />
                Use only the official village committee QR code.
              </li>

              <li className="flex items-start gap-2">
                <ClipboardCheck size={15} className="mt-1 shrink-0 text-green-700" />
                Verify the recipient name in your UPI app before payment.
              </li>

              <li className="flex items-start gap-2">
                <ShieldCheck size={15} className="mt-1 shrink-0 text-green-700" />
                Never share your UPI PIN, OTP or banking password.
              </li>
            </ul>
          </div>
        </div>

        {/* Right: UPI QR code */}
        <div className="rounded-3xl border border-stone-100 bg-white p-7 text-center shadow-soft">
          <h3 className="font-display text-2xl font-extrabold text-forest">
            Contribute to Kollivalasa
          </h3>

          <p className="mt-2 text-sm text-stone-500">
            Scan the official QR code using any UPI payment app.
          </p>

          {/* QR Code */}
          <div className="mx-auto mt-6 flex max-w-[280px] justify-center rounded-2xl border border-stone-200 bg-white p-4">
            <img
              src="/qr.png"
              alt="Official Kollivalasa Village Committee UPI donation QR code"
              className="h-auto w-full object-contain"
            />
          </div>

          {/* Recipient information */}
          <div className="mt-5 rounded-xl bg-stone-50 p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
              Verified recipient name
            </p>

            <p className="mt-2 break-words text-sm font-extrabold text-forest">
              {recipientName}
            </p>

            <p className="mt-2 text-[10px] text-stone-500">
              Confirm this name matches the recipient shown in your UPI app.
            </p>
          </div>

          {/* Supported UPI apps */}
          <div className="mt-5 flex flex-wrap justify-center gap-3 text-xs font-semibold text-stone-600">
            <span>Google Pay</span>
            <span>• PhonePe</span>
            <span>• Paytm</span>
            <span>• BHIM UPI</span>
          </div>

          {/* Donation message */}
          <div className="mt-6 rounded-xl bg-green-50 p-4">
            <p className="text-sm font-bold text-forest">
              Every contribution makes a difference!
            </p>

            <p className="mt-2 text-xs leading-6 text-stone-600">
              Your support helps village development, education,
              infrastructure and community welfare.
            </p>
          </div>

          {/* Payment safety notice */}
          <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">
            <p className="text-xs font-bold text-amber-800">
              Payment safety notice
            </p>

            <p className="mt-2 text-[11px] leading-5 text-amber-800">
              Verify the recipient name and payment details before
              authorizing any transaction. Never share your UPI PIN
              or OTP with anyone.
            </p>
          </div>

          <p className="mt-5 text-[10px] leading-5 text-stone-400">
            Donations should be made only to the officially authorized
            village committee account. Please retain your UPI transaction
            receipt for reference.
          </p>
        </div>
      </section>
      <div className="container-page pb-16">
  <DonationForm />
</div>
    </>
  );
}
