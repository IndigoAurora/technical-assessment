import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";


const Submitted = () => {
  return (
    <main 
      className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6"
      role="main"
      aria-labelledby="success-heading"
    >
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-slate-200 p-6 xs:p-8 sm:p-10 text-center max-w-xl w-full transition-all duration-200 ease-in-out">
        
        {/* Decorative Success Icon - Hidden from Screen Readers to avoid audible noise */}
        <div className="flex justify-center mb-5" aria-hidden="true">
          <CheckCircle2
            size={80}
            className="text-emerald-600 w-16 h-16 sm:w-20 sm:h-20"
          />
        </div>

        <h1 
          id="success-heading" 
          className="text-2xl xs:text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight"
        >
          Assessment Submitted
        </h1>

        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          Thank you for completing your assessment. Your responses have been submitted successfully and are now under review.
        </p>

        {/* Status Callout Box - Boosted colors to pass WCAG AA Contrast ratio requirements */}
        <div 
          className="mt-6 sm:mt-8 bg-emerald-50 border border-emerald-200 rounded-xl sm:rounded-2xl p-4"
          role="status"
          aria-live="polite"
        >
          <p className="text-emerald-800 font-semibold text-base">
            Submission Successful
          </p>

          <p className="text-emerald-700 text-xs sm:text-sm mt-1 font-medium">
            You may now safely close this window.
          </p>
        </div>

        {/* Action Button - Touch target optimized (min-height 48px) & focus states defined */}
        <Link
          to="/"
          role="button"
          aria-label="Navigate back to your main system dashboard"
          className="inline-block mt-6 sm:mt-8 bg-[#0F1F5C] text-white px-6 py-3.5 sm:py-3 text-sm sm:text-base font-medium rounded-xl hover:bg-[#162a7a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F1F5C] active:scale-[0.98] transition-all w-full sm:w-auto"
        >
          Back to Dashboard
        </Link>

      </div>
    </main>
  );
};

// Wrap in memo to guarantee zero unnecessary parent updates leak into this view layer
export default React.memo(Submitted);