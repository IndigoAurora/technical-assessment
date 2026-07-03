import {
  Users,
  FileText,
  Trophy,
  CheckCircle,
  Clock,
  TrendingUp,
  Award,
  Activity,
} from "lucide-react";

const AdminReports = () => {
  const stats = [
    {
      title: "Total Candidates",
      value: "124",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Total Assessments",
      value: "18",
      icon: FileText,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Pass Rate",
      value: "82%",
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Average Score",
      value: "76%",
      icon: TrendingUp,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  const topCandidates = [
    {
      name: "Priya Sharma",
      role: "Frontend Developer",
      score: "95%",
    },
    {
      name: "Rahul Verma",
      role: "React Developer",
      score: "91%",
    },
    {
      name: "Neha Singh",
      role: "UI/UX Designer",
      score: "89%",
    },
    {
      name: "Amit Kumar",
      role: "Backend Developer",
      score: "87%",
    },
  ];

  const assessments = [
    {
      name: "Frontend Developer Test",
      assigned: 25,
      completed: 21,
      avgScore: "81%",
    },
    {
      name: "React Assessment",
      assigned: 18,
      completed: 15,
      avgScore: "77%",
    },
    {
      name: "JavaScript Assessment",
      assigned: 22,
      completed: 19,
      avgScore: "84%",
    },
  ];

  const recentActivity = [
    "Priya Sharma completed Frontend Assessment",
    "Rahul Verma assigned React Assessment",
    "Neha Singh result generated",
    "Amit Kumar completed JavaScript Assessment",
    "Assessment report exported by Admin",
  ];

  const recentResults = [
    {
      candidate: "Priya Sharma",
      assessment: "Frontend Test",
      score: "95%",
      status: "Pass",
    },
    {
      candidate: "Rahul Verma",
      assessment: "React Assessment",
      score: "91%",
      status: "Pass",
    },
    {
      candidate: "Neha Singh",
      assessment: "UI Assessment",
      score: "89%",
      status: "Pass",
    },
    {
      candidate: "Rohit Gupta",
      assessment: "Python Assessment",
      score: "58%",
      status: "Fail",
    },
  ];

  return (
    <div className="p-6 bg-slate-50 min-h-screen space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Reports
        </h1>
        <p className="text-slate-500 mt-1">
          Analytics and performance overview
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-sm text-slate-500">
                  {item.title}
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {item.value}
                </h2>
              </div>

              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.bg}`}
              >
                <Icon
                  size={22}
                  className={item.color}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Executive Summary */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Award
            size={20}
            className="text-blue-600"
          />
          <h2 className="text-lg font-bold">
            Executive Summary
          </h2>
        </div>

        <p className="text-slate-600 leading-7">
          Candidate performance remains
          strong across all assessments.
          Pass rate has reached 82% with an
          average score of 76%. Frontend
          Developer Test continues to show
          the highest completion rate and
          best candidate performance.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Candidates */}
        <div className="bg-white rounded-2xl border border-slate-200">
          <div className="p-5 border-b">
            <h2 className="font-bold text-lg">
              Top Performing Candidates
            </h2>
          </div>

          <div className="divide-y">
            {topCandidates.map(
              (candidate, index) => (
                <div
                  key={index}
                  className="p-4 flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-semibold">
                      {candidate.name}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {candidate.role}
                    </p>
                  </div>

                  <div className="text-green-600 font-bold text-lg">
                    {candidate.score}
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Activity */}
        <div className="bg-white rounded-2xl border border-slate-200">
          <div className="p-5 border-b">
            <div className="flex items-center gap-2">
              <Activity
                size={18}
                className="text-purple-600"
              />
              <h2 className="font-bold text-lg">
                Recent Activity
              </h2>
            </div>
          </div>

          <div className="p-5 space-y-4">
            {recentActivity.map(
              (activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <Clock
                    size={14}
                    className="text-slate-400"
                  />

                  <span className="text-sm text-slate-700">
                    {activity}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Assessment Statistics */}
      <div className="bg-white rounded-2xl border border-slate-200">
        <div className="p-5 border-b">
          <h2 className="font-bold text-lg">
            Assessment Statistics
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="text-left p-4">
                  Assessment
                </th>
                <th className="text-left p-4">
                  Assigned
                </th>
                <th className="text-left p-4">
                  Completed
                </th>
                <th className="text-left p-4">
                  Average Score
                </th>
              </tr>
            </thead>

            <tbody>
              {assessments.map(
                (assessment, index) => (
                  <tr
                    key={index}
                    className="border-b"
                  >
                    <td className="p-4 font-medium">
                      {assessment.name}
                    </td>

                    <td className="p-4">
                      {assessment.assigned}
                    </td>

                    <td className="p-4">
                      {assessment.completed}
                    </td>

                    <td className="p-4 text-green-600 font-semibold">
                      {assessment.avgScore}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Results */}
      <div className="bg-white rounded-2xl border border-slate-200">
        <div className="p-5 border-b">
          <h2 className="font-bold text-lg">
            Recent Results
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="text-left p-4">
                  Candidate
                </th>
                <th className="text-left p-4">
                  Assessment
                </th>
                <th className="text-left p-4">
                  Score
                </th>
                <th className="text-left p-4">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {recentResults.map(
                (result, index) => (
                  <tr
                    key={index}
                    className="border-b"
                  >
                    <td className="p-4">
                      {result.candidate}
                    </td>

                    <td className="p-4">
                      {result.assessment}
                    </td>

                    <td className="p-4 font-semibold">
                      {result.score}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          result.status ===
                          "Pass"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {result.status}
                      </span>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;