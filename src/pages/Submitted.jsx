import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const Submitted = () => {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-10 text-center max-w-xl w-full">

        <CheckCircle2
          size={80}
          className="mx-auto text-green-600 mb-5"
        />

        <h1 className="text-4xl font-bold text-slate-900">
          Assessment Submitted
        </h1>

        <p className="mt-4 text-slate-600 leading-relaxed">
          Thank you for completing your assessment.
          Your responses have been submitted successfully
          and are now under review.
        </p>

        <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-4">
          <p className="text-green-700 font-medium">
            Submission Successful
          </p>

          <p className="text-green-600 text-sm mt-1">
            You may now close this window.
          </p>
        </div>

        <Link
          to="/dashboard"
          className="inline-block mt-8 bg-[#0F1F5C] text-white px-6 py-3 rounded-xl hover:bg-[#162a7a] transition"
        >
          Back to Dashboard
        </Link>

      </div>
    </main>
  );
};

export default Submitted;