import { Button } from "@/components/button";
import {
  ComingCard,
  ProductCard,
  ServiceCard,
  ValueCard,
  WhyCard,
} from "@/components/cards";
import { HomeSection } from "@/components/sections";
import {
  homeServices,
  homeValues,
  services,
  whyChooseUsItems,
} from "@/lib/constants";
import { Api } from "@/utils/api";
import { div } from "framer-motion/client";
import Image from "next/image";
import { find } from "./(api)";
import { Product } from "@/models/product.model";
import Link from "next/link";
import { FeatureCard, FeatureSection } from "@/components/feature";
import Chatbot from "@/components/chatbot";
export default async function Home() {
  const { data, error } = await find<Product>(Api.product, {}, "public/list");
  const products = data.items;
  const meta = data.meta;
  return (
    <div>
      <div className="flex min-h-screen items-center justify-center ">
        <Image
          src={"/car.png"}
          layout="fill"
          objectFit="cover"
          alt="header"
          className="absolute inset-0 z-10"
        />
        <div className="absolute z-20 inset-0 bg-gradient-to-b from-[rgb(var(--background)/0.7)] via-[rgb(var(--background)/0.5)] to-[rgb(var(--background)/1)]"></div>
        <div className="z-20">
          <h1 className="text-white text-center text-5xl md:text-7xl mb-2">
            Experience the Art of
          </h1>
          <h1 className="text-primary text-center text-5xl md:text-7xl mb-6">
            Driving Luxury
          </h1>
          <h3 className="text-secondary-80 text-center text-xl">
            Exclusive high-end car rental for those who demand perfection.
          </h3>
          <div className="flex mx-6 md:mx-auto flex-col md:flex-row gap-4 mt-12 justify-center">
            <Button>
              <Link href={"/order"}>Book Your Experience</Link>
            </Button>
            <Button variant="light">
              <Link href={"#available"}>View Our Fleet</Link>
            </Button>
          </div>
        </div>
      </div>
      <Chatbot />
      <HomeSection title="Our Benefits">
        <div className="grid grid-cols-4 md:grid-cols-12 gap-8  items-stretch">
          {homeServices.map((service, i) => {
            return (
              <div key={i} className="col-span-4">
                <ServiceCard data={service} />
              </div>
            );
          })}
        </div>
      </HomeSection>
      <HomeSection
        title="Why Choose Us"
        desc="Discover a world of convenience, safety, and customization, paving the way for
unforgettable adventures and seamless mobility solutions."
      >
        <div className="grid grid-cols-4 md:grid-cols-12 gap-8  items-stretch">
          <div className="col-span-4 md:col-span-3 flex flex-col gap-8">
            {whyChooseUsItems.slice(0, 2).map((item, i) => {
              return <WhyCard data={item} key={i} left={true} />;
            })}
          </div>
          <div className="col-span-4 md:col-span-6 relative h-[200px] md:h-auto">
            <Image src="/why.png" alt="Car" fill className="object-contain" />
          </div>
          <div className="col-span-4 md:col-span-3 flex flex-col gap-8">
            {whyChooseUsItems.slice(2).map((item, i) => {
              return <WhyCard data={item} key={i} left={false} />;
            })}
          </div>
        </div>
      </HomeSection>
      <HomeSection title="Our Values">
        <div className="grid grid-cols-6 md:grid-cols-12 gap-8  items-stretch">
          {homeValues.map((value, i) => {
            return (
              <div key={i} className="col-span-3">
                <ValueCard data={value} />
              </div>
            );
          })}
        </div>
      </HomeSection>
      <div id="available"></div>

      <HomeSection title="Available Services">
        <div className="grid grid-cols-4 md:grid-cols-12 gap-8  items-stretch">
          {products.map((product, i) => {
            return (
              <div key={i} className="col-span-4">
                <ProductCard data={product} />
              </div>
            );
          })}
        </div>
      </HomeSection>
      <HomeSection title="Our Services">
        <div className="grid grid-cols-4 md:grid-cols-12 gap-8  items-stretch">
          {services.map((service, i) => {
            return (
              <div key={i} className="col-span-4">
                <ComingCard data={service} />
              </div>
            );
          })}
        </div>
      </HomeSection>
    </div>
  );
}
