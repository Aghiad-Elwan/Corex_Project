import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const TYPES = ["WEB", "MOBILE", "UI/UX"];

const StartProject = () => {
  const navigate = useNavigate();

  const toNumber = useMemo(() => "963993599573", []); // wa.me needs digits only

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("WEB");
  const [brief, setBrief] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  const onSend = (e) => {
    e.preventDefault();
    setErr("");

    if (!name.trim()) return setErr("Please enter your name.");
    if (!email.trim() || !isValidEmail(email)) return setErr("Please enter a valid email.");
    if (!phone.trim()) return setErr("Please enter your phone number.");
    if (!brief.trim()) return setErr("Please write a short description.");

    const msg =
      `New Project Request (CoreX)%0A` +
      `---------------------------%0A` +
      `Name: ${name}%0A` +
      `Email: ${email}%0A` +
      `Phone: ${phone}%0A` +
      `Type: ${projectType}%0A` +
      `Budget: ${budget || "-"}%0A` +
      `Timeline: ${timeline || "-"}%0A` +
      `Description: ${brief}%0A`;

    const url = `https://wa.me/${toNumber}?text=${encodeURIComponent(
      msg.replaceAll("%0A", "\n") // keep readable before encode
    )}`;

    // Opens WhatsApp (web/mobile) with prefilled message
    window.open(url, "_blank");
  };

  return (
    <section className="min-h-screen bg-background pt-28 pb-24">
      <div className="container mx-auto px-6">
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-4xl font-bold text-white">Start Your Project</h1>
            <p className="text-gray-400 mt-2">
              Fill the form and we’ll open WhatsApp with your message ready to send.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/5 transition-all"
          >
            Back
          </button>
        </div>

        <form
          onSubmit={onSend}
          className="glass-card rounded-3xl p-8 border border-white/10 max-w-3xl"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-300">Name *</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
                placeholder="Your name..."
              />
            </div>

            <div>
              <label className="text-sm text-gray-300">Email *</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
                placeholder="you@email.com"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <div>
              <label className="text-sm text-gray-300">Project Type</label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-300">Phone *</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
                placeholder="+963..."
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <div>
              <label className="text-sm text-gray-300">Approx Budget</label>
              <input
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
                placeholder="$500 - $2000 ..."
              />
            </div>

            <div>
              <label className="text-sm text-gray-300">Timeline / Duration</label>
              <input
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
                placeholder="2 weeks, 1 month..."
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="text-sm text-gray-300">Short Description *</label>
            <textarea
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              className="mt-2 w-full min-h-[140px] rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-accent/60"
              placeholder="Tell us what you want to build..."
            />
          </div>

          {err && (
            <div className="mt-5 text-red-300 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              {err}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 mt-7">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
            >
              Cancel
            </button>

            <button type="submit" className="btn-gradient px-6 py-3 rounded-xl font-bold">
              Send
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            Note: This opens WhatsApp with your message. Actual sending happens from WhatsApp.
          </p>
        </form>
      </div>
    </section>
  );
};

export default StartProject;
