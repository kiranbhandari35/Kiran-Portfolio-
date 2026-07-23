import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaPaperPlane, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  const form = useRef();
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const dateInput = document.createElement("input");
    dateInput.type = "hidden";
    dateInput.name = "submitted_at";
    dateInput.value = new Date().toLocaleString();
    form.current.appendChild(dateInput);

    emailjs
      .sendForm(
        "service_46r6lll",
        "template_hyglrx5",
        form.current,
        "b7XknN05cL2nlXbNx",
      )
      .then(
        () => {
          setSuccess("Message sent successfully! I'll get back to you soon.");
          e.target.reset();
          form.current.removeChild(dateInput);
          setIsSubmitting(false);
          setTimeout(() => setSuccess(""), 5000);
        },
        () => {
          setSuccess("Failed to send message. Try again later.");
          form.current.removeChild(dateInput);
          setIsSubmitting(false);
          setTimeout(() => setSuccess(""), 5000);
        },
      );
  };

  return (
    <section id="contact" className="py-24 px-6 relative section-alt">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl md:text-5xl mb-4 inline-block relative">
            Get In Touch
            <span className="absolute -bottom-2 left-[10%] w-[80%] h-1 bg-accent/70 rounded-full"></span>
          </h2>
          <p className="text-muted mt-6 max-w-2xl mx-auto text-lg">
            Have a project inquiry, collaboration idea, or just want to
            connect? I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 soft-card rounded-2xl p-7 md:p-8 flex flex-col gap-6">
            <div>
              <p className="text-accent text-xs font-bold uppercase tracking-[0.16em] mb-2">
                Reach me
              </p>
              <h3 className="font-display text-2xl font-semibold text-ink">
                Contact info
              </h3>
            </div>

            <a
              href="mailto:kb2718201@gmail.com"
              className="flex items-start gap-3 group"
            >
              <span className="mt-0.5 w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                <FaEnvelope />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">
                  Email
                </span>
                <span className="text-ink font-semibold group-hover:text-accent transition-colors break-all">
                  kb2718201@gmail.com
                </span>
              </span>
            </a>

            <a href="tel:+9779849473541" className="flex items-start gap-3 group">
              <span className="mt-0.5 w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                <FaPhoneAlt />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wider text-muted mb-1">
                  Phone
                </span>
                <span className="text-ink font-semibold group-hover:text-accent transition-colors">
                  +977-9849473541
                </span>
              </span>
            </a>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                <FaMapMarkerAlt />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted mb-1">
                  Location
                </p>
                <p className="text-ink font-semibold">Bagamati Province, Nepal</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 soft-card p-7 md:p-10 rounded-2xl relative overflow-hidden">
            <form
              ref={form}
              onSubmit={sendEmail}
              className="flex flex-col gap-5 relative z-10"
            >
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-ink font-medium text-sm">Your Name</label>
                  <input
                    type="text"
                    name="from_name"
                    placeholder="Your name"
                    className="p-3.5 rounded-xl bg-mist/70 border border-line text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-muted/60"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-ink font-medium text-sm">Your Email</label>
                  <input
                    type="email"
                    name="reply_to"
                    placeholder="you@example.com"
                    className="p-3.5 rounded-xl bg-mist/70 border border-line text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-muted/60"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-ink font-medium text-sm">Your Message</label>
                <textarea
                  name="message"
                  placeholder="How can I help you?"
                  rows="5"
                  className="p-3.5 rounded-xl bg-mist/70 border border-line text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none placeholder:text-muted/60"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 btn-primary font-bold py-3.5 rounded-xl flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <FaPaperPlane
                  className={`group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform ${isSubmitting ? "hidden" : "block"}`}
                />
              </button>

              {success && (
                <div
                  className={`p-4 rounded-xl text-center font-medium border ${
                    success.includes("successfully")
                      ? "bg-accent-soft border-accent/20 text-accent"
                      : "bg-red-50 border-red-200 text-red-600"
                  }`}
                >
                  {success}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
