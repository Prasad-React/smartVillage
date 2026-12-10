
import { useState, type FormEvent } from "react";
import {
  Send,
  CheckCircle,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

interface DonationFormData {
  donorName: string;
  amount: string;
  transactionReference: string;
  paymentDate: string;
  message: string;
  allowPublicDisplay: boolean;
}

const initialForm: DonationFormData = {
  donorName: "",
  amount: "",
  transactionReference: "",
  paymentDate: "",
  message: "",
  allowPublicDisplay: false,
};

export default function DonationForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const updateField = (
    field: keyof DonationFormData,
    value: string | boolean
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    if (!/^\d+(\.\d{1,2})?$/.test(form.amount) || Number(form.amount) <= 0) {
      setError("Please enter a valid donation amount.");
      return;
    }

    if (!/^[a-zA-Z0-9]{12,35}$/.test(form.transactionReference.trim())) {
      setError("Please enter a valid UPI transaction reference.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          donorName: form.donorName.trim(),
          amount: Number(form.amount),
          transactionReference: form.transactionReference.trim(),
          paymentDate: form.paymentDate,
          message: form.message.trim(),
          allowPublicDisplay: form.allowPublicDisplay,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to submit donation details.");
      }

      setSuccess(
        "Your donation details have been submitted. The committee will verify your payment."
      );

      setForm(initialForm);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-12 rounded-3xl border border-stone-100 bg-white p-6 shadow-soft md:p-8">
      <div className="mb-7">
        <div className="flex items-center gap-2 text-green-700">
          <ShieldCheck size={22} />
          <span className="text-xs font-bold uppercase tracking-wider">
            Donation confirmation
          </span>
        </div>

        <h2 className="mt-3 font-display text-2xl font-extrabold text-forest">
          Submit Your Donation Details
        </h2>

        <p className="mt-2 text-sm leading-6 text-stone-500">
          After completing your UPI payment, provide your details
          so the village committee can verify your contribution.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-bold text-stone-700">
            Donor Name *
          </label>
          <input
            required
            maxLength={100}
            value={form.donorName}
            onChange={(e) => updateField("donorName", e.target.value)}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-green-700"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-bold text-stone-700">
              Donation Amount (₹) *
            </label>
            <input
              required
              type="number"
              min="1"
              max="10000000"
              step="0.01"
              value={form.amount}
              onChange={(e) => updateField("amount", e.target.value)}
              placeholder="Example: 1000"
              className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-green-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-stone-700">
              Payment Date *
            </label>
            <input
              required
              type="date"
              max={new Date().toLocaleDateString("en-CA")}
              value={form.paymentDate}
              onChange={(e) => updateField("paymentDate", e.target.value)}
              className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-green-700"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-stone-700">
            UPI Transaction Reference / UTR *
          </label>
          <input
            required
            minLength={12}
            maxLength={35}
            value={form.transactionReference}
            onChange={(e) =>
              updateField("transactionReference", e.target.value)
            }
            placeholder="Enter your UPI transaction reference"
            className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-green-700"
          />
          <p className="mt-2 text-xs text-stone-400">
            Find this reference in your UPI payment history.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-stone-700">
            Message (Optional)
          </label>
          <textarea
            rows={3}
            maxLength={500}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Share your wishes for Kollivalasa..."
            className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-green-700"
          />
        </div>

        <div className="space-y-3 rounded-xl bg-stone-50 p-4">
          <p className="text-sm font-bold text-forest">
            Privacy and public display
          </p>

          <label className="flex items-start gap-3 text-xs leading-5 text-stone-600">
            <input
              required
              type="checkbox"
              className="mt-1 accent-green-700"
            />
            I confirm that the submitted payment information is accurate
            and consent to its use for donation verification.
          </label>

          <label className="flex items-start gap-3 text-xs leading-5 text-stone-600">
            <input
              type="checkbox"
              checked={form.allowPublicDisplay}
              onChange={(e) =>
                updateField("allowPublicDisplay", e.target.checked)
              }
              className="mt-1 accent-green-700"
            />
            I voluntarily allow my name and donation amount to be
            displayed on the public donation page.
          </label>

          <p className="text-[11px] leading-5 text-stone-400">
            Your transaction reference and other private payment
            information will never be displayed publicly.
          </p>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-start gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-800">
            <CheckCircle size={18} className="mt-0.5 shrink-0" />
            {success}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-4 text-sm font-extrabold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send size={17} />
              Submit Donation Details
            </>
          )}
        </button>
      </form>
    </section>
  );
}
