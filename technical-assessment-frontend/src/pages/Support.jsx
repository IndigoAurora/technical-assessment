import React from "react";
import {
  Headphones,
  Mail,
  Phone,
  Clock3,
  ShieldCheck,
} from "lucide-react";

const Support = React.memo(() => {
  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600 flex-shrink-0">
              <Headphones
                size={36}
                aria-hidden="true"
                className="sm:w-10 sm:h-10"
              />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F1F5C] tracking-tight">
                Support Center
              </h1>
              <p className="text-slate-600 mt-1 sm:mt-2 text-sm sm:text-base">
                Need help during your assessment? We are here to assist you.
              </p>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Contact Channels">
          <address className="not-italic bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between transition-shadow hover:shadow-md">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Mail
                  size={24}
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-semibold text-xl text-slate-900">
                Email Support
              </h2>
              <a 
                href="mailto:support@shnoor.com" 
                className="inline-block text-blue-600 hover:text-blue-800 font-medium mt-2 break-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md"
                aria-label="Send an email to support@shnoor.com"
              >
                support@shnoor.com
              </a>
            </div>
            <p className="text-slate-600 text-sm mt-3">
              Reach out for assessment setups or immediate technical escalations.
            </p>
          </address>

          <address className="not-italic bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between transition-shadow hover:shadow-md">
            <div>
              <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-4 text-green-600">
                <Phone
                  size={24}
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-semibold text-xl text-slate-900">
                Helpline Number
              </h2>
              <a 
                href="tel:+919429694298" 
                className="inline-block text-green-700 hover:text-green-900 font-semibold mt-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-md"
                aria-label="Call support helpline at +91-9429694298"
              >
                +91-9429694298
              </a>
            </div>
            <p className="text-slate-600 text-sm mt-3">
              Available Monday - Friday, 9:00 AM to 6:00 PM (IST)
            </p>
          </address>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6 division-y division-slate-100">
            <article className="flex gap-4 items-start">
              <div className="p-2 bg-orange-50 rounded-lg text-orange-600 flex-shrink-0">
                <Clock3
                  size={20}
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="font-semibold text-base text-slate-900">
                  What happens if time runs out?
                </h3>
                <p className="text-slate-600 mt-1 text-sm sm:text-base leading-relaxed">
                  Your assessment will be captured and submitted automatically by the portal once the countdown timer hits zero.
                </p>
              </div>
            </article>

            <article className="flex gap-4 items-start">
              <div className="p-2 bg-red-50 rounded-lg text-red-600 flex-shrink-0">
                <ShieldCheck
                  size={20}
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="font-semibold text-base text-slate-900">
                  Can I switch tabs during the assessment?
                </h3>
                <p className="text-slate-600 mt-1 text-sm sm:text-base leading-relaxed">
                  No. Tab switching triggers navigation detection alerts. Incidents are flagged automatically for administrative review.
                </p>
              </div>
            </article>

            <article className="flex gap-4 items-start">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600 flex-shrink-0">
                <Headphones
                  size={20}
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="font-semibold text-base text-slate-900">
                  Camera or microphone not working?
                </h3>
                <p className="text-slate-600 mt-1 text-sm sm:text-base leading-relaxed">
                  Clear your browser permission cache and re-allow system access. For persistence errors, verify device configurations or contact local desk teams via live channels.
                </p>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
});

export default Support;