import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    full_name: "",
    email: "",
    phone: "",
    company: "",
    gst: "",
    address: "",
    city: "",
    state: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (data) {
      setProfile(data);
    }
  }

  async function saveProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      ...profile,
    });

    console.log("Profile:", profile);
console.log("User:", user);

if (error) {
  console.error(error);
  alert(error.message);
} else {
  console.log("Saved successfully");
  alert("Profile Saved Successfully 🎉");
}
  }

  return (
    <div className="min-h-screen bg-[#FFF7F2] p-10">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-4xl font-bold mb-8">
          My Profile
        </h1>

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="Full Name"
          value={profile.full_name}
          onChange={(e) =>
            setProfile({ ...profile, full_name: e.target.value })
          }
        />

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="Email"
          value={profile.email}
          onChange={(e) =>
            setProfile({ ...profile, email: e.target.value })
          }
        />

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="Phone"
          value={profile.phone}
          onChange={(e) =>
            setProfile({ ...profile, phone: e.target.value })
          }
        />

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="Company"
          value={profile.company}
          onChange={(e) =>
            setProfile({ ...profile, company: e.target.value })
          }
        />

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="GST Number"
          value={profile.gst}
          onChange={(e) =>
            setProfile({ ...profile, gst: e.target.value })
          }
        />

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="Address"
          value={profile.address}
          onChange={(e) =>
            setProfile({ ...profile, address: e.target.value })
          }
        />

        <div className="grid grid-cols-2 gap-4">

          <input
            className="border p-3 rounded"
            placeholder="City"
            value={profile.city}
            onChange={(e) =>
              setProfile({ ...profile, city: e.target.value })
            }
          />

          <input
            className="border p-3 rounded"
            placeholder="State"
            value={profile.state}
            onChange={(e) =>
              setProfile({ ...profile, state: e.target.value })
            }
          />

        </div>

        <button
          onClick={saveProfile}
          className="mt-8 w-full bg-orange-500 text-white py-3 rounded-lg font-bold"
        >
          Save Profile
        </button>

      </div>
    </div>
  );
}