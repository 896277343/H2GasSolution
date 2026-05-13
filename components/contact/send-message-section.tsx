import { Container, Section } from "@/components/craft";
import {
  CircleCheckBig,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

type SendMessageSectionProps = {
  leftTitle: string;
  leftText: string;
  rightTitle?: string;
  reasonsTitle?: string;
  reasons?: string[];
  anchorId?: string;
};

const defaultReasons = [
  "Nearly 30 years of hydrogen equipment manufacturing experience",
  "Support for hydrogen sensing, detection, analysis, and process projects",
  "Product recommendations based on your application needs",
  "Fast response for technical and sales inquiries",
  "Global support for industrial hydrogen applications",
];

export function SendMessageSection({
  leftTitle,
  leftText,
  rightTitle = "Send us a message",
  reasonsTitle = "Why Work With Us",
  reasons = defaultReasons,
  anchorId,
}: SendMessageSectionProps) {
  return (
    <Section className="pb-16 pt-6 md:pb-24" id={anchorId}>
      <Container className="max-w-6xl px-6 py-0 sm:px-8 sm:py-0">
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold text-slate-950">{leftTitle}</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
              {leftText}
            </p>

            <div className="mt-8 space-y-6 text-sm text-slate-700">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-blue-900" />
                <span>No. 101 Yulan Street, High-tech Zone, Zhengzhou, China</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-900" />
                <span>+86 13523030732</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-900" />
                <span>sales@h2gassolution.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-blue-900" />
                <span>WhatsApp: +86 13523030732</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5 text-blue-900" />
                <span>Monday - Saturday: 9:00 AM - 6:00 PM</span>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-semibold text-slate-950">
                {reasonsTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {reasons.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CircleCheckBig className="mt-1 h-5 w-5 shrink-0 text-green-600" />
                    <span className="text-sm leading-7 text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-950">
                {rightTitle}
              </h3>
              <form className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-800">
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-800"
                      placeholder="Your name"
                      name="name"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-800">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-800"
                      placeholder="Your email"
                      name="email"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-800">
                    Message
                  </label>
                  <textarea
                    name="message"
                    className="h-32 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-800"
                    placeholder="Your message"
                  />
                </div>
                <button
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-blue-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                  type="submit"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
