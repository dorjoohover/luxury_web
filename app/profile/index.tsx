"use client";
import { MyOrderCard } from "@/components/cards";
import { Meta, orderValues } from "@/lib/const";
import { OrderStatus } from "@/lib/enum";
import { Order, User } from "@/models";
import {
  Calendar,
  Car,
  Clock,
  Edit2,
  User as LUser,
  Mail,
  Phone,
  Save,
  Star,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { create, updateOne } from "../(api)";
import { Api } from "@/utils/api";
import { useRouter } from "next/navigation";
import { formatDate } from "@/lib/function";

const ReviewCard = ({ title, value }: { title: string; value: string }) => {
  return (
    <div className="rounded-xl border border-border-20 bg-white/10 p-6">
      <p className="text-white text-lg mb-8">{title}</p>
      <p className="text-primary text-5xl font-bolder">{value}</p>
    </div>
  );
};

export const ProfilePage = ({
  data,
  meta,
  me,
}: {
  me: User;
  data: Order[];
  meta: Meta;
}) => {
  const [editedData, setEditedData] = useState(me);
  const [isEditing, setIsEditing] = useState(false);
  const router = useRouter();
  const handleSave = async () => {
    const { role, createdAt, id, status, ...body } = editedData;
    await create(
      Api.user,
      {
        ...body,
        id: me.id,
      },
      "update"
    );
    router.refresh();
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column - Profile Info */}
      <div className="lg:col-span-1 space-y-6">
        {/* Profile Card */}
        <div className="bg-gradient-to-b from-foreground to-fore p-8 border border-border/20">
          <div className="text-center mb-6">
            <div className="w-24 h-24 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center">
              <LUser className="w-12 h-12 text-dark" />
            </div>
            <h2 className="text-2xl text-white mb-1 font-['Playfair_Display']">
              {me?.username ?? me?.name ?? "-"}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-primary/20">
            <div className="text-center">
              <div className="text-2xl text-primary mb-1">{data.length}</div>
              <div className="text-white/60 text-sm">Total Bookings</div>
            </div>
            {/* <div className="text-center">
              <div className="text-2xl text-primary mb-1">
                <Star className="w-6 h-6 inline fill-primary" />
              </div>
              <div className="text-white/60 text-sm">VIP Status</div>
            </div> */}
          </div>
        </div>
      </div>

      {/* Right Column - Details & History */}
      <div className="lg:col-span-2 space-y-6">
        {/* Personal Information */}
        <div className="bg-gradient-to-b from-foreground to-secondary-foreground p-8 border border-primary/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl text-white ">Personal Information</h3>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-background hover:bg-primary-secondary transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First Name */}
            <div>
              <label className="flex items-center gap-2 text-white/70 mb-2 text-sm">
                <LUser className="w-4 h-4" />
                Username
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedData.username}
                  onChange={(e) =>
                    setEditedData({ ...editedData, username: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-background border border-primary/20 text-white focus:border-primary focus:outline-none transition-colors"
                />
              ) : (
                <div className="px-4 py-3 bg-background/50 border border-primary/10 text-white">
                  {me.username}
                </div>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label className="flex items-center gap-2 text-white/70 mb-2 text-sm">
                <LUser className="w-4 h-4" />
                Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedData.name}
                  onChange={(e) =>
                    setEditedData({ ...editedData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-background border border-primary/20 text-white focus:border-primary focus:outline-none transition-colors"
                />
              ) : (
                <div className="px-4 py-3 bg-background/50 border border-primary/10 text-white">
                  {me.name}
                </div>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 text-white/70 mb-2 text-sm">
                <Mail className="w-4 h-4" />
                Email Address
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={editedData.email}
                  onChange={(e) =>
                    setEditedData({ ...editedData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-background border border-primary/20 text-white focus:border-primary focus:outline-none transition-colors"
                />
              ) : (
                <div className="px-4 py-3 bg-background/50 border border-primary/10 text-white">
                  {me.email}
                </div>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="flex items-center gap-2 text-white/70 mb-2 text-sm">
                <Phone className="w-4 h-4" />
                Phone Number
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  value={editedData.mobile}
                  onChange={(e) =>
                    setEditedData({ ...editedData, mobile: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-background border border-primary/20 text-white focus:border-primary focus:outline-none transition-colors"
                />
              ) : (
                <div className="px-4 py-3 bg-background/50 border border-primary/10 text-white">
                  {me.mobile}
                </div>
              )}
            </div>
          </div>

          {/* Booking History */}
          <div className="bg-gradient-to-b my-8 from-foreground to-foreground-secondary p-8 border border-border/20">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-primary" />
              <h3 className="text-xl text-white font-['Playfair_Display']">
                Booking History
              </h3>
            </div>

            <div className="space-y-4">
              {data.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-background/50 border border-primary/10 p-6 hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-4 flex-1">
                      <div className="relative w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent flex items-center justify-center flex-shrink-0">
                        <Image
                          fill
                          className="object-cover"
                          alt={booking.meta.productName}
                          src={`/api/file/${booking.meta.productImg}`}
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white mb-1 font-['Playfair_Display']">
                          {booking.meta.productName}
                        </h4>
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-2">
                          <Calendar className="w-4 h-4" />
                          {formatDate(booking.startDate)}
                        </div>
                        <div className="flex items-center gap-4">
                          <span
                            className={`px-3 py-1 text-xs ${
                              booking.status === OrderStatus.Approved
                                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                : "bg-primary/20 text-primary border border-primary/30"
                            }`}
                          >
                            {orderValues[booking.status].name}
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* {booking.status === OrderStatus.Pending && (
                      <button className="px-4 py-2 bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 transition-colors text-sm">
                        View Details
                      </button>
                    )} */}
                  </div>
                </div>
              ))}
            </div>

            {/* <button className="w-full mt-6 py-3 border border-primary/30 text-primary hover:bg-primary/10 transition-colors">
              View All Bookings
            </button> */}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href={"/order"}
              className="p-6 bg-gradient-to-br from-primary to-[#B8941F] text-background hover:shadow-lg hover:shadow-primary/30 transition-all group"
            >
              <Car className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
              <div className="font-['Playfair_Display'] mb-1">New Booking</div>
              <div className="text-sm opacity-80">
                Reserve your luxury vehicle
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
  {
    /* return (
    <div>
      <div>
        {data.map((order, i) => {
          return <MyOrderCard data={order} key={i} />;
        })}

        <div className="grid grid-cols-3 gap-8 mt-10 mb-20">
          <ReviewCard title="Total Rental" value={`${meta.totalCount}`} />
          <ReviewCard
            title="Pending Request"
            value={`${
              data.filter((d) => d.status == OrderStatus.Pending).length
            }`}
          />
          <ReviewCard
            title="Total Days"
            value={`${
              data.reduce((acc, cur) => {
                const start = new Date(cur.startDate).getTime();
                const end = new Date(cur.endDate).getTime();
                return acc + (end - start);
              }, 0) /
              1000 /
              24 /
              3600
            }`}
          />
        </div>
      </div>
    </div>
  ); */
  }
};
