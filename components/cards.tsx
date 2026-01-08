import { orderValues } from "@/lib/const";
import { SERVICE_STATUS } from "@/lib/enum";
import { dateDiff, formatDate, money } from "@/lib/function";
import { cn } from "@/lib/utils";
import { Order } from "@/models";
import { Product } from "@/models/product.model";
import { Service } from "@/models/service.model";

import {
  ArrowRight,
  Calendar,
  Calendar1,
  ChevronRight,
  Clock,
  LucideProps,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export interface CardType {
  Icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  title: string;
  description: string;
}
export const ServiceCard = ({ data }: { data: CardType }) => {
  const { Icon, title, description } = data;
  return (
    <div className="group bg-gradient-to-b from-foreground to-second-foreground p-8 border border-border/20 hover:border-border transition-all duration-500 hover:shadow-2xl hover:shadow-border/20 hover:-translate-y-2 h-full flex flex-col">
      <div className="w-16 h-16 bg-border/10 rounded-full duration-500 flex items-center justify-center mb-6 group-hover:bg-border/20 transition-colors">
        <Icon size={32} className="text-primary" />
      </div>
      <h1 className="text-white text-2xl mb-4">{title}</h1>
      <p className="text-secondary-70 flex-grow ">{description}</p>
    </div>
  );
};

export const ValueCard = ({ data }: { data: CardType }) => {
  const { Icon, title, description } = data;
  return (
    <div className="p-8 h-full flex  text-center flex-col items-center group">
      <span className="flex w-20 items-center justify-center p-5 group-hover:bg-border/20 group-hover:scale-110 transition-all duration-500 rounded-full bg-primary-10 mb-4">
        <Icon size={40} className="text-primary" />
      </span>
      <h1 className="text-white mb-2">{title}</h1>
      <p className="text-secondary-70 flex-grow">{description}</p>
    </div>
  );
};

export const WhyCard = ({
  data,
  left = true,
}: {
  data: CardType;
  left: boolean;
}) => {
  const { Icon, title, description } = data;
  return (
    <div
      className={cn(
        "flex gap-4 items-start",
        !left ? "flex-row md:flex-row-reverse" : ""
      )}
    >
      <div className="flex items-center justify-center rounded-full p-3 bg-primary/10">
        <Icon className="text-primary " size={30} />
      </div>
      <div className="w-full">
        <p className="text-white font-semibold text-medium">{title}</p>
        <p className="text-white/75 text-sm mt-1.25">{description}</p>
      </div>
    </div>
  );
};

export const ProductCard = ({ data }: { data: Product }) => {
  const { img, name, price } = data;
  return (
    <div className="h-full flex flex-col items-center border border-border-20 group hover:border-border duration-500 transition-all hover:-translate-y-2">
      <div className="w-full relative min-h-[256px] overflow-hidden">
        <Image
          src={`/api/file/${img}`}
          fill
          objectFit="cover"
          className="group-hover:scale-110 transition-all duration-500"
          alt={name ?? "img"}
        />
      </div>
      <div className="p-6 w-full">
        <h1 className="text-white mb-2 text-2xl text-start">{name}</h1>
        <div className="flex justify-between items-center">
          {/* <p className="text-primary ">${money(price ?? 0)}/day</p> */}
          <span></span>
          <Link
            href={`/product/${data.id}`}
            className="text-secondary-70 font-medium cursor-pointer "
          >
            <div className="flex items-center gap-1 group-hover:translate-x-2 transition-all duration-500">
              <p>View Details </p>
              <ArrowRight size={16} />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
export const ComingCard = ({ data }: { data: Service }) => {
  const { img, name, status, href } = data;
  return (
    <div className="h-full flex flex-col items-center border border-border-20 group hover:border-border duration-500 transition-all hover:-translate-y-2">
      <div className="w-full relative min-h-[256px] overflow-hidden">
        <Image
          src={`${img}`}
          fill
          objectFit="cover"
          className="group-hover:scale-110 transition-all duration-500"
          alt={name ?? "img"}
        />
      </div>
      <div className="p-6 w-full">
        <h1 className="text-white mb-2 text-2xl text-start">{name}</h1>
        <div className="flex justify-between items-center">
          {/* <p className="text-primary ">${money(price ?? 0)}/day</p> */}
          <span></span>
          <div className="text-secondary-70 font-medium ">
            <div className="flex items-center gap-1 group-hover:translate-x-2 transition-all duration-500">
              <p>
                {status == SERVICE_STATUS.ACTIVE ? "Available" : "Coming soon"}{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProductDetailCard = ({
  data,
  col,
}: {
  data: CardType;
  col: number;
}) => {
  const { Icon, title, description } = data;
  return (
    <div className={`col-span-${col}`}>
      <div className="p-8 text-center h-full flex border border-border-20 bg-gradient-to-b from-foreground to-foreground-secondary flex-col items-center">
        <span className="flex w-20 items-center justify-center p-5 rounded-full bg-primary-10 mb-4">
          <Icon size={40} className="text-primary" />
        </span>
        <h1 className="text-secondary-70  mb-2">{title}</h1>
        <p className="flex-grow text-white">{description}</p>
      </div>
    </div>
  );
};

export const MyOrderCard = ({ data }: { data: Order }) => {
  const { color, classname, name, Icon, description, second_color } =
    orderValues[data.status];
  return (
    <div className="border border-border-20 gap-6 rounded-lg bg-white/10 p-6 my-6 grid grid-cols-12">
      <img
        src={`/api/file/${data.productImg}`}
        alt={data.id}
        className="border border-border-20 h-full w-full col-span-3"
      />
      <div className="col-span-9">
        <div className="flex justify-between mb-6">
          <div>
            <h1 className="text-white text-4xl mb-2">{data.productName}</h1>
            <p className="text-secondary-70">
              Requested on {formatDate(data.createdAt)}
            </p>
          </div>
          <div>
            <div
              className={cn(
                classname,
                "rounded-xl px-2 py-1 h-auto outline inline-flex items-center font-medium gap-3"
              )}
            >
              <Icon className={`text-${color}`} size={20} />
              {name}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-6 w-full">
          <MyOrderItem
            Icon={Calendar}
            text={formatDate(data.startDate)}
            title="Start Date"
          />
          <MyOrderItem
            Icon={Calendar1}
            text={formatDate(data.endDate)}
            title="End Date"
          />
          <MyOrderItem
            Icon={Clock}
            text={`${Math.ceil(
              dateDiff(data.endDate, data.startDate) / 1000 / 3600 / 24
            )} days`}
            title="Duration"
          />
          <MyOrderItem
            Icon={Calendar}
            text={`$${money(data.productPrice ?? 0)}`}
            title="Daily Rate"
          />
        </div>
        <div className="p-4 border w-full border-border-20 bg-background-50 mb-6">
          <p className="text-secondary/60">Special Requests</p>
          <p className="text-white">{data.description}</p>
        </div>
        <p className={`text-${second_color} pt-6 border-t  border-border-20`}>
          {description}
        </p>
      </div>
    </div>
  );
};

const MyOrderItem = ({
  Icon,
  title,
  text,
}: {
  Icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  title: string;
  text: string;
}) => {
  return (
    <div className="border w-full border-border-20 bg-background-50 p-4">
      <div className="flex mb-4 gap-2 items-center">
        <Icon size={20} className="text-primary" />
        <p className="text-secondary/60">{title}</p>
      </div>
      <p className="text-white">{text}</p>
    </div>
  );
};
