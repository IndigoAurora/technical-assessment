import { CheckCircle2 } from "lucide-react";

const Submitted = () => {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-10 text-center max-w-lg w-full">
        <CheckCircle2
          className="mx-auto text-green-600 mb-4"
          size={64}
        />

        <h1 className="text-3xl font-bold text-slate-900">
          Assessment Submitted
        </h1>

        <p className="mt-3 text-slate-600">
          Thank you! Your assessment has been submitted successfully.
        </p>
      </div>
    </main>
  );
};

export default Submitted;