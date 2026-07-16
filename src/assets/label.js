import instagram from "./icon/instagram.svg";
import gmail from "./icon/gmail.svg";
import facebook from "./icon/facebook.svg";
import phone from "./icon/phone.svg";
import whatsapp from "./icon/whatsapp.svg";

export const NAV_LINKS = [
  { href: "services", label: "Services" },
  { href: "about", label: "About" },
  { href: "contact", label: "Contact" },
];

export const Steps = [
  {
    step: "01",
    title: "Strategy Call",
    desc: "We learn your goals, audience, geography, and budget. We map your campaign structure before spending a single rupee.",
  },
  {
    step: "02",
    title: "Build & Launch",
    desc: "Creative assets, audience targeting, pixel setup, and campaign architecture — all ready within a week.",
  },
  {
    step: "03",
    title: "Optimise & Scale",
    desc: "Daily monitoring, A/B testing, and budget reallocation toward what works. You get weekly reports, plain and simple.",
  },
];

export const CONTACT_METHODS = [
  {
    icon: gmail,
    label: "G-mail",
    value: "Email us",
    href: "mailto:capolitical5@gmail.com",
    desc: "Reach out for detailed inquiries",
  },
  {
    icon: facebook,
    label: "Facebook",
    value: "Connect socially",
    href: "https://www.facebook.com/profile.php?id=61592010594019",
    desc: "Stay updated with our latest posts",
  },
  {
    icon: instagram,
    label: "Instagram",
    value: "Follow visually",
    href: "https://www.instagram.com/politicalca.in?igsh=bnhpdWFucWRucHI4",
    desc: "Discover our world through photos",
  },
  {
    icon: phone,
    label: "Call Us",
    value: "+91 86798 86554",
    href: "tel:+918679886554",
    desc: "Mon–Sat, 10 AM – 7 PM IST",
  },
  {
    icon: whatsapp,
    label: "WhatsApp",
    value: "Chat directly",
    href: "https://wa.me/918679886554",
    desc: "Quickest way to reach us",
  },
];
