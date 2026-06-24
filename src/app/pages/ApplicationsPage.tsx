import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface Application {
  id: string;
  tender_title: string;
  company_name: string;
  phone: string;
  status: string;
  created_at: string;
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error && data) {
      setApplications(data);
    }

    setLoading(false);
  };
  const cancelApplication = async (id: string) => {
  const { error } = await supabase
    .from("applications")
    .update({ status: "Cancelled" })
    .eq("id", id);

  if (error) {
    alert(error.message);
    return;
  }

  setApplications((prev) =>
    prev.map((app) =>
      app.id === id ? { ...app, status: "Cancelled" } : app
    )
  );

  alert("Application Cancelled");
};

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">Loading...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          My Applications
        </h1>

        {applications.length === 0 ? (
          <div className="bg-card rounded-xl shadow p-8 text-center">
            <h2 className="text-2xl font-semibold">
              No Applications Yet
            </h2>

            <p className="text-gray-500 mt-2">
              Apply for a tender to see it here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {applications.map((app) => (
              <div
                key={app.id}
                className="bg-card rounded-xl shadow p-6"
              >
                <h2 className="text-2xl font-bold">
                  {app.tender_title}
                </h2>

                <div className="mt-4 space-y-2">
                  <p>
                    <strong>Company:</strong> {app.company_name}
                  </p>

                  <p>
                    <strong>Phone:</strong> {app.phone}
                  </p>

                  <p>
  <strong>Status:</strong>{" "}
  <span
    className={`font-bold ${
      app.status === "Cancelled"
        ? "text-red-600"
        : "text-yellow-600"
    }`}
  >
    {app.status}
  </span>
</p>

                  <p>
                    <strong>Applied On:</strong>{" "}
                    {new Date(app.created_at).toLocaleDateString()}
                  </p>
                  {app.status !== "Cancelled" && (
  <button
    onClick={() => cancelApplication(app.id)}
    className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
  >
    ❌ Cancel Application
  </button>
)}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}