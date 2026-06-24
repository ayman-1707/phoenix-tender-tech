import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import React from "react";
import { useNavigate } from "react-router";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [savedCount, setSavedCount] = useState(0);
  const [applicationCount, setApplicationCount] = useState(0);
  const [savedTenders, setSavedTenders] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const navigate = useNavigate();
  useEffect(() => {
  const getUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    setUser(user);
      if (user) {
       const { data: profileData } = await supabase
       .from("profiles")
       .select("*")
      .eq("id", user.id)
      .single();

      if (profileData) {
      setProfile(profileData);
    }
  }

    if (user) {
  // Saved Tenders Count
  const { count: savedCount } = await supabase
    .from("saved_tenders")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  setSavedCount(savedCount || 0);

  // Applications Count
  const { count: appCount } = await supabase
    .from("applications")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  setApplicationCount(appCount || 0);
}
    if (user) {
  const { data } = await supabase
    .from("saved_tenders")
    .select("*")
    .eq("user_id", user.id);

  if (data) {
    setSavedTenders(data);
    setSavedCount(data.length);
  }
}
    console.log(user);
  };

  getUser();
}, []);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          👋 Welcome Back
        </h1>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-card rounded-xl shadow p-6">
            <h3 className="text-gray-500">
              Saved Tenders
            </h3>

            <h2 className="text-4xl font-bold mt-2">
             {savedCount}
            </h2>
          </div>

          <div className="bg-card rounded-xl shadow p-6">
            <h3 className="text-gray-500">
              Applications
            </h3>

            <h2 className="text-4xl font-bold mt-2">
  {applicationCount}
</h2>
          </div>

          <div className="bg-card rounded-xl shadow p-6">
            <h3 className="text-gray-500">
              Profile
            </h3>

            <h2 className="text-4xl font-bold mt-2">
              100%
            </h2>
          </div>

        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Profile */}

          <div className="bg-card rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold mb-5">
              My Profile
            </h2>

            <div className="space-y-3">

              <p>
               <strong>Name:</strong> {profile?.full_name || "Not Added"}
              </p>

               <p>
                <strong>Email:</strong> {profile?.email || user?.email}
              </p>

              <p>
                <strong>Company:</strong> {profile?.company || "Not Added"}
              </p>

              <p>
               <strong>Phone:</strong> {profile?.phone || "Not Added"}
              </p>
            </div>

          </div>

          {/* Quick Actions */}

          <div className="bg-card rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold mb-5">
              Quick Actions
            </h2>

            <div className="space-y-4">

              <button
                onClick={() => navigate("/tenders")}
                className="w-full bg-primary text-white py-3 rounded-lg"
              >
                Browse Tenders
              </button>

              <button
  onClick={() => navigate("/saved-tenders")}
  className="w-full bg-secondary text-white py-3 rounded-lg hover:opacity-90 transition"
>
  Saved Tenders
</button>

              <button
  onClick={() => navigate("/applications")}
  className="w-full bg-green-600 text-white py-3 rounded-lg"
>
  My Applications
</button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}