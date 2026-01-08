import { OrderStatus } from "@/lib/enum";

export interface OrderMeta {
  productName: string;
  productImg: string;
  userName: string;
  productPrice: string;
}
export interface Order {
  productName?: string;
  productImg?: string;
  userName?: string;
  productPrice?: string;
  id: string;
  status: OrderStatus;
  productId: string;
  userId: string;
  mobile: string;
  email: string;
  startDate: Date;
  endDate: Date;
  description: string;
  meta: OrderMeta;
  createdAt: Date;
}
