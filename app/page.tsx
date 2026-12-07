import Image from "next/image";
import { work } from "@/data/work";
import { contact } from "@/data/contact";
import { MoeCallCard } from "./components/MoeCallCard";
import { MoeMode } from "./components/MoeMode";
import { VideoButton } from "./components/VideoButton";
import { Pill } from "./components/Pill";
import { PriceGrid } from "./components/PriceGrid";
import { Reveal } from "./components/Reveal";
import { TalkForm } from "./components/TalkForm";
import { WorkTile } from "./components/WorkTile";

const MOE_DOES = [
  "Replies on WhatsApp and email, day or night",
  "Sends quotes and follows them up",
  "Books appointments into your calendar",
  "Sends you a daily summary of everything done",
  "Hands anything tricky to a real person",
  "Answers your phone too, if you add calls",
];

const STEPS = [
  {
    title: "15-minute call",
    line: "Zoom or phone. You tell me what's not working.",
    image: "/assets/steps/call.jpg",
    alt: "A figure on a laptop video call in teal light",
  },
  {
    title: "Free draft or demo",
    line: "A draft of your site, or Moe set up on your process with dummy data.",
    image: "/assets/steps/draft.jpg",
    alt: "A napkin sketch turning into floating app screens",
  },
  {
    title: "Build and launch",
    line: "Fixed quote, 50% deposit. Live in days for websites, weeks for apps and Moe.",
    image: "/assets/steps/launch.jpg",
    alt: "A phone launching a beam of teal light",
  },
];

export default function Home() {
  return (
    <div className="tiles">
      <section className="tile tile--hero tile--intro">
        <h1 className="tile-title">Websites, apps and AI that growing businesses run on.</h1>
        <p className="tile-sub">
          Websites from R3,500. Moe automates your admin from R3,500/month.
        </p>
        <div className="tile-actions">
          <Pill href="#talk">Book a 15-min call</Pill>
          <Pill href="#moe" variant="secondary">
            See what Moe does
          </Pill>
        </div>
        <p className="tile-fine">South Africa · Zoom or phone · You deal with me directly</p>
        <Image
          src="/assets/hero-moe.jpg"
          alt="A phone showing Moe's glowing orb with completed tasks floating around it"
          width={1800}
          height={1344}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1068px) 900px, 100vw"
          className="hero-img"
        />
      </section>

      <section className="tile tile--moe" id="moe">
        <div className="moe-bridge moe-bridge--in" aria-hidden />
        <p className="tile-kicker tile-kicker--caps">Meet Moe</p>
        <h2 className="tile-title">Moe runs the busywork. You run the business.</h2>
        <p className="tile-body">
          Moe is the AI assistant we built for MOE Media. She replies to your WhatsApp and email,
          sends quotes and follows them up, books appointments into your calendar and tells you
          what got done, day or night. Every Moe is set up around your business, your prices and
          your rules.
        </p>
        <VideoButton
          src="/video/moe.mp4"
          poster="/video/moe-poster.jpg"
          label="Watch Moe in 53 seconds"
          title="Moe, the AI assistant"
        />
        <MoeCallCard />
        <MoeMode />
        <ul className="moe-does">
          {MOE_DOES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="tile-honest">
          Moe handles the routine. She doesn&apos;t replace your team; she stops enquiries from
          slipping through the cracks.
        </p>
        <ul className="chips chips--center">
          <li className="chip chip--static">
            Automation <strong>from R3,500/month</strong>
          </li>
          <li className="chip chip--static">
            + Calls <strong>from R5,500/month</strong>
          </li>
        </ul>
        <div className="moe-bridge moe-bridge--out" aria-hidden />
      </section>

      <PriceGrid />

      <div className="tile-grid" id="work">
        {work.map((item) => (
          <WorkTile key={item.slug} item={item} />
        ))}
      </div>

      <Reveal as="section" className="tile tile--dark" id="proof">
        <p className="tile-kicker tile-kicker--caps">Proof, not promises</p>
        <h2 className="tile-title">Reken runs a real retail business every day.</h2>
        <p className="tile-sub">Stock and sales, built and maintained by me. Internal tool, demo on request.</p>
        <div className="tile-actions">
          <Pill href="#talk">Ask for a demo</Pill>
        </div>
      </Reveal>

      <section className="section" aria-labelledby="how-title">
        <h2 id="how-title" className="section-title">
          How it works.
        </h2>
        <ol className="steps">
          {STEPS.map((step, i) => (
            <li key={step.title} className="step">
              <Image
                src={step.image}
                alt={step.alt}
                width={800}
                height={600}
                sizes="(min-width: 1068px) 31vw, (min-width: 768px) 92vw, 92vw"
                className="step-img"
              />
              <span className="step-num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.line}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section talk" id="talk" aria-labelledby="talk-title">
        <div className="talk-head">
          <h2 id="talk-title" className="section-title">
            Let&apos;s talk.
          </h2>
          <p className="section-sub">
            15 minutes on Zoom or a quick call. No pitch deck, just your problem and whether I can
            fix it.
          </p>
          <div className="talk-alt">
            <a href={contact.whatsapp} target="_blank" rel="noreferrer noopener">
              WhatsApp {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <TalkForm />
      </section>
    </div>
  );
}
