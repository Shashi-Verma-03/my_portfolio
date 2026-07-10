import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { contactInfo } from "../data/info";
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from "react-icons/fa";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message should be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

type Status = "idle" | "sending" | "success" | "error";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export const Contact = () => {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormValues) => {
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error(
        "Missing EmailJS environment variables. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY in your .env file."
      );
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: data.name,
          from_email: data.email,
          message: data.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus("success");
      reset();
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="px-6 py-20 border-t border-ink-600">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <span className="eyebrow">Contact</span>
          <h2 className="font-display text-3xl text-mist-100 font-semibold mt-3 mb-4">
            Let's talk about your team
          </h2>
          <p className="text-mist-300 mb-8 max-w-sm">
            Open to Remote, Hybrid, or On-site Senior React / Frontend Developer roles.
            I usually reply within a day.
          </p>

          <ul className="space-y-4">
            <li>
              <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-3 text-mist-300 hover:text-signal-400 transition-colors">
                <FaEnvelope /> {contactInfo.email}
              </a>
            </li>
            <li>
              <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-3 text-mist-300 hover:text-signal-400 transition-colors">
                <FaPhone /> {contactInfo.phone}
              </a>
            </li>
            <li>
              <a href={contactInfo.linkedInUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-mist-300 hover:text-signal-400 transition-colors">
                <FaLinkedin /> LinkedIn
              </a>
            </li>
            <li>
              <a href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-mist-300 hover:text-signal-400 transition-colors">
                <FaGithub /> GitHub
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm text-mist-300 mb-1.5">
              Name
            </label>
            <input
              id="name"
              type="text"
              {...register("name")}
              placeholder="Your name"
              className="w-full bg-ink-800 border border-ink-600 rounded-lg px-4 py-2.5 text-mist-100 placeholder:text-mist-700 focus:border-signal-500 outline-none transition-colors"
            />
            {errors.name && <p className="text-amber-400 text-xs mt-1.5">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-mist-300 mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="your@email.com"
              className="w-full bg-ink-800 border border-ink-600 rounded-lg px-4 py-2.5 text-mist-100 placeholder:text-mist-700 focus:border-signal-500 outline-none transition-colors"
            />
            {errors.email && <p className="text-amber-400 text-xs mt-1.5">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="message" className="block text-sm text-mist-300 mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              {...register("message")}
              placeholder="Tell me about the role..."
              className="w-full bg-ink-800 border border-ink-600 rounded-lg px-4 py-2.5 text-mist-100 placeholder:text-mist-700 focus:border-signal-500 outline-none transition-colors resize-none"
            />
            {errors.message && <p className="text-amber-400 text-xs mt-1.5">{errors.message.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-60">
            {isSubmitting ? "Sending…" : "Send message"}
          </button>

          {status === "success" && (
            <p className="text-mint-500 text-sm text-center">Message sent — I'll get back to you soon.</p>
          )}
          {status === "error" && (
            <p className="text-amber-400 text-sm text-center">
              Something went wrong sending your message. Please email me directly instead.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
