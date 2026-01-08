"use client";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { User } from "@/models";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./button";
import { useRouter } from "next/navigation";
import { User as LUser } from "lucide-react";
const navigation = [
  { name: "Home", href: "/", current: true },
  { name: "Fleet", href: "/fleet", current: false },
  { name: "Services", href: "/services", current: false },
  { name: "Admin", href: "/", current: false },
];

export const Navbar = ({ user }: { user: User | null }) => {
  const router = useRouter();
  const logout = async () => {
    await fetch("/api/logout");
    router.refresh();
  };
  return (
    <Disclosure
      as="nav"
      className="fixed z-100  inline-flex flex-col sm:flex-row left-0 right-0 bg-background/55 border-b border-border-20 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10"
    >
      <div className=" flex justify-between sm:mx-auto max-w-screen w-full sm:max-w-7xl px-2 sm:px-6 lg:px-8">
        <Link href={"/"} className="sm:inline-block w-48 hidden">
          <div className="h-[40px] w-48 relative  sm:h-10 sm:w-auto  pl-4 my-2">
            <Image
              src="/logo.png"
              fill
              className="w-full"
              objectFit="contain"
              alt="Logo"
            />
          </div>
        </Link>
        <div className="flex sm:hidden justify-between w-full">
          <Link href={"/"} className="sm:hidden w-48 ">
            <div className="inline-block h-8 w-24 relative sm:h-10 sm:w-auto items-center pl-4 my-2">
              <Image
                src="/logo.png"
                fill
                className="w-full"
                alt="Logo"
              />
            </div>
          </Link>
          <DisclosureButton className="group inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white">
            <Bars3Icon
              aria-hidden="true"
              className="block size-8 group-data-open:hidden"
            />
            <XMarkIcon
              aria-hidden="true"
              className="hidden size-8 group-data-open:block"
            />
          </DisclosureButton>
        </div>
        <div className="hidden sm:flex items-center gap-2 sm:gap-4">
          <Button
            size={6}
            className="hidden sm:flex"
            onClick={() => router.push("/order")}
          >
            Book now
          </Button>

          {user ? (
            <Menu as="div" className="relative ">
              <MenuButton className="flex bg-secondary w-10 h-10 items-center justify-center rounded-full text-primary">
                <LUser />
              </MenuButton>

              <MenuItems className="absolute right-0 z-10 mt-2 w-48 rounded-md bg-gray-800 py-1 outline outline-white/10">
                <MenuItem>
                  <Link
                    className="block px-4 py-2 text-sm text-gray-300"
                    href="/profile"
                  >
                    Your profile
                  </Link>
                </MenuItem>
                <MenuItem>
                  <button
                    onClick={() => logout()}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-300"
                  >
                    Logout
                  </button>
                </MenuItem>
              </MenuItems>
            </Menu>
          ) : (
            <Button
              variant="light"
              size={6}
              onClick={() => router.push("/login")}
            >
              Login
            </Button>
          )}
        </div>
      </div>

      {/* --- MOBILE DROPDOWN MENU CONTENT --- */}
      <DisclosurePanel className="sm:hidden border-t bg-background/90 border-border-20">
        <div className="space-y-1 px-2 pt-3 pb-3">
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as="a"
              href={item.href}
              className={cn(
                item.current
                  ? "bg-gray-950/50 text-white"
                  : "text-gray-300 hover:bg-white/5 hover:text-white",
                "block rounded-md px-3 py-2 text-base font-medium"
              )}
            >
              {item.name}
            </DisclosureButton>
          ))}

          {/* MOBILE AUTH ACTIONS */}
          <div className="mt-3 border-t border-border-20 pt-3 space-y-1">
            {user ? (
              <>
                <Link
                  href="/profile"
                  className="block px-3 py-2 text-base text-gray-300 hover:bg-white/5 rounded-md"
                >
                  Your profile
                </Link>

                <button
                  onClick={logout}
                  className="block w-full text-left px-3 py-2 text-base text-gray-300 hover:bg-white/5 rounded-md"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => router.push("/login")}
                className="block w-full text-left px-3 py-2 text-base text-gray-300 hover:bg-white/5 rounded-md"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
};
