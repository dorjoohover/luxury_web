import { CircleAlert, CircleCheckBig, CircleSlash } from "lucide-react";
import { DRIVE_TYPE, OrderStatus, PRODUCT_STATUS, TRANSMISSION } from "./enum";
import z from "zod";

export interface ListType<T> {
  meta: Meta;
  items: T[];
}
export interface SearchType<T> {
  id: string;
  value: string;
  item?: T;
}
export type PPDT = { success: boolean; error?: string; data?: any };

export interface Meta {
  totalCount: number | string;
  pageCount: number;
  currentPage: number;
  perPage: number;
}

export interface OrderDate {
  month: number;
  days: number[];
}

export const transmisstionValues = {
  [TRANSMISSION.AUTOMATIC]: "Automatic",
  [TRANSMISSION.MECHANIC]: "Mechanic",
};
export const driveTypeValues = {
  [DRIVE_TYPE["4WD"]]: "4WD",
  [DRIVE_TYPE.FWD]: "FWD",
  [DRIVE_TYPE.RWD]: "RWD",
};
export const productStatusValues = {
  [PRODUCT_STATUS.Available]: "Available",
  [PRODUCT_STATUS.Unavailable]: "Unavailable",
};

export const orderValues = {
  [OrderStatus.Cancelled]: {
    name: "Declined",
    Icon: CircleSlash,
    color: "red-500",
    classname: "outline-red-500/50 bg-red-500/20 text-red-500",
    description:
      "Unfortunately, this request couldn'y be processed. Please contact us for more information.",
    second_color: "red-500",
  },
  [OrderStatus.Approved]: {
    name: "Approved",
    Icon: CircleCheckBig,
    color: "green-500",
    classname: "outline-green-500/50 bg-green-500/20 text-green-500",
    description:
      "Your booking has been confirmed! Check your email for details.",
    second_color: "green-500",
  },
  [OrderStatus.Pending]: {
    name: "Pending",
    Icon: CircleAlert,
    color: "yellow-500",
    classname: "outline-yellow-500/50 bg-yellow-500/20 text-yellow-500",
    description:
      "Your request is being reviewed. We'll contact you within 24 hours.",
    second_color: "secondary/60",
  },
};

export const ContactMethod = {
  phone: "Phone",
  email: "Email",
  both: "Both",
};

export const zBoolOpt = z.preprocess((val) => {
  if (val === undefined || val === null || val === "") return undefined;
  return typeof val == "boolean" ? val : val === "true";
}, z.boolean().optional().nullable()) as unknown as boolean;

export const zStrOpt = ({
  allowNullable = true,
  label,
}: {
  label?: string;
  allowNullable?: boolean;
} = {}) => {
  if (allowNullable)
    return z.string().nullable().optional() as unknown as string;

  return z
    .string()
    .min(1, {
      error: `${label} required`,
    })
    .nonoptional() as unknown as string;
};
export const zNumOpt = ({
  allowNullable,
  label,
  value,
}: {
  label?: string;
  allowNullable?: boolean;
  value?: number;
} = {}) => {
  return z
    .preprocess(
      (val) => {
        if (val === "" || val === undefined || val === null)
          return allowNullable && value ? value : undefined;
        return typeof val === "string" ? parseFloat(val) : val;
      },
      z
        .number({ error: `${label} оруулна уу` })
        .refine((v) => allowNullable || v != undefined, {
          message: `${label} оруулна уу`,
        })
        .nonoptional()
    )
    .optional() as unknown as number;
};
