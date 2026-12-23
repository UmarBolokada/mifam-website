"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import CookiePreferencesLink from "./components/cookie-preferences-link";
import aiCropDiseaseImage from "../assets/AI-Powered Crop Disease Detection.jpg";
import aiFarmingAssistantImage from "../assets/AI farming assistents.jpg";
import marketplaceImage from "../assets/MiFam Marketplace.jpg";
import backyardGardenImage from "../assets/backyard.jpg";
import backyardGardenImageTwo from "../assets/Beautiful Backyard Vegetable Garden Layout – Grow Your Own Food.jpg";
import backyardGardenImageThree from "../assets/Gardening Tips and Tricks backyard.jpg";
import backyardGardenImageFour from "../assets/Litues Backyard farming 1.jpg";
import backyardGardenImageFive from "../assets/Litues Backyard farming 2.jpg";
import backyardGardenImageSix from "../assets/Litues Backyard farming 3.jpg";
import cassavaFamilyImage from "../assets/cassava fam2.jpg";
import cassavaFamilyImageTwo from "../assets/cassava fam.jpg";
import cassavaFamilyImageThree from "../assets/cassava fam3.jpg";
import cornImage from "../assets/corn.jpg";
import cornImageThree from "../assets/corn3.jpg";
import mifamLogoMark from "../assets/MiFam_LOGO1-removebg.png";
import okraFamilyImage from "../assets/Okra fam.jpg";
import okraFamilyImageTwo from "../assets/Okra fam 2.jpg";
import pepperFamilyImage from "../assets/pepper fam.jpg";
import pepperFamilyImageTwo from "../assets/pepper fam 2.jpg";
import pepperFamilyImageThree from "../assets/pepper fam 3.jpg";
import riceFamilyImageTwo from "../assets/rice fam 2.jpg";
import riceFamilyImageThree from "../assets/rice fam 3.jpg";
import swampRiceImage from "../assets/swamp rice.jpg";

const crops = [
  {
    name: "Rice",
    local: "The staple",
    icon: "🌾",
    group: "Staples",
    images: [swampRiceImage, riceFamilyImageTwo, riceFamilyImageThree],
  },
  {
    name: "Cassava",
    local: "Root crop",
    icon: "🍠",
    group: "Staples",
    images: [
      cassavaFamilyImage,
      cassavaFamilyImageTwo,
      cassavaFamilyImageThree,
    ],
  },
  {
    name: "Backyard Garden",
    local: "Backyard growing",
    icon: "🌱",
    group: "Other crops",
    images: [
      backyardGardenImage,
      backyardGardenImageTwo,
      backyardGardenImageThree,
      backyardGardenImageFour,
      backyardGardenImageFive,
      backyardGardenImageSix,
    ],
  },
  {
    name: "Okra",
    local: "Vegetable",
    icon: "🌿",
    group: "Vegetables",
    images: [okraFamilyImage, okraFamilyImageTwo],
  },
  {
    name: "Hot pepper",
    local: "Vegetable",
    icon: "🌶️",
    group: "Vegetables",
    images: [pepperFamilyImage, pepperFamilyImageTwo, pepperFamilyImageThree],
  },
  {
    name: "Corn",
    local: "Field crop",
    icon: "🌽",
    group: "Other crops",
    images: [cornImage, cornImageThree],
  },
];

const featureContent = {
  crops: {
    label: "CROP NOTES",
    title: "A little more confidence in the field.",
    detail:
      "Keep practical notes on rice, cassava and vegetable plots, and learn what to look for as your crops grow.",
    icon: "✳",
    cards: [
      ["🌾", "Rice", "Field notes · Growing"],
      ["🍠", "Cassava", "Crop guide · Ready to explore"],
      ["🌶️", "Pepper", "Garden notes · Growing"],
    ],
  },
  weather: {
    label: "SEASONAL PLANNING",
    title: "Plan around local growing conditions.",
    detail:
      "Make space for rainfall, planting windows and local observations without pretending one forecast fits every farm.",
    icon: "☀",
    cards: [
      ["☁️", "Rainfall", "Check local forecasts"],
      ["🌱", "Planting", "Plan with local guidance"],
      ["📝", "Field notes", "Track what you observe"],
    ],
  },
  assistant: {
    label: "ASK MIFAM",
    title: "Get a useful next step, in plain language.",
    detail:
      "Explore our tailored AI farming companion shaped around Sierra Leonean crops, small plots and questions from everyday growers.",
    icon: "✦",
    cards: [
      ["🌾", "Rice", "Growing guide"],
      ["🌿", "Backyard plot", "Start small"],
      ["🪲", "Crop health", "Observe and learn"],
    ],
  },
} as const;

type FeatureKey = keyof typeof featureContent;
type Category = "All crops" | "Staples" | "Vegetables" | "Other crops";

const guidance: Record<string, string> = {
  rice: "For rice, start by noting your variety, planting date, water conditions and what you see in the field. Local planting advice can vary by area and season, so check with a nearby agriculture extension officer before making big changes.",
  cassava:
    "For cassava, keep notes on planting material, soil moisture and how the leaves and stems look over time. If you notice a problem, take a clear photo and ask a local agriculture officer to help identify it before treating the crop.",
  pepper:
    "For hot pepper, note how much sun and water the plants get and check both sides of the leaves regularly. Remove badly affected plant material carefully, and ask a local agriculture officer to confirm any suspected pest or disease.",
  okra: "For okra, record when you planted and how the plants respond to sun, water and rainfall. Check for changes in the leaves and pods as you harvest, and get local advice if a problem spreads.",
  default:
    "A good first step is to note your crop, location, planting date and what has changed. A clear photo can help a local agriculture extension officer offer more relevant advice. MiFam's demo assistant is not a substitute for local, expert guidance.",
};

function MiFamMark({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`mifam-mark${small ? " mifam-mark-small" : ""}`}
      aria-hidden="true"
    >
      <Image src={mifamLogoMark} alt="" />
    </span>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <span aria-hidden="true">{diagonal ? <SendIcon size="1em" /> : "→"}</span>
  );
}

function SendIcon({
  size = 16,
  downward = false,
  inheritColor = false,
}: {
  size?: number | "1em";
  downward?: boolean;
  inheritColor?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={inheritColor ? "currentColor" : "#0084ff"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform={downward ? "rotate(90 12 12)" : undefined}>
        <path d="M22 2 11 13" />
        <path d="m22 2-7 20-4-9-9-4Z" />
      </g>
    </svg>
  );
}

function CropCardImageSlider({
  images,
  transitionDelay = 0,
}: {
  images: StaticImageData[];
  transitionDelay?: number;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [hasAdvanced, setHasAdvanced] = useState(false);
  const imageCount = images.length;

  useEffect(() => {
    if (imageCount < 2) return;

    const advanceImage = () => {
      setActiveImage((current) => (current + 1) % imageCount);
      setHasAdvanced(true);
    };
    let interval: number | undefined;
    const initialTimer = window.setTimeout(() => {
      advanceImage();
      interval = window.setInterval(advanceImage, 10_000);
    }, transitionDelay);

    return () => {
      window.clearTimeout(initialTimer);
      if (interval !== undefined) window.clearInterval(interval);
    };
  }, [imageCount, transitionDelay]);

  const visibleImages = hasAdvanced
    ? [(activeImage - 1 + images.length) % images.length, activeImage]
    : [activeImage];

  return (
    <div className="crop-card-slides">
      {visibleImages.map((index) => (
        <Image
          key={images[index].src}
          className={`crop-card-slide${index === activeImage ? " crop-card-slide-active" : ""}`}
          src={images[index]}
          alt=""
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 360px"
        />
      ))}
    </div>
  );
}

export default function Home() {
  const pageContentRef = useRef<HTMLElement>(null);
  const [activeFeature, setActiveFeature] = useState<FeatureKey>("crops");
  const [activeCategory, setActiveCategory] = useState<Category>("All crops");
  const [search, setSearch] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [email, setEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState("");
  const [isSendingContact, setIsSendingContact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedCropName, setExpandedCropName] = useState<string | null>(null);
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    if (!expandedCropName) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpandedCropName(null);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [expandedCropName]);

  useEffect(() => {
    const pageContent = pageContentRef.current;
    if (!pageContent) return;

    let cancelled = false;
    let revertAnimations = () => {};

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([gsapModule, scrollTriggerModule]) => {
        if (cancelled) return;

        const gsap = gsapModule.gsap;
        gsap.registerPlugin(scrollTriggerModule.ScrollTrigger);
        const context = gsap.context(() => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
          }

          gsap.from(".float-note", {
            y: 14,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.15,
          });

          gsap.utils
            .toArray<HTMLElement>("[data-reveal]")
            .forEach((element) => {
              gsap.from(element, {
                y: 28,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  once: true,
                },
              });
            });

          gsap.utils
            .toArray<HTMLElement>("[data-reveal-group]")
            .forEach((group) => {
              gsap.from(group.children, {
                y: 24,
                duration: 0.6,
                stagger: 0.09,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: group,
                  start: "top 88%",
                  once: true,
                },
              });
            });
        }, pageContent);

        revertAnimations = () => context.revert();
      })
      .catch((error: unknown) => {
        console.error("Unable to initialize page motion.", error);
      });

    return () => {
      cancelled = true;
      revertAnimations();
    };
  }, []);

  const filteredCrops = useMemo(() => {
    const query = search.trim().toLowerCase();
    return crops.filter((crop) => {
      const matchesCategory =
        activeCategory === "All crops" || crop.group === activeCategory;
      const matchesSearch =
        !query ||
        crop.name.toLowerCase().includes(query) ||
        crop.local.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = question.trim().toLowerCase();
    if (!query) return;
    const matchedCrop = Object.keys(guidance).find(
      (crop) => crop !== "default" && query.includes(crop),
    );
    setAnswer(guidance[matchedCrop ?? "default"]);
    setQuestion("");
  }

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSendingContact) return;

    setIsSendingContact(true);
    setContactStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          message: contactMessage.trim(),
        }),
      });
      const result: unknown = await response.json();
      const error =
        typeof result === "object" &&
        result !== null &&
        "error" in result &&
        typeof result.error === "string"
          ? result.error
          : "Unable to send your message. Please try again.";

      if (!response.ok) {
        setContactStatus(error);
        return;
      }

      setContactStatus("Thank you for reaching out! We have received your message and will get back to you shortly.");
      setEmail("");
      setContactMessage("");
    } catch {
      setContactStatus("Unable to send your message. Please try again.");
    } finally {
      setIsSendingContact(false);
    }
  }

  return (
    <main ref={pageContentRef}>
      <header className="site-header">
        <div className="utility-bar">
          <div className="utility-inner">
            <span>
              ROOTED IN SIERRA LEONE <i /> Freetown &amp; beyond
            </span>
            <a href="#marketplace">
              <span aria-hidden="true">⌕</span> Find local crops{" "}
              <Arrow diagonal />
            </a>
          </div>
        </div>
        <div className="masthead">
          <a className="brand" href="#home" aria-label="MiFam home">
            <Image
              className="brand-logo"
              src="/mifam-logo.png"
              alt="Mi-Fam — Smart Farming. Connected Communities."
              width={420}
              height={330}
              priority
            />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
        </div>
        <nav
          className={`nav-shell${menuOpen ? " nav-shell-open" : ""}`}
          aria-label="Main navigation"
        >
          <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
            <a href="#platform" onClick={() => setMenuOpen(false)}>
              MiFam AI
            </a>
            <a href="#marketplace" onClick={() => setMenuOpen(false)}>
              Marketplace
            </a>
            <a href="#assistant" onClick={() => setMenuOpen(false)}>
              Chat MiFam
            </a>
            <a href="#how" onClick={() => setMenuOpen(false)}>
              How it works
            </a>
            <a
              className="nav-cta"
              href="#join"
              onClick={() => setMenuOpen(false)}
            >
              Grow with us <Arrow diagonal />
            </a>
          </div>
          <button
            className="nav-search"
            type="button"
            aria-label="Browse the marketplace"
            onClick={() =>
              document.getElementById("marketplace")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            <span aria-hidden="true">⌕</span>
          </button>
        </nav>
      </header>

      {/* hero and home landing page section  */}
      <section className="hero" id="home">
        <div className="hero-land" aria-hidden="true">
          <div className="land-sun" />
          <div className="land-hill land-hill-back" />
          <div className="land-hill land-hill-front" />
          <div className="field-lines" />
        </div>
        <div className="hero-shell">
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light">
              <span className="pulse-dot" /> ROOTED IN SIERRA LEONE
            </div>
            <h1>
              Grow smarter.
              <br />
              <em>Grow together.</em>
            </h1>
            <p>
              Practical farming guidance, crop insights and local connections
              for the people growing Sierra Leone&apos;s future.
            </p>
            <div className="hero-actions">
              <a className="button button-lime" href="#platform">
                Explore MiFam <Arrow diagonal />
              </a>
              <a className="quiet-link" href="#marketplace">
                Explore local crops <Arrow />
              </a>
            </div>
            <div className="hero-location">
              <span aria-hidden="true">⌖</span> Starting with growers in
              Freetown
            </div>
          </div>

          <div
            className="hero-art"
            aria-label="MiFam mobile app concept for Sierra Leonean growers"
          >
            {/* orbit animation for Rice, cassave and groundnute. walking animation under mobile app */}
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two">
              <span>RICE · CASSAVA · GROUNDNUTS</span>
            </div>
            <div className="arm arm-base" />
            <div className="arm arm-palm" />
            <div className="arm arm-finger arm-finger-one" />
            <div className="arm arm-finger arm-finger-two" />

            {/* phone screen animated for hero section */}
            <div className="phone">
              <div className="phone-island" />
              <div className="phone-screen">
                <div className="phone-status">
                  <span>9:41</span>
                  <span>● ▰</span>
                </div>
                <div className="phone-greeting">
                  <MiFamMark small />
                  <span>
                    Good morning<small>Freetown, Sierra Leone</small>
                  </span>
                  <b>•••</b>
                </div>
                <div className="phone-title">
                  Your growing
                  <br />
                  space<span>.</span>
                </div>
                <div className="phone-weather">
                  <span>☀</span>
                  <b>Warm &amp; bright</b>
                  <small>Plan with your local forecast</small>
                </div>
                <div className="phone-section-label">
                  YOUR CROPS{" "}
                  <span>
                    See all <SendIcon size="1em" />
                  </span>
                </div>
                <div className="phone-crop phone-rice">
                  <i>🌾</i>
                  <span>
                    <b>Rice</b>
                    <small>Field notes · Growing</small>
                  </span>
                  <strong>
                    <SendIcon size="1em" />
                  </strong>
                </div>
                <div className="phone-crop phone-cassava">
                  <i>🍠</i>
                  <span>
                    <b>Cassava</b>
                    <small>Crop guide · Explore</small>
                  </span>
                  <strong>
                    <SendIcon size="1em" />
                  </strong>
                </div>
                <div className="phone-nav">
                  <span className="phone-nav-active">⌂</span>
                  <span>▦</span>
                  <span>✦</span>
                  <span>◎</span>
                </div>
              </div>
            </div>
            <div className="float-note float-note-top">
              <span>✳</span>
              <div>
                <b>Made for here</b>
                <small>Local crops. Local context.</small>
              </div>
            </div>
            <div className="float-note float-note-bottom">
              <span suppressHydrationWarning> . </span>
              <div>
                <b>Start where you are</b>
                <small>Field, garden or backyard</small>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-footer">
          <span>FARMING KNOWLEDGE, GROWN LOCALLY</span>
          <i />
          <span>FREETOWN · SIERRA LEONE</span>
        </div>
      </section>

      {/* small steeps, smarter growing or one connected experience*/}
      <section className="intro section-shell" id="platform">
        <div data-reveal>
          <div className="eyebrow eyebrow-dark">A GROWING TOOLKIT</div>
          <h2>
            Good ideas grow
            <br />
            from <em>the ground up.</em>
          </h2>
        </div>
        <div className="intro-copy" data-reveal>
          <p>
            MiFam is an AI-powered agriculture assistant platforms tailored for
            Sierra Leone, that brings useful farming tools into one welcoming
            space, from learning about crops to sharing what local growers have
            to offer. Designed with Sierra Leone&apos;s people, places and
            growing seasons in mind.
          </p>
          <a className="under-link" href="#how">
            Get to know MiFam <Arrow diagonal />
          </a>
        </div>
      </section>

      {/* one connected experince or Good ideas grow from the ground  */}
      <section className="experience-section">
        <div className="section-shell">
          <div className="section-heading" data-reveal>
            <div>
              <div className="eyebrow eyebrow-dark">
                ONE CONNECTED EXPERIENCE
              </div>
              <h2>
                Small steps.
                <br />
                <em>Smarter growing.</em>
              </h2>
            </div>
            <p>
              Explore tools designed for real growing questions. Whether
              you&apos;re tending a rice field, a cassava plot or a backyard
              garden.
            </p>
          </div>
          <div
            className="feature-tabs"
            role="tablist"
            aria-label="MiFam features"
          >
            {(
              [
                ["crops", "Crop notes"],
                ["weather", "Seasonal planning"],
                ["assistant", "Chat MiFam"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeFeature === key}
                className={`feature-tab${activeFeature === key ? " feature-tab-active" : ""}`}
                onClick={() => setActiveFeature(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="dashboard" role="tabpanel" data-reveal>
            <aside className="dashboard-sidebar">
              <div className="mini-brand">
                <MiFamMark small /> MiFam
              </div>
              <span className="sidebar-label">YOUR GROWING SPACE</span>
              <span
                className={`sidebar-item${activeFeature === "crops" ? " sidebar-active" : ""}`}
              >
                ◉ &nbsp; Crop notes
              </span>
              <span
                className={`sidebar-item${activeFeature === "weather" ? " sidebar-active" : ""}`}
              >
                ☼ &nbsp; Seasonal planning
              </span>
              <span className="sidebar-item">▤ &nbsp; Local market</span>
              <span
                className={`sidebar-item${activeFeature === "assistant" ? " sidebar-active" : ""}`}
              >
                ✦ &nbsp; Chat MiFam
              </span>
              <div className="sidebar-bottom">
                Growing smarter,
                <br />
                one day at a time.
              </div>
            </aside>
            <div className="dashboard-main">
              <div className="dashboard-topline">
                <span>MY FARM OVERVIEW</span>
                <span className="preview-badge">WEBSITE PREVIEW</span>
              </div>
              <div className="dashboard-title">
                <div>
                  <span className="dashboard-kicker">
                    {featureContent[activeFeature].label}
                  </span>
                  <h3>{featureContent[activeFeature].title}</h3>
                  <p>{featureContent[activeFeature].detail}</p>
                </div>
                <div className="dashboard-spark">
                  {featureContent[activeFeature].icon}
                </div>
              </div>
              <div className="dashboard-cards">
                {featureContent[activeFeature].cards.map(
                  ([icon, name, detail]) => (
                    <article className="dashboard-card" key={name}>
                      <span className="dashboard-card-label">
                        &nbsp; MIFAM FIELD NOTES
                      </span>
                      <div className="crop-illustration">
                        <span>{icon}</span>
                        <div>
                          <b>{name}</b>
                          <small>{detail}</small>
                        </div>
                      </div>
                      <span className="card-foot">
                        Explore helpful guidance <Arrow diagonal />
                      </span>
                    </article>
                  ),
                )}
              </div>
              <div className="dashboard-bottom">
                <span>✓ &nbsp; Built around accessible, local knowledge</span>
                <span>MI FAM / FIELD NOTES</span>
              </div>
            </div>
          </div>
          <p className="caption">
            Illustrative preview. Weather, AI and market services are not
            connected in this prototype.
          </p>
        </div>
      </section>

      <section className="crop-section section-shell" id="marketplace">
        <div className="section-heading crop-heading" data-reveal>
          <div>
            <div className="eyebrow eyebrow-dark">THE MIFAM MARKETPLACE</div>
            <h2>
              Local harvest.
              <br />
              <em>Local opportunity.</em>
            </h2>
          </div>
          <p>
            Explore produce grown across Sierra Leone. These displayed crops
            show how MiFam helps local growers put their harvest in front of new
            buyers.
          </p>
        </div>
        <div className="crop-controls">
          <div className="category-list" aria-label="Filter marketplace crops">
            {(
              ["All crops", "Staples", "Vegetables", "Other crops"] as const
            ).map((category) => (
              <button
                key={category}
                type="button"
                className={`category-chip${activeCategory === category ? " category-chip-active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <label className="crop-search">
            <span aria-hidden="true">⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Find a crop"
              aria-label="Search crops"
            />
          </label>
        </div>
        <div className="crop-grid" aria-live="polite" data-reveal-group>
          {filteredCrops.map((crop, index) => (
            <article
              className={`crop-card crop-card-${index % 3}`}
              key={crop.name}
              role="button"
              tabIndex={0}
              aria-label={`Expand ${crop.name} card`}
              aria-haspopup="dialog"
              aria-expanded={expandedCropName === crop.name}
              onClick={() => setExpandedCropName(crop.name)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setExpandedCropName(crop.name);
                }
              }}
            >
              <div className="crop-card-top">
                <span>{crop.group.toUpperCase()}</span>
              </div>
              <div className="crop-card-art" aria-hidden="true">
                {crop.images.length > 0 && (
                  <CropCardImageSlider
                    images={crop.images}
                    transitionDelay={index * 1_500}
                  />
                )}
              </div>
              <div className="crop-card-bottom">
                <div>
                  <h3>{crop.name}</h3>
                  <p>{crop.local} · Sierra Leone</p>
                </div>
                <span className="crop-arrow">
                  <SendIcon size="1em" downward inheritColor />
                </span>
              </div>
            </article>
          ))}
          {filteredCrops.length === 0 && (
            <p className="empty-state">
              No crops match that search. Try rice, cassava or pepper.
            </p>
          )}
        </div>
        {portalReady &&
          expandedCropName &&
          (() => {
            const crop = crops.find(({ name }) => name === expandedCropName);
            if (!crop) return null;

            return createPortal(
              <div
                className="crop-card-overlay"
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) {
                    setExpandedCropName(null);
                  }
                }}
              >
                <article
                  className="crop-card crop-card-expanded"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="expanded-crop-title"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="crop-card-top">
                    <span>{crop.group.toUpperCase()}</span>
                    <button
                      className="crop-card-close"
                      type="button"
                      aria-label="Close expanded crop card"
                      onClick={() => setExpandedCropName(null)}
                    >
                      ×
                    </button>
                  </div>
                  <div className="crop-card-art" aria-hidden="true">
                    <CropCardImageSlider
                      images={crop.images}
                      transitionDelay={crops.indexOf(crop) * 1_500}
                    />
                  </div>
                  <div className="crop-card-bottom">
                    <div>
                      <h3 id="expanded-crop-title">{crop.name}</h3>
                      <p>{crop.local} · Sierra Leone</p>
                    </div>
                    <span className="crop-arrow">
                      <SendIcon size="1em" downward inheritColor />
                    </span>
                  </div>
                </article>
              </div>,
              document.body,
            );
          })()}
        <p className="caption">
          Crop examples are for exploration and are not live listings or
          agronomic recommendations.
        </p>
      </section>

      <section className="assistant-section" id="assistant">
        <div className="assistant-shell section-shell">
          <div className="assistant-copy" data-reveal>
            <div className="eyebrow eyebrow-dark">CHAT MiFam</div>
            <h2>
              Ask a question.
              <br />
              Find your <em>next step.</em>
            </h2>
            <p>
              Chat MiFam offers practical starting points around crops grown in
              Sierra Leone. It&apos;s a small demo—not a live AI service.
            </p>
            <div className="assistant-tags">
              <span>Rice &amp; cassava</span>
              <span>Garden crops</span>
              <span>Growing locally</span>
            </div>
          </div>
          <div className="chat-card" data-reveal>
            <div className="chat-header">
              <div className="chat-avatar">
                <MiFamMark small />
              </div>
              <div>
                <b>Chat MiFam</b>
                <small>Farming guidance for Sierra Leone</small>
              </div>
              <span className="demo-label">AVAILABLE IN APP ONLY</span>
            </div>
            <div className="chat-messages" aria-live="polite">
              <div className="chat-bubble">
                Hello! Ask about rice, cassava, pepper, or share what
                you&apos;re growing.
              </div>
              {answer && (
                <div className="chat-bubble chat-answer">{answer}</div>
              )}
            </div>
            <form className="chat-form" onSubmit={submitQuestion}>
              <input
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Try “How do I care for rice?”"
                aria-label="Ask a farming question"
                maxLength={300}
                required
              />
              <button type="submit" aria-label="Send question">
                <SendIcon />
              </button>
            </form>
            <p className="chat-disclaimer">
              Available in our apps only. Confirm crop treatment with a
              qualified local agriculture officer.
            </p>
          </div>
        </div>
      </section>

      <section className="how-section section-shell" id="how">
        <div className="how-heading" data-reveal>
          <div className="eyebrow eyebrow-dark">HOW MIFAM CAN HELP</div>
          <h2>
            From questions
            <br />
            to <em>next steps.</em>
          </h2>
          <p>Useful tools, brought together in one growing experience.</p>
        </div>
        <div className="steps-grid" data-reveal-group>
          <article className="step-card">
            <span className="step-label">01 / NOTICE</span>
            <div className="step-art step-art-crop">
              <Image
                className="step-art-image"
                src={aiCropDiseaseImage}
                alt="Using a mobile device to inspect crops in a garden"
                sizes="(max-width: 760px) 95px, 33vw"
              />
            </div>
            {/* Learn about your crops */}
            <h3>AI-Powered Crop Disease Detection</h3>
            <p>
              Farmers upload a photo of their crops to identify potential
              diseases detected by our AI system and receive guidance on
              possible treatments and next steps.
            </p>
          </article>
          <article className="step-card">
            <span className="step-label">02 / PLAN</span>
            <div className="step-art step-art-weather">
              <Image
                className="step-art-image"
                src={aiFarmingAssistantImage}
                alt="A mobile farming assistant chat"
                sizes="(max-width: 760px) 95px, 33vw"
              />
            </div>
            {/* Grow with the seasons */}
            <h3>MiFam AI Farming Assistant</h3>
            <p>
              Our tailored AI Chat assistant provides farming advice, weather
              insights, and practical guidance to help farmers make better
              decisions throughout the growing process in their farms and/or
              backyard.
            </p>
          </article>
          <article className="step-card">
            <span className="step-label">03 / CONNECT</span>
            <div className="step-art step-art-market">
              <Image
                className="step-art-image"
                src={marketplaceImage}
                alt="Fresh produce displayed at a local market"
                sizes="(max-width: 760px) 95px, 33vw"
              />
            </div>
            {/* Find new connections */}
            <h3>MiFam Marketplace</h3>
            <p>
              A platform where farmers can showcase their produce, share harvest
              availability, and connect with potential buyers to create more
              opportunities to sell their crops.
            </p>
          </article>
        </div>
      </section>

      <section className="local-section" id="focus">
        <div className="local-photo" data-reveal>
          <div className="local-photo-label">
            ⌖ &nbsp; FREETOWN, SIERRA LEONE
          </div>
          <div className="local-photo-caption">
            Big change can
            <br />
            <em>start small.</em>
          </div>
        </div>
        <div className="local-copy" data-reveal>
          <div className="eyebrow eyebrow-dark">ROOTED IN OUR REALITY</div>
          <h2>
            Make room for
            <br />
            <em>new growers.</em>
          </h2>
          <p>
            You don&apos;t need a huge farm to begin exploring agriculture.
            MiFam is starting with young people, backyard growers and urban
            farming in Freetown—learning from people who grow here.
          </p>
          <div className="local-points">
            <div>
              <span>01</span>
              <p>
                <b>Start where you are</b>
                <small>Field, garden, balcony or backyard.</small>
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <b>Built with local context</b>
                <small>Begin in Freetown, grow across Sierra Leone.</small>
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <b>Improve through listening</b>
                <small>Learn from growers and make what matters.</small>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="join-section" id="join">
        <div className="join-orbit join-orbit-one" />
        <div className="join-orbit join-orbit-two" />
        <div className="join-content">
          <div className="eyebrow eyebrow-light">
            <span className="pulse-dot" /> GROW WITH US
          </div>
          <h2>
            The future of farming
            <br />
            is something <em>we grow.</em>
          </h2>
          <p>
            We&apos;re shaping MiFam with local growers, curious young people
            and anyone who believes in smarter agriculture.
          </p>

          <div className="join-contact-options">
            <form
              className="join-form join-contact-form"
              onSubmit={submitContact}
            >
              <label className="sr-only" htmlFor="contact-email">
                Your email address
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="Your email address"
                autoComplete="email"
                maxLength={254}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setContactStatus("");
                }}
                required
              />
              <label className="sr-only" htmlFor="contact-message">
                Your message
              </label>
              <textarea
                id="contact-message"
                placeholder="Write your message"
                maxLength={5000}
                rows={3}
                value={contactMessage}
                onChange={(event) => {
                  setContactMessage(event.target.value);
                  setContactStatus("");
                }}
                required
              />
              <button
                className="button button-lime"
                type="submit"
                disabled={isSendingContact}
              >
                {isSendingContact ? "Sending..." : "Send"}
                <span aria-hidden="true">
                  <SendIcon />
                </span>
              </button>
              <p className="contact-privacy-note">
                We use your email and message to respond to your enquiry. See
                our <a href="/privacy">Privacy Policy</a>.
              </p>
            </form>
            <a
              className="join-form join-whatsapp"
              href="https://wa.me/23277976166"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact MiFam on WhatsApp"
            >
              <span>Contact Us</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.1 11.7a8.1 8.1 0 0 1-11.9 7.1L4 20l1.2-4A8.1 8.1 0 1 1 20.1 11.7Z" />
                <path d="M8.3 8.2c.3-.6.5-.6.8-.6h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.3-.1.5.5.9 1.2 1.6 2.1 2.1.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .3-.1 1.1-.7 1.5-.5.5-1.2.7-2 .5-1-.2-2.3-.8-3.5-2-1.2-1.2-1.8-2.5-2-3.5-.2-.8 0-1.5.6-1.8Z" />
              </svg>
            </a>
          </div>
          <div className="form-note" aria-live="polite" role="status">
            {contactStatus}
          </div>
        </div>
      </section>

      {/* footer section starts */}
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-panel">
            <a
              className="brand footer-brand"
              href="#home"
              aria-label="MiFam home"
            >
              <Image
                className="brand-logo"
                src="/mifam-logo.png"
                alt="Mi-Fam: Smart Farming. Connected Communities."
                width={420}
                height={330}
              />
            </a>
            <p>Growing smarter, rooted in Sierra Leone.</p>
            <span>Built for growers, wherever they grow.</span>
          </div>
          <div className="footer-link-group">
            <h2>Explore MiFam</h2>
            <a href="#platform">MiFam AI</a>
            <a href="#marketplace">Marketplace</a>
            <a href="#assistant">Chat MiFam</a>
            <a href="#how">How it works</a>
          </div>
          <div className="footer-link-group">
            <h2>Grow with us</h2>
            <a href="#join">Join the pilot</a>
            <a href="#marketplace">Discover local crops</a>
            <a href="#focus">Our local focus</a>
            <a href="#home">Back to top ↑</a>
          </div>
          <div className="footer-link-group footer-legal-links">
            <h2>Legal &amp; Privacy</h2>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/refunds">Refund Policy</a>
            <a href="/cookies">Cookie Policy</a>
            <CookiePreferencesLink />
          </div>
          <div className="footer-location">
            <span className="footer-location-mark" aria-hidden="true">
              ⌖
            </span>
            <h2>Rooted here.</h2>
            <p>
              Starting with growers in Freetown and growing across Sierra Leone.
            </p>
            <p className="footer-address">
              Address: 33 Sanders Street. Freetown.
            </p>
            <span className="footer-location-tag">FREETOWN · SIERRA LEONE</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MiFam · All Rights Reserved</span>
          <span>From Local To Smart Farming. Connected Communities.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
