import { useState } from "react";
import { Check, Copy, Download, ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react";
import { PROFILE } from "../data/resumeData";

const NEXT_STEPS = [
  {
    step: "1",
    title: "Your email app opens pre-filled",
    detail: "Addressed directly to harshitmaurya1921@gmail.com with your inquiry details.",
  },
  {
    step: "2",
    title: "Quick response within 24 hours",
    detail: "Available for phone, video, or in-person discussions in Surat and across India.",
  },
  {
    step: "3",
    title: "Tailored portfolio & CV walkthrough",
    detail: "Review B2B/B2C sales metrics, CRM workflows, and marketing research decks.",
  },
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [company, setCompany] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [topic, setTopic] = useState("B2B / B2C Sales Leadership Role");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(null);
  const [launchedMailto, setLaunchedMailto] = useState(null);

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2200);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const buildMailtoHref = () => {
    const subjectText = `[Portfolio Inquiry] ${topic}${company ? ` — ${company}` : ""}`;
    const bodyLines = [
      "Hi Harshit,",
      "",
      message.trim(),
      "",
      "--- Sender Details ---",
      `Name: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
      `Organization: ${company.trim() || "Not specified"}`,
      `Phone: ${senderPhone.trim() || "Not specified"}`,
      `Inquiry Topic: ${topic}`,
    ];
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = buildMailtoHref();
    setLaunchedMailto(mailtoUrl);

    const tempLink = document.createElement("a");
    tempLink.href = mailtoUrl;
    tempLink.style.display = "none";
    document.body.appendChild(tempLink);
    tempLink.click();
    document.body.removeChild(tempLink);
  };

  return (
    <>
      {/* SquadRise Rounded Dark CTA + Inquiry Section on #fbf8f2 */}
      <section id="contact" className="no-print bg-[#fbf8f2] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[30px] bg-[#17132e] p-6 text-white shadow-[0_32px_70px_-30px_rgba(23,19,46,0.55)] sm:p-10 lg:p-12">
            {/* Coral Radial Top-Right Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,107,74,0.48),transparent_70%)]"
            />

            <div className="relative z-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Sidebar ("What happens next" + Direct Contact) */}
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold tracking-[0.16em] text-[#ffb547] uppercase">
                  Direct Inquiry
                </span>
                <h2 className="mt-2 font-head text-3xl leading-[1.1] font-semibold text-white sm:text-4xl">
                  Tell us what role or{" "}
                  <span className="italic text-[#ff6b4a]">growth goal</span> you have.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#cfcae8]">
                  Open to B2B/B2C sales strategy, client acquisition, business development, and
                  marketing roles across Gujarat and India.
                </p>

                {/* 3-Step "What happens next" */}
                <div className="mt-7 space-y-4 border-t border-white/15 pt-6">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#ffb547] uppercase">
                    What happens next
                  </p>
                  {NEXT_STEPS.map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ff6b4a] font-head text-xs font-semibold text-[#17132e]">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#cfcae8]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Direct Contact Pills */}
                <div className="mt-7 space-y-2.5">
                  <div className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/6 px-4 py-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 items-center gap-2.5 truncate text-xs font-semibold text-white hover:text-[#ff6b4a]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#ff6b4a]" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.email, "email")}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#cfcae8] hover:text-white"
                    >
                      {copied === "email" ? (
                        <>
                          <Check className="h-3 w-3 text-[#0f9d6b]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/6 px-4 py-3">
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-2.5 text-xs font-semibold text-white hover:text-[#ff6b4a]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#ff6b4a]" />
                      <span>{PROFILE.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.phone, "phone")}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#cfcae8] hover:text-white"
                    >
                      {copied === "phone" ? (
                        <>
                          <Check className="h-3 w-3 text-[#0f9d6b]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-2xl border border-white/12 bg-white/6 px-4 py-3 text-xs text-[#cfcae8]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#ff6b4a]" />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              {/* Right High-Contrast White Inquiry Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="rounded-[26px] bg-white p-6 text-[#17132e] shadow-xl sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-head text-2xl font-semibold text-[#17132e]">
                        Send an Inquiry
                      </h3>
                      <p className="mt-1 text-xs text-[#58546f]">
                        Fill out your details and click Send — opens your email app with{" "}
                        <strong className="font-semibold text-[#17132e]">{PROFILE.email}</strong>{" "}
                        pre-addressed.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#17132e]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ananya Mehta"
                        className="mt-1.5 w-full rounded-[14px] border border-[#231c50]/14 bg-[#fbf8f2] px-3.5 py-2.5 text-sm text-[#17132e] placeholder-[#58546f]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#17132e]"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="e.g. ananya@company.com"
                        className="mt-1.5 w-full rounded-[14px] border border-[#231c50]/14 bg-[#fbf8f2] px-3.5 py-2.5 text-sm text-[#17132e] placeholder-[#58546f]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-[#17132e]"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Acme Enterprise"
                        className="mt-1.5 w-full rounded-[14px] border border-[#231c50]/14 bg-[#fbf8f2] px-3.5 py-2.5 text-sm text-[#17132e] placeholder-[#58546f]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#17132e]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        placeholder="e.g. +91 98XXXXXXXX"
                        className="mt-1.5 w-full rounded-[14px] border border-[#231c50]/14 bg-[#fbf8f2] px-3.5 py-2.5 text-sm text-[#17132e] placeholder-[#58546f]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold text-[#17132e]"
                    >
                      Opportunity / Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-[14px] border border-[#231c50]/14 bg-[#fbf8f2] px-3.5 py-2.5 text-sm text-[#17132e] focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                    >
                      <option>B2B / B2C Sales Leadership Role</option>
                      <option>Marketing Strategy &amp; Research Role</option>
                      <option>Business Development / Account Management</option>
                      <option>Consulting / Market Analysis Project</option>
                    </select>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#17132e]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share role details, territory scope, or preferred meeting time..."
                      className="mt-1.5 w-full rounded-[14px] border border-[#231c50]/14 bg-[#fbf8f2] px-3.5 py-2.5 text-sm text-[#17132e] placeholder-[#58546f]/60 focus:border-[#ff6b4a] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {launchedMailto && (
                    <div className="mt-4 flex flex-col justify-between gap-2 rounded-2xl border border-[#231c50]/12 bg-[#f5eee2] px-4 py-3 text-xs text-[#58546f] sm:flex-row sm:items-center">
                      <span>
                        Email draft ready for{" "}
                        <strong className="text-[#17132e]">{PROFILE.email}</strong>.
                      </span>
                      <div className="flex items-center gap-3">
                        <a
                          href={launchedMailto}
                          className="inline-flex items-center gap-1 font-semibold text-[#c93a18] hover:underline"
                        >
                          Re-open Email App
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              `To: ${PROFILE.email}\nTopic: ${topic}\nName: ${name}\nEmail: ${senderEmail}\nCompany: ${company}\nPhone: ${senderPhone}\n\n${message}`,
                              "draft"
                            )
                          }
                          className="cursor-pointer font-semibold text-[#17132e] hover:text-[#c93a18]"
                        >
                          {copied === "draft" ? "Draft Copied!" : "Copy Draft"}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#58546f]">
                      To: {PROFILE.email}
                    </span>
                    <button
                      type="submit"
                      className="sr-btn-coral inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                    >
                      <Send className="h-4 w-4" />
                      Send via Email App
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SquadRise Warm Sand Footer (#f5eee2) */}
      <footer className="no-print border-t border-[#231c50]/10 bg-[#f5eee2] py-12 text-[#17132e]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <p className="font-head text-xl font-semibold text-[#17132e]">
                {PROFILE.name}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#58546f]">
                MBA &amp; BBA in Marketing. 2+ years across B2B enterprise sales, B2C retail
                conversion, market research, and CRM-driven project coordination.
              </p>
            </div>

            <div>
              <h3 className="text-[11.5px] font-semibold tracking-[0.14em] text-[#58546f] uppercase">
                Portfolio
              </h3>
              <ul className="mt-3 space-y-2 text-sm font-medium text-[#17132e]">
                <li>
                  <a href="#overview" className="hover:text-[#c93a18]">
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#competencies" className="hover:text-[#c93a18]">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-[#c93a18]">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-[#c93a18]">
                    Research &amp; Cases
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11.5px] font-semibold tracking-[0.14em] text-[#58546f] uppercase">
                Resume &amp; Contact
              </h3>
              <ul className="mt-3 space-y-2 text-sm font-medium text-[#17132e]">
                <li>
                  <a href="#education" className="hover:text-[#c93a18]">
                    MBA &amp; BBA Education
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.resumePdfUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-1.5 hover:text-[#c93a18]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#c93a18]" />
                    Download Resume PDF
                  </a>
                </li>
                <li>
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="hover:text-[#c93a18]">
                    {PROFILE.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Centered Direct Email Bar (SquadRise signature footer touch) */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#231c50]/10 pt-8 text-xs text-[#58546f] sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="border-b border-dashed border-[#c93a18] pb-0.5 text-sm font-semibold text-[#17132e] hover:text-[#c93a18]"
            >
              {PROFILE.email}
            </a>
            <p>Surat, Gujarat, India</p>
          </div>
        </div>
      </footer>
    </>
  );
}
