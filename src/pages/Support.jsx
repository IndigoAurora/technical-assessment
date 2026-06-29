import {
  Headphones,
  Mail,
  MessageCircle,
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

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <Mail className="text-blue-600 mb-4" size={30} />

            <h2 className="font-semibold text-xl">
              Email Support
            </h2>

            <p className="text-slate-500 mt-2">
              support@shnoor.com
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <MessageCircle
              className="text-green-600 mb-4"
              size={30}
            />

            <h2 className="font-semibold text-xl">
              Live Chat
            </h2>

            <p className="text-slate-500 mt-2">
              Available during assessment hours.
            </p>
          </div>

        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8">

          <h2 className="text-2xl font-semibold mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-5">

            <div className="flex gap-3">
              <Clock3 className="text-orange-500" />

              <div>
                <h3 className="font-medium">
                  What happens if time runs out?
                </h3>

                <p className="text-slate-500">
                  Your assessment will be submitted automatically.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <ShieldCheck className="text-red-500" />

              <div>
                <h3 className="font-medium">
                  Can I switch tabs?
                </h3>

                <p className="text-slate-500">
                  No. Tab switching may be logged as a violation.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Headphones className="text-blue-500" />

              <div>
                <h3 className="font-medium">
                  Camera or microphone not working?
                </h3>

                <p className="text-slate-500">
                  Refresh permissions and contact support if the issue persists.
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