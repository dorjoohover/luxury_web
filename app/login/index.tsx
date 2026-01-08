"use client";

import { FormEvent, useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { Button } from "@/components/button";
import { Mail, Phone } from "lucide-react";
import { Input } from "@/components/input";
import { login, register } from "../(api)/auth";
import { LoginDto, RegisterDto } from "@/models";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const LoginPage = () => {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState(true);
  const router = useRouter();
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData.entries());
    const payload = selected
      ? { username: values.username, password: values.password }
      : {
          name: values.username,
          password: values.password,
          email: values.email,
          mobile: values.phone,
          username: values.email,
        };
    const { data, error } = selected
      ? await login(payload as LoginDto)
      : await register(payload as RegisterDto);
    if (error) {
      toast.warning(error ?? "Something wrong.");
      return;
    }
    if (selected) {
      toast.success('Success.')
      await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify({
          token: data.accessToken,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      router.back();
      window.location.replace(window.location.href);
    }
    setSelected(true);
  };
  return (
    <div className="mx-auto max-w-[700px] px-4 w-full relative z-20">
      <Link href={"/"} className="text-secondary-60 font-bold text-xl ">
        Back to Home
      </Link>

      <form
        onSubmit={(e) => submit(e)}
        className=" bg-gradient-to-b from-foreground to-foreground-secondary mt-7.5 py-6 px-4"
      >
        <h1 className="text-center text-white mb-7.5 text-[40px]">
          Welcome Back
        </h1>
        <div className="mx-auto bg-primary h-1 w-24"></div>
        <p className="text-secondary-60 text-center py-6">
          Sign in to continue your luxury experience
        </p>
        <div className="max-w-[436px] mx-auto">
          <div className="flex gap-4 mb-6 justify-center w-full">
            <Button
              variant="light"
              className={`${
                selected ? "border-border" : "border-border-20"
              } flex-1`}
              onClick={(e) => {
                e.preventDefault();
                setSelected(true);
              }}
            >
              <div className="flex gap-2">
                <Phone
                  className={`${
                    selected ? "text-primary" : "text-secondary-70"
                  } text-base`}
                />
                <h2
                  className={`${
                    selected ? "text-primary" : "text-secondary-70"
                  } font-bold `}
                >
                  Sign in
                </h2>
              </div>
            </Button>
            <Button
              variant="light"
              className={`${
                !selected ? "border-border" : "border-border-20"
              } flex-1`}
              onClick={(e) => {
                e.preventDefault();
                setSelected(false);
              }}
            >
              <div className="flex gap-2">
                <Mail
                  className={`${
                    !selected ? "text-primary" : "text-secondary-70"
                  } text-base`}
                />
                <h2
                  className={`${
                    !selected ? "text-primary" : "text-secondary-70"
                  } font-bold `}
                >
                  Sign up
                </h2>
              </div>
            </Button>
          </div>
          {selected ? (
            <div className="w-full">
              <Input
                className="mb-4"
                label="Email"
                Icon={Mail}
                name="username"
                placeholder="+976 12345678"
                reg={false}
                inputClassName={"white-input"}
              ></Input>
              <Input
                reg={false}
                name="password"
                inputClassName={"white-input"}
                className="mb-6"
                Icon={Phone}
                label="Password"
                type="password"
                placeholder="Enter your password"
              ></Input>

              <div className="flex justify-end">
                <Link href={"/"} className="text-end text-secondary-60 mb-6">
                  Forgot password?
                </Link>
              </div>
            </div>
          ) : (
            <div className="w-full">
              <Input
                reg={false}
                name="phone"
                className="mb-4"
                label="Phone Number "
                Icon={Phone}
                inputClassName={"white-input"}
                type="number"
                placeholder="+976 12345678"
              ></Input>
              <Input
                name="email"
                className="mb-6"
                inputClassName={"white-input"}
                Icon={Phone}
                label="Email"
                placeholder="info@infinite.com"
                type="email"
                reg={false}
              ></Input>
              <Input
                name="username"
                reg={false}
                className="mb-6"
                inputClassName={"white-input"}
                Icon={Phone}
                label="Username"
                placeholder="Name"
                type="text"
              ></Input>
              <p className="text-secondary-80 text-xl mb-6">
                Sign in to continue your luxury experience
              </p>
              <Input
                reg={false}
                name="password"
                className="mb-6"
                Icon={Phone}
                inputClassName={"white-input"}
                label="Password"
                placeholder="Enter your password"
                type="password"
              ></Input>

              <div className="flex justify-end">
                <Link href={"/"} className="text-end text-secondary-60 mb-6">
                  Forgot password?
                </Link>
              </div>
            </div>
          )}
          <Button
            type="submit"
            className="w-full font-bold text-background mb-6"
          >
            Enter
          </Button>
          <p className="text-secondary-60">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </div>
      </form>
    </div>
  );
  return (
    <div>
      <button
        onClick={() => setOpen(true)}
        className="rounded-md bg-white/10 px-2.5 py-1.5 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20"
      >
        Open dialog
      </button>
      <Dialog open={open} onClose={setOpen} className="relative z-10">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
            >
              <div className="bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-500/10 sm:mx-0 sm:size-10">
                    <ExclamationTriangleIcon
                      aria-hidden="true"
                      className="size-6 text-red-400"
                    />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <DialogTitle
                      as="h3"
                      className="text-base font-semibold text-white"
                    >
                      Deactivate account
                    </DialogTitle>
                    <div className="mt-2">
                      <p className="text-sm text-gray-400">
                        Are you sure you want to deactivate your account? All of
                        your data will be permanently removed. This action
                        cannot be undone.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-700/25 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full justify-center rounded-md bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-400 sm:ml-3 sm:w-auto"
                >
                  Deactivate
                </button>
                <button
                  type="button"
                  data-autofocus
                  onClick={() => setOpen(false)}
                  className="mt-3 inline-flex w-full justify-center rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20 sm:mt-0 sm:w-auto"
                >
                  Cancel
                </button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
