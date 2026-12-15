export const siteConfig = {
  name: "Institute of Translational Health Science",
  shortName: "ITHS",
  descriptor: "Translational Health Sciences",
  tagline: "Learn. Discover. Transform.",
  admissionsCycle: "2027-28",
  admissionsPhone: "+91 76966 14978",
  admissionsEmail: "admissions@ithsedu.in",
} as const;

export const admissionsGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.admissionsEmail)}`;

export function getActiveHelpline(pathname?: string | null) {
  const path = (pathname ?? "").toLowerCase();
  if (path.startsWith("/campuses/hoshiarpur")) {
    return {
      label: "Hoshiarpur Helpline",
      footerLabel: "Hoshiarpur campus helpline",
      phone: "+91 76966 08683",
    };
  }
  if (path.startsWith("/campuses/shimla-hills")) {
    return {
      label: "Shimla Hills Helpline",
      footerLabel: "Shimla Hills campus helpline",
      phone: "+91 84277 76481",
    };
  }
  if (path.startsWith("/campuses/bhopal")) {
    return {
      label: "Bhopal Helpline",
      footerLabel: "Bhopal campus helpline (call & WhatsApp)",
      phone: "+91 98156 92195",
    };
  }
  return {
    label: "Admission Helpline",
    footerLabel: "Admission helpline (call and WhatsApp)",
    phone: siteConfig.admissionsPhone,
  };
}
