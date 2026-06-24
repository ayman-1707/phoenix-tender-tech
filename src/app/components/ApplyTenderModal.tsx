import { useState } from "react";
import { supabase } from "../../lib/supabase";

interface Props {
  open: boolean;
  onClose: () => void;
  tender: any;
}

export default function ApplyTenderModal({
  open,
  onClose,
  tender,
}: Props) {
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");

  if (!open) return null;

  const submitApplication = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login");
      return;
    }

    const { error } = await supabase
      .from("applications")
      .insert({
  user_id: user.id,
  tender_title: tender.title,
  company_name: company,
  phone: phone,
  status: "Pending",
});

    if (error) {
      alert(error.message);
    } else {
      alert("Application Submitted Successfully 🎉");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl p-8 w-[500px]">

        <h2 className="text-2xl font-bold mb-6">
          Apply for Tender
        </h2>

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          className="w-full border p-3 rounded mb-6"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button
          onClick={submitApplication}
          className="w-full bg-primary text-white py-3 rounded-lg"
        >
          Submit Application
        </button>

      </div>

    </div>
  );
}