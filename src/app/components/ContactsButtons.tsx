import Image from "next/image";
import { EMAIL } from "../3d/data";
import { GITHUB_URL, LINKEDIN_URL } from "../site";

const contacts = [
  { label: "Telegram", href: "https://t.me/FIlippodude", icon: "/telegram.svg", rel: "me" },
  { label: "Email", href: `mailto:${EMAIL}`, icon: "/mail.svg" },
  { label: "GitHub", href: GITHUB_URL, icon: "/github.svg", rel: "me" },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: "/linkedin.svg", rel: "me" },
];

const ContactsButtons = () => {
  return (
    <div className=" mt-4 flex flex-row gap-2">
      {contacts.map((contact) => (
        <a
          key={contact.label}
          href={contact.href}
          rel={contact.rel}
          aria-label={contact.label}
          className="relative w-16 h-16"
        >
          <Image fill={true} alt="" src={contact.icon}></Image>
        </a>
      ))}
    </div>
  );
};
export default ContactsButtons;
