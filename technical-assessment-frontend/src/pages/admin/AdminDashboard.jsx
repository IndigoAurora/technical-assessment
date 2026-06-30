import {
  Users,
  FileText,
  Trophy,
  Clock3,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const AdminDashboard = () => {
  const stats = [
    {
      title: "Total Candidates",
      value: "248",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Assessments",
      value: "15",
      icon: FileText,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      title: "Completed",
      value: "186",
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Pending",
      value: "62",
      icon: Clock3,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      title: "Average Score",
      value: "78%",
      icon: Trophy,
      color: "text-yellow-600",
      bg: "bg-yellow-100",
    },
    {
      title: "Pass Rate",
      value: "82%",
      icon: TrendingUp,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
  ];

  return (
    <div>
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#081B4B]">
          Admin Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Overview of candidates, assessments and results.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">
                    {item.title}
                  </p>

                  <h2 className="text-3xl font-bold mt-2 text-slate-900">
                    {item.value}
                  </h2>
                </div>

                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.bg}`}
                >
                  <Icon
                    size={26}
                    className={item.color}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tables Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Candidates */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-semibold mb-4">
            Recent Candidates
          </h2>

          <div className="space-y-4">
            {[
              "Kajal Sharma",
              "Rahul Kumar",
              "Ankit Verma",
              "Priya Singh",
            ].map((candidate) => (
              <div
                key={candidate}
                className="flex items-center justify-between border-b pb-3"
              >
                <div>
                  <p className="font-medium">
                    {candidate}
                  </p>

                  <p className="text-sm text-slate-500">
                    Frontend Developer
                  </p>
                </div>

                <span className="text-green-600 font-medium">
                  Completed
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Results */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-semibold mb-4">
            Recent Results
          </h2>

          <div className="space-y-4">
            {[
              { name: "Kajal Sharma", score: "92%" },
              { name: "Rahul Kumar", score: "84%" },
              { name: "Priya Singh", score: "88%" },
              { name: "Ankit Verma", score: "76%" },
            ].map((result) => (
              <div
                key={result.name}
                className="flex items-center justify-between border-b pb-3"
              >
                <span>{result.name}</span>

                <span className="font-bold text-blue-600">
                  {result.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;