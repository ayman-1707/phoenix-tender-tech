import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function AdminPage() {
    const ADMIN_EMAILS = [
  "ayman.atlasms@gmail.com",
];
  const [tenders, setTenders] = useState<any[]>([]);

  const [form, setForm] = useState({
    title: "",
    department: "",
    category: "",
    amount: "",
    location: "",
    deadline: "",
    description: "",
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
  checkAdmin();
}, []);

async function checkAdmin() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    window.location.href = "/";
    return;
  }

  if (!ADMIN_EMAILS.includes(user.email ?? "")) {
    alert("Access Denied");
    window.location.href = "/";
    return;
  }

  loadTenders();
}
  async function loadTenders() {
  const { data, error } = await supabase
    .from("tenders")
    .select("*")
    .order("created_at", { ascending: false });



  if (data) {
    setTenders(data);
  }
}

  async function saveTender() {

    const {
  data: { user },
} = await supabase.auth.getUser();


    if (editingId) {
      const { error } = await supabase
        .from("tenders")
        .update(form)
        .eq("id", editingId);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Tender Updated Successfully ✅");
    } else {
      const { error } = await supabase
        .from("tenders")
        .insert(form);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Tender Added Successfully ✅");
    }

    setForm({
      title: "",
      department: "",
      category: "",
      amount: "",
      location: "",
      deadline: "",
      description: "",
    });

    setEditingId(null);

    loadTenders();
  }

  async function deleteTender(id: string) {
    const ok = window.confirm(
      "Are you sure you want to delete this tender?"
    );

    if (!ok) return;

    const { error } = await supabase
      .from("tenders")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    setTenders((prev) => prev.filter((t) => t.id !== id));

    alert("Tender Deleted Successfully ✅");
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Tender Management
      </h1>

      <div className="bg-white rounded-xl shadow p-6 mb-8">

        <h2 className="text-2xl font-bold mb-5">
          {editingId ? "Edit Tender" : "Add Tender"}
        </h2>

        <input
          className="border p-3 rounded w-full mb-3"
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          className="border p-3 rounded w-full mb-3"
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({ ...form, department: e.target.value })
          }
        />

        <input
          className="border p-3 rounded w-full mb-3"
          placeholder="Category"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        <input
          className="border p-3 rounded w-full mb-3"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />

        <input
          className="border p-3 rounded w-full mb-3"
          placeholder="Location"
          value={form.location}
          onChange={(e) =>
            setForm({ ...form, location: e.target.value })
          }
        />

        <input
          type="date"
          className="border p-3 rounded w-full mb-3"
          value={form.deadline}
          onChange={(e) =>
            setForm({ ...form, deadline: e.target.value })
          }
        />

        <textarea
          className="border p-3 rounded w-full mb-4"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button
          onClick={saveTender}
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          {editingId ? "Update Tender" : "Add Tender"}
        </button>

      </div>
            {tenders.map((tender) => (
        <div
          key={tender.id}
          className="bg-white rounded-xl shadow p-6 mb-5"
        >
          <h2 className="text-2xl font-bold">
            {tender.title}
          </h2>

          <p>
            <strong>Department:</strong> {tender.department}
          </p>

          <p>
            <strong>Category:</strong> {tender.category}
          </p>

          <p>
            <strong>Amount:</strong> {tender.amount}
          </p>

          <p>
            <strong>Location:</strong> {tender.location}
          </p>

          <p>
            <strong>Deadline:</strong> {tender.deadline}
          </p>

          <p className="mt-2">
            {tender.description}
          </p>

          <div className="flex gap-3 mt-5">

            <button
              onClick={() => {
                setEditingId(tender.id);

                setForm({
                  title: tender.title,
                  department: tender.department,
                  category: tender.category,
                  amount: tender.amount,
                  location: tender.location,
                  deadline: tender.deadline,
                  description: tender.description,
                });
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => deleteTender(tender.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
            >
              Delete
            </button>

          </div>

        </div>
      ))}

    </div>
  );
}