import { SERVICE_STATUS } from "@/lib/enum";

export type Service = {
  id?: string;
  name?: string;
  status: SERVICE_STATUS;
  img?: string;
  href?: string;
};
