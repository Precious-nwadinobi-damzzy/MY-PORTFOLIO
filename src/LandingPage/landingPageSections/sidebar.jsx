import {
  FaLinkedin,
  FaSquareInstagram,
  FaSquareXTwitter,
  FaTiktok,
} from "react-icons/fa6";

const socials = [
  {
    label: "TikTok",
    icon: <FaTiktok aria-hidden="true" />,
    link: "https://www.tiktok.com/@damzzysmith",
  },
  {
    label: "Instagram",
    icon: <FaSquareInstagram aria-hidden="true" />,
    link: "https://www.instagram.com/damzzysmith001",
  },
  {
    label: "X",
    icon: <FaSquareXTwitter aria-hidden="true" />,
    link: "https://x.com/damzzysmith44",
  },
  {
    label: "LinkedIn",
    icon: <FaLinkedin aria-hidden="true" />,
    link: "https://www.linkedin.com/in/precious-nwadinobi-3924a32a6",
  },
];

function Brand() {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <img
        src="/DamzzyLogo.png"
        alt="DAMZZY logo"
        className="size-11 shrink-0 object-contain"
      />
      <p className="font-serif text-lg font-bold tracking-wide text-[var(--primary)]">
        DAMZZY
      </p>
    </div>
  );
}

function SocialLinks() {
  return (
    <nav aria-label="Social media" className="grid grid-cols-4 gap-3">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.link}
          aria-label={social.label}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-11 min-w-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-lg text-[var(--primary)] transition hover:border-[var(--primary)] hover:bg-[var(--subtle-purple)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2"
        >
          {social.icon}
        </a>
      ))}
    </nav>
  );
}

function ProfileDetails() {
  return (
    <div className="min-w-0 space-y-3">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
          Specialty
        </p>
        <p className="mt-0.5 text-base font-semibold leading-5 text-[var(--foreground)]">
          Frontend Developer
        </p>
      </div>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
          Based in
        </p>
        <p className="mt-0.5 text-sm leading-5 text-[var(--body-text)]">
          Umuahia, Abia State, Nigeria
        </p>
      </div>
    </div>
  );
}

function ProfilePhoto({ compact = false, small=false, smallest=false }) {
  return (
    <div
      className={`shrink-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--secondary)] ${compact ? "aspect-[4/5] w-[5.25rem] sm:w-24" : "aspect-[7/7] w-full"} ${small?"hidden sm:flex":""} ${smallest?"flex sm:hidden":""}`}
    >
      <img
        src="/SnapchatMain.jpg"
        alt="Damzzy profile photo"
        className="size-full object-cover object-top"
        loading="lazy"
      />
    </div>
  );
}

function ContactLink({ compact = false }) {
  return (
    <a
      href="#contact"
      className={`brand-button ${compact ? "w-full sm:col-start-2 sm:row-span-2 sm:w-auto sm:self-center" : "w-full"}`}
    >
      Let&apos;s Work Together!
    </a>
  );
}

export default function Sidebar({ variant = "desktop" }) {
  if (variant === "footer") {
    return (
      <section
        aria-label="DAMZZY profile and social links"
        className="mx-auto mb-6 grid sm:w-[calc(100%-2rem)] min-w-0 max-w-[80rem] gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-5 lg:hidden"
      >
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <ProfilePhoto compact small/>
         
          <div className="min-w-0 space-y-2.5">
           
              <div className="flex flex-col-reverse sm:flex-row">
                <ProfilePhoto smallest/>
            <Brand />
              </div>
           
            <ProfileDetails />
          </div>
        </div>
        <div className="sm:col-start-1 sm:row-start-2">
          <SocialLinks />
        </div>
        <ContactLink compact />
      </section>
    );
  }

  return (
    <aside
      aria-label="DAMZZY profile and social links"
      className="desktop-profile-panel sticky top-3 hidden h-fit min-w-0 self-start flex-col justify-between gap-3 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm lg:flex"
    >
      <div className="space-y-2.5">
        <Brand />
        <ProfilePhoto />
      </div>
      <ProfileDetails />
      <SocialLinks />
      <ContactLink />
    </aside>
  );
}
