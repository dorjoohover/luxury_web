import { CardType } from "@/components/cards";
import { Product } from "@/models";
import { Service } from "@/models/service.model";
import {
  Car,
  Clock,
  Compass,
  Crown,
  Lock,
  Mountain,
  Shield,
  Sparkle,
  Tag,
  Trophy,
  Users,
  Waves,
} from "lucide-react";
import { FaMapPin, FaRoad, FaTag, FaTrophy } from "react-icons/fa";
import { SERVICE_STATUS } from "./enum";

export const DEFAULT_LIMIT = 20;
export const DEFAULT_PAGE = 0;
export const DEFAULT_SORT = true;

export const mw = 1280;
export const DEFAULT_META = {
  currentPage: 0,
  pageCount: 0,
  perPage: 0,
  totalCount: 0,
};
export const homeServices = [
  {
    Icon: Car,
    title: "Luxury Rental",
    description:
      "Choose from our exquisite collection of world-class vehicles. Each car is meticulously maintained to ensure peak performance.",
  },
  {
    Icon: Users,
    title: "Chauffeur Service",
    description:
      "Professional drivers with years of experience ensuring your journey is smooth, safe, and absolutely luxurious.",
  },
  {
    Icon: Sparkle,
    title: "VIP Airport Pickup",
    description:
      "Arrive in style with our exclusive airport transfer service. Your luxury experience begins the moment you land.",
  },
];

export const homeValues: CardType[] = [
  {
    Icon: Crown,
    title: "Luxury",
    description: "Premium quality in every detail",
  },
  {
    Icon: Shield,
    title: "Reliability",
    description: "Trusted service, every time",
  },
  {
    Icon: Lock,
    title: "Privacy",
    description: "Discretion guaranteed",
  },
  {
    Icon: Clock,
    title: "24/7 Support",
    description: "Always here for you",
  },
];

export const productDetailItems = [
  {
    name: "Engine",
    Icon: Crown,
    key: "engine",
  },
  {
    name: "Capacity",
    Icon: Shield,
    key: "luggageCapacity",
  },
  {
    name: "Transmission",
    Icon: Lock,
    key: "transmission",
  },
  {
    name: "Power",
    Icon: Clock,
    key: "driveType",
  },
];

export type Option<T = string | number> = { value: T; label: string };

export const whyChooseUsItems: CardType[] = [
  {
    Icon: FaTrophy,
    title: "First class services",
    description:
      "Where luxury meets exceptional care, creating unforgettable moments and exceeding your every expectation.",
  },
  {
    Icon: FaRoad as any,
    title: "24/7 road assistance",
    description:
      "Reliable support when you need it most, keeping you on the move with confidence and peace of mind.",
  },
  {
    Icon: FaTag,
    title: "Quality at Minimum Expense",
    description:
      "Unlocking affordable brilliance with elevating quality while minimizing costs for maximum value.",
  },
  {
    Icon: FaMapPin,
    title: "Free Pick-Up & Drop-Off",
    description:
      "Enjoy free pickup and drop-off services, adding an extra layer of ease to your car rental experience.",
  },
];

export const featureIcons = [Mountain, Waves, Compass];
export const services: Service[] = [
  {
    status: SERVICE_STATUS.ACTIVE,
    name: "Fleet",
    href: "#available",
    img: "/rent.jpg",
  },
  {
    status: SERVICE_STATUS.ACTIVE,
    name: "Delivery",
    href: "#available",
    img: "/car.png",
  },
  {
    status: SERVICE_STATUS.SOON,
    name: "Helicopter",
    img: "/helicopter.jpg",
  },
  {
    status: SERVICE_STATUS.SOON,
    img: "/fuel.jpg",
    name: "Fuel charge",
  },
  {
    status: SERVICE_STATUS.SOON,
    img: "/insurence.jpg",
    name: "Automative Insurence",
  },
];
export const monthNames = {
  1: "January",
  2: "February",
  3: "March",
  4: "April",
  5: "May",
  6: "June",
  7: "July",
  8: "August",
  9: "September",
  10: "October",
  11: "November",
  12: "December",
};
