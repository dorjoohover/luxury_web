import Link from "next/link";
import { OrderPage } from ".";
import { ArrowLeft } from "lucide-react";
import { find, findOne } from "../(api)";
import { Api } from "@/utils/api";
import { Product } from "@/models/product.model";
import { cookies } from "next/headers";
import { OrderDate } from "@/lib/const";

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) => {
  const params = await searchParams;
  const products = await find<Product>(Api.product, {}, "list");
  const store = await cookies();
  const orderDate: OrderDate[] = params?.id
    ? (await findOne(Api.product, params?.id, "order-dates"))?.payload
    : [];
  return (
    <div className="mx-auto max-w-[1000px] px-4 w-full relative z-30 pt-20">
      <Link
        href={"/"}
        className="text-secondary-60 flex items-center gap-2 font-medium text-lg my-8"
      >
        <ArrowLeft /> Back to Home
      </Link>
      {
        <OrderPage
          products={products.data.items}
          dates={orderDate}
          productId={params.id}
        />
      }
    </div>
  );
};

export default Page;
