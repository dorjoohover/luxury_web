import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { find, findOne } from "../(api)";
import { Api } from "@/utils/api";
import { Product } from "@/models/product.model";
import { cookies } from "next/headers";
import { Order, User } from "@/models";
import { ProfilePage } from ".";

const Page = async () => {
  const store = await cookies();
  const id = store.get("id")?.value;
  const token = store.get("token")?.value;

  const getOrders = async () => {
    const { data, error } = await find<Order>(
      Api.order,
      { userId: id },
      "user/order"
    );
    const meta = data.meta;
    const items = await Promise.all(
      data.items.map(async (item) => {
        const { meta } = item;
        return {
          ...item,
          ...meta,
        };
      })
    );
    return {
      items,
      meta,
    };
  };

  const user = await findOne(Api.user, "me");
  const me = (await user?.payload) as User;
  const orders = await getOrders();

  if (!me) return null;
  return (
    <div className="mx-auto max-w-[1280px] px-4 w-full relative z-30 pt-20">
      <Link
        href={"/"}
        className="text-secondary-60 flex items-center gap-2 font-medium text-lg my-8"
      >
        <ArrowLeft /> Back to Home
      </Link>
      <div className="flex flex-col items-center">
        <h1 className="text-white text-5xl mb-4">My Profile</h1>
        <div className=" bg-primary h-1 w-24 mb-16"></div>
      </div>
      <ProfilePage data={orders.items} meta={orders.meta} me={me} />
    </div>
  );
};

export default Page;
