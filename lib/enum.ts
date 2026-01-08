export enum TRANSMISSION {
  AUTOMATIC = 1,
  MECHANIC = 2,
}

export enum PRODUCT_STATUS {
  Available = 0,
  Unavailable = 10,
}

export enum DRIVE_TYPE {
  // urd
  FWD = 2,
  // hoid
  RWD = 3,
  // 4
  ["4WD"] = 4,
}

export enum OrderStatus {
  Cancelled = 0,
  Pending = 10,
  Approved = 20,
}

export enum SERVICE_STATUS {
  SOON = 10,
  ACTIVE = 20,
}
