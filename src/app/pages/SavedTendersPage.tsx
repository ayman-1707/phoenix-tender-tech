import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function SavedTendersPage() {
  const [tenders, setTenders] = useState<any[]>([]);

  useEffect(() => {
    loadTenders();
  }, []);

  const loadTenders = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("saved_tenders")
      .select("*")
      .eq("user_id", user.id);

    if (!error && data) {
      setTenders(data);
    }
  };
  const removeTender = async (id: number) => {
  const { error } = await supabase
    .from("saved_tenders")
    .delete()
    .eq("id", id);

  if (error) {
    alert(error.message);
    return;
  }

  setTenders((prev) => prev.filter((tender) => tender.id !== id));
};

  return (
    
    <div className="max-w-6xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold mb-8">
        ❤️ My Saved Tenders
      </h1>

      {tenders.length === 0 ? (
        <p>No saved tenders.</p>
      ) : (
        <div className="space-y-5">
          {tenders.map((tender) => (
            <div
              key={tender.id}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h2 className="text-xl font-bold">
                {tender.tender_title}
              </h2>

              <p className="mt-2">
                Department: {tender.department}
              </p>

              <p>
                Category: {tender.category}
              </p>

              <p>
                Location: {tender.location}
              </p>

              <p>
                Deadline: {tender.deadline}
              </p>
              <button
  onClick={() => removeTender(tender.id)}
  className="mt-5 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
>
  🗑 Remove
</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}