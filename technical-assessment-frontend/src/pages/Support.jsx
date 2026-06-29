import {
  Headphones,
  Mail,
  Phone,
  Clock3,
  ShieldCheck,
} from "lucide-react";

const Support = () => {
  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm mb-6">
          <div className="flex items-center gap-4">
            <Headphones
              size={40}
              className="text-blue-600"
            />

            <div>
              <h1 className="text-3xl font-bold text-[#0F1F5C]">
                Support Center
              </h1>

              <p className="text-slate-500 mt-2">
                Need help during your assessment?
              </p>
            </div>
          </div>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">

          {/* Email Support */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <Mail
              className="text-blue-600 mb-4"
              size={32}
            />

            <h2 className="font-semibold text-xl text-slate-900">
              Email Support
            </h2>

            <p className="text-slate-500 mt-2">
              support@shnoor.com
            </p>

            <p className="text-slate-500 text-sm mt-1">
              Reach out for assessment or technical queries.
            </p>
          </div>

          {/* Helpline */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-4">
              <Phone
              size={24}
              className="text-green-600"
           />
          </div>

            <h2 className="font-semibold text-xl text-slate-900">
              Helpline Number
            </h2>

            <p className="text-slate-500 mt-2 font-medium">
             +91-9429694298
           </p>

            <p className="text-slate-500 text-sm mt-1">
              Available Monday - Friday, 9:00 AM to 6:00 PM
            </p>
          </div>

        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">

            <div className="flex gap-4">
              <Clock3
                size={24}
                className="text-orange-500 flex-shrink-0"
              />

              <div>
                <h3 className="font-medium text-slate-900">
                  What happens if time runs out?
                </h3>

                <p className="text-slate-500 mt-1">
                  Your assessment will be submitted automatically once the timer reaches zero.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <ShieldCheck
                size={24}
                className="text-red-500 flex-shrink-0"
              />

              <div>
                <h3 className="font-medium text-slate-900">
                  Can I switch tabs during the assessment?
                </h3>

                <p className="text-slate-500 mt-1">
                  No. Tab switching may be recorded as a violation and reviewed by administrators.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Headphones
                size={24}
                className="text-blue-500 flex-shrink-0"
              />

              <div>
                <h3 className="font-medium text-slate-900">
                  Camera or microphone not working?
                </h3>

                <p className="text-slate-500 mt-1">
                  Refresh your browser permissions and ensure your devices are connected properly.
                  If the issue persists, contact support immediately.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
};

export default Support;