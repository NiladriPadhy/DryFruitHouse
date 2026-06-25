import { CircleCheck } from 'lucide-react';

/** Success confirmation shown after a successful inquiry submission. */
export function FormSuccess({ onReset }: Readonly<{ onReset: () => void }>) {
  return (
    <output className="flex flex-col items-center rounded-3xl border border-olive/30 bg-pistachio/10 p-10 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-olive/15 text-olive">
        <CircleCheck className="h-8 w-8" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-2xl text-espresso">Thank you for reaching out</h3>
      <p className="mt-2 max-w-md text-walnut">
        Your enquiry has been received. Our team will get back to you shortly. For urgent
        requests, please call your nearest branch.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-full border border-walnut/40 px-6 py-2.5 text-sm font-medium text-espresso transition-colors hover:border-walnut hover:bg-sand"
      >
        Send another enquiry
      </button>
    </output>
  );
}
