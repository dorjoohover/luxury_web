import { find, findOne } from "@/app/(api)";
import { Avaibility } from "@/components/avaibility";
import { ProductDetailCard } from "@/components/cards";
import { FeatureSection } from "@/components/feature";
import { Gallery } from "@/components/gallery";
import { SectionTitle } from "@/components/title";
import { OrderDate, transmisstionValues } from "@/lib/const";
import { money } from "@/lib/function";
import { Feature } from "@/models";
import { Engine } from "@/models/engine.model";
import { Product } from "@/models/product.model";
import { Api } from "@/utils/api";
import { Calendar, Clock, Crown, Lock, Shield } from "lucide-react";
import { cookies } from "next/headers";
import Link from "next/link";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const resolvedParams = await params; // params-г задлах
  const id = resolvedParams.id;
  const store = await cookies();
  const token = store.get("token")?.value;
  const res = await find<Product>(Api.product, {}, "detail/" + id);
  const product: Product = res.data as unknown as Product;
  const engineRes = await find<Engine>(
    Api.engine,
    {},
    "detail/" + product.engineId
  );
  const engine: Engine = engineRes.data as unknown as Engine;
  const orderDate = (await findOne(Api.product, id, "order-dates"))
    ?.payload as OrderDate[];
  const features = product.features;
  console.log(product)
  return (
    <div className="mx-6 ">
      <div className="min-h-screen pb-16 pt-20 mb-0 md:mb-16 flex flex-col justify-end">
        <div className="absolute inset-0 z-10">
          <img
            src={`/api/file/${product.img}`}
            className="object-cover w-full h-full"
            alt={product.name ?? ""}
          />
        </div>
        <div className="bg-gradient-to-b from-background-0 to-background absolute inset-0 z-20"></div>
        <div className="max-w-[1280px] mt-[50%] md:mt-0 mx-auto w-full  px-4 relative z-30">
          <div className="px-5">
            {" "}
            <h1 className="text-5xl md:text-7xl text-white mb-6">
              {product.name}
            </h1>
            <span className="flex items-center gap-2 mb-16">
              <h2 className="text-primary text-4xl">
                ${money(product.price ?? 0)}
              </h2>
              <p className="text-secondary-80 text-xl"> / day</p>
            </span>
          </div>
          <div className="grid w-full grid-cols-6 md:grid-cols-12 gap-8 ">
            <ProductDetailCard
              data={{
                Icon: Crown,
                description: engine?.name,
                title: "Engine",
              }}
              col={3}
            />
            <ProductDetailCard
              data={{
                Icon: Shield,
                description: `${product.luggage_capacity ?? 0}`,
                title: "Capacity",
              }}
              col={3}
            />
            {product.transmission && (
              <ProductDetailCard
                data={{
                  Icon: Lock,
                  description: transmisstionValues[product.transmission],
                  title: "Transmission",
                }}
                col={3}
              />
            )}
            <ProductDetailCard
              data={{
                Icon: Clock,
                description: `${product.seats ?? 0}`,
                title: "Seats",
              }}
              col={3}
            />
          </div>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto py-8 md:py-16 ">
        <SectionTitle text="Experience Pure Excellence" />
        <p className="text-secondary-70 text-center mb-0 md:mb-16 pb-16 mt-4 text-lg md:text-2xl px-12">
          {product.description}
        </p>
      </div>
      {features && <FeatureSection features={features} />}
      <div className="max-w-[1280px] mx-auto py-8 md:py-16 ">
        {product.images && <Gallery images={product.images} />}
        {token && <Avaibility orderDate={orderDate} />}

        <div className="flex justify-center">
          <Link
            href={"/order?id=" + id}
            className="flex gap-4 items-center mt-16 mb-6 px-18 py-4.5 bg-primary text-background text-center hover:scale-105 transition-all duration-300 hover:bg-primary-secondary hover:shadow-2xl hover:shadow-primary/30"
          >
            <Calendar />
            <p>Request Booking</p>
          </Link>
        </div>

        <p className="text-secondary-70 text-center">
          Book this exceptional vehicle and experience luxury like never before
        </p>
      </div>
    </div>
  );
};

export default Page;
