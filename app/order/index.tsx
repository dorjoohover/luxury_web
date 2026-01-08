"use client";
import { Button } from "@/components/button";
import { Input, Radio, Select, TextArea } from "@/components/input";
import { getDaysOfMonth, money } from "@/lib/function";
import { Product } from "@/models/product.model";
import { Calendar as LCalendar, Mail, Phone, User } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { create, findOne } from "../(api)";
import { Api } from "@/utils/api";
import { useRouter } from "next/navigation";
import { ContactMethod, OrderDate, zStrOpt } from "@/lib/const";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { DateRange, Calendar } from "@/components/calendar";
import { toast } from "sonner";
const formSchema = z.object({
  productId: zStrOpt({
    allowNullable: false,
    label: "Vehicle",
  }),
  range: z
    .object({
      startDate: z.string().min(1, "Start date required"),
      endDate: z.string().min(1, "End date required"),
    })
    .refine((data) => new Date(data.startDate) <= new Date(data.endDate), {
      message: "Start date must be before or equal to End date",
      path: ["endDate"],
    }),
  name: zStrOpt({
    allowNullable: false,
    label: "Full Name",
  }),
  phone: zStrOpt({
    allowNullable: false,
    label: "Phone",
  }),
  email: zStrOpt({
    allowNullable: false,
    label: "Email",
  }),
  description: zStrOpt({
    label: "Description",
  }),
  method: zStrOpt({
    allowNullable: false,
    label: "Contact Method",
  }),
});
const defaultValues = {
  productId: undefined,
  range: {
    startDate: undefined,
    endDate: undefined,
  },
  email: undefined,
  name: undefined,
  phone: undefined,
  description: undefined,
  method: "phone",
};
type OrderType = z.infer<typeof formSchema>;
export const OrderPage = ({
  products,
  dates,
  productId,
}: {
  products: Product[];
  dates: OrderDate[];
  productId?: string;
}) => {
  const [orderDates, setOrderDates] = useState(dates);
  const form = useForm<OrderType>({
    resolver: zodResolver(formSchema),
    defaultValues: { ...defaultValues, productId: productId },
  });

  const getOrderDates = async (id?: string) => {
    if (!id) {
      setOrderDates([]);
      return;
    }
    const res = await findOne(Api.product, id, "order-dates");
    if (res.payload) {
      setOrderDates(res.payload);
    }
  };
  const firstRender = useRef<boolean | null>(null);
  const selectedProduct = form.watch("productId") as string;
  useEffect(() => {
    if (firstRender.current) {
      getOrderDates(selectedProduct);
    }
    firstRender.current = true;
  }, [selectedProduct]);
  const onSubmit = async <T,>(e: T) => {
    const body = e as any;

    const payload = {
      productId: body.productId,
      startDate: body.range.startDate,
      endDate: body.range.endDate,
      username: body.name,
      mobile: body.phone,
      email: body.email,
      description: body.description,
      method: body.method,
    };
    const res = await create(Api.order, payload, "add");
    if (res.data?.succeed) {
      toast.success("Successful");
      router.push("/");
    }
  };
  const router = useRouter();
  const onInvalid = async <T,>(e: T) => {
    console.log(e, "invalid");
    toast.warning(e as string);
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit, onInvalid)}
        className="w-full bg-white border border-border px-4 md:px-16 py-16"
      >
        <h1 className="text-7xl text-center mb-4">Request Your Booking</h1>
        <div className="mx-auto bg-primary h-1 w-24 mb mb-6"></div>
        <p className="text-secondary-70 mb-16 text-center">
          Select your preferred vehicle and dates for an unforgettable luxury
          experience
        </p>
        <h2 className="text-2xl text-background pb-4 border-border border-b">
          Personal Information
        </h2>
        <Input
          name="name"
          LabelIcon={User}
          placeholder="Enter your full name"
          label="Full Name"
          ml={"6"}
          variant="booking"
          className=" text-background mt-8"
        />
        <div className="flex flex-col md:flex-row gap-8">
          <Input
            name="phone"
            LabelIcon={Phone}
            placeholder="+976 9999 9999"
            label="Phone Number"
            ml={"6"}
            variant="booking"
            className="flex-1 text-background mt-8"
          />
          <Input
            name="email"
            LabelIcon={Mail}
            placeholder="your@email.com"
            label="Email Address"
            ml={"6"}
            variant="booking"
            className="flex-1 text-background mt-8"
          />
        </div>
        {/* <div className="mb-4 mt-6">
          <p className="font-medium  mb-4">Preferred Contact Method</p>

          <div className="flex gap-2 mb-8">
            {Object.entries(ContactMethod).map(([value, method], i) => {
              return (
                <Radio
                  key={i}
                  dv={form.watch("method") as string}
                  value={value}
                  name="method"
                  label={method}
                />
              );
            })}
          </div>
        </div> */}
        <h2 className="text-2xl text-background pb-4 mt-6 border-border border-b">
          Booking Details
        </h2>
        <label className="block font-medium  mt-8 mb-4">Select Vehicle</label>
        <Select
          name="productId"
          items={products.map((p) => {
            return {
              value: p.id!,
              label: `${p.name} — ${money(p.price ?? 0, "$")}/day`,
            };
          })}
          label="Select vehicle"
        />

        <label className="block font-medium  mt-8 mb-4">Select Dates</label>
        <div className=" border-2 mb-8 border-border-20">
          <Calendar control={form.control} orderDates={orderDates} />
          <div className="grid md:flex gap-4 grid-cols-6 justify-center pb-12 md:gap-8">
            <div className="flex gap-2.5 justify-end items-center col-span-3">
              <div className="border-2  border-border/20 bg-white text-background  h-5 w-5 md:h-7.5 md:w-7.5 " />
              <p className="text-background text-lg"> Available</p>
            </div>
            <div className="flex justify-start items-center gap-2.5 col-span-3">
              <div className="bg-primary  h-5 w-5 md:h-7.5 md:w-7.5 " />
              <p className="text-background text-lg"> Selected</p>
            </div>
            <div className="flex gap-2.5 justify-center items-center col-span-6">
              <div className="bg-background/10  h-5 w-5 md:h-7.5 md:w-7.5 " />
              <p className="text-background text-lg"> Unavailable</p>
            </div>
          </div>
        </div>
        <DateRange control={form.control} orderDates={orderDates} />
        <TextArea
          label="Special Requests (Optional)"
          name="description"
          pl="Any special requirements or preferences for your experience..."
        />

        <Button type="submit" className="w-full text-white mt-6 mb-8">
          Submit Booking Request
        </Button>
        <p className="text-background-50 text-center">
          Our team will review your request and contact you within 24 hours
        </p>
      </form>
    </FormProvider>
  );
};
