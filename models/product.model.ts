import { PRODUCT_STATUS, TRANSMISSION } from "@/lib/enum";
import { Feature } from "./feature.model";

export type Product = {
  id?: string;
  name?: string;
  status: PRODUCT_STATUS;
  engineId?: string;
  brandId?: string;
  transmission?: TRANSMISSION;
  driver_min_age?: number;
  drive_type?: number;
  description: string;
  seats?: number;
  doors?: number;
  luggage_capacity?: string;
  features?: Feature[];
  price?: number;
  img?: string;
  createdAt: Date;
  images?: ProductImage[];
};

export type ProductImage = {
  id?: string;
  productId?: string;
  url?: string;
  createdAt?: string;
};
