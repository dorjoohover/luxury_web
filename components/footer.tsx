import { mw } from "@/lib/constants";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const links = {
  "Our Fleet": "/",
  Services: "/",
  "About Us": "/",
  Contact: "/",
};

const contacts = [
  {
    Icon: Phone,
    text: "+976 7000 0000",
    href: "",
  },
  {
    Icon: Mail,
    text: "luxury@infinite.mn",
    href: "",
  },
  {
    Icon: MapPin,
    text: "Ulaanbaatar, Mongolia",
    href: "",
  },
];

export const Footer = () => {
  return (
    <div
      className={`border-t border-border-20 py-12 mx-auto max-w-[1280px] px-6`}
    >
      <div className="border-b border-border-20 pb-8">
        <div className="flex md:gap-6 gap-10 md:flex-row flex-col ">
          <div className="flex-1 ">
            <h1 className="text-primary flex items-center col-span-4 relative w-30 h-10 text-start text-lg font-medium mb-4 h-5">
              <Image src={'/logo.png'} alt="logo" fill objectFit="cover"/>
            </h1>
            <p className="text-secondary-60 col-span-4 text-start ">
              Experience the art of driving luxury with our exclusive fleet of
              premium vehicles.
            </p>
          </div>
          <div className="flex-1">
            <h2 className="text-white flex items-center text-base col-span-4 text-start mb-4 h-5">
              Quick Links
            </h2>
            <div className="col-span-4">
              {Object.entries(links).map(([name, value], i) => {
                return (
                  <Link
                    href={value}
                    key={i}
                    className="text-secondary-60 block mb-3 hover:text-primary transition-colors duration-100"
                  >
                    {name}
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-white flex items-center h-5 mb-4 text-base col-span-4 text-start">
              Contact Us
            </h2>
            <div className="col-span-4">
              {contacts.map((contact, i) => {
                const { href, text, Icon } = contact;
                return (
                  <Link
                    href={href}
                    key={i}
                    className="text-secondary-60 mb-3 flex "
                  >
                    <Icon className="text-primary" />
                    <span className="ml-3">{text}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
