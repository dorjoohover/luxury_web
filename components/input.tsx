import { Option } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { LucideProps } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";
import { useFormContext } from "react-hook-form";

enum InputVariant {
  DEFAULT = "default",
  BOOKING = "booking",
}
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "booking";
  size?: number;
  label: string;
  ml?: string;
  Icon?: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  LabelIcon?: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  reg?: boolean;
  inputClassName?: string;
}
const background = {
  [InputVariant.DEFAULT]: "text-white  placeholder:text-secondary-40",
  [InputVariant.BOOKING]: "text-background  placeholder:text-background-50",
};
const sizes: Record<string, string> = {
  "8": "py-4.5 px-8",
  "6": "py-2.5 px-6",
};
export const Input: React.FC<InputProps> = ({
  variant = InputVariant.DEFAULT,
  size = 8,
  children,
  Icon,
  LabelIcon,
  label,
  ml = 8,
  className,
  inputClassName,
  reg = true,
  ...props
}) => {
  let register;
  if (reg) {
    register = useFormContext().register;
  }

  return (
    <div className={cn("text-white", className)}>
      {LabelIcon ? (
        <div className="font-bold  flex gap-2">
          <LabelIcon className="text-primary" size={20} />
          <label htmlFor="price" className="block font-bold ">
            {label}
          </label>
        </div>
      ) : (
        <label htmlFor="price" className="block  ">
          {label}
        </label>
      )}
      <div className="mt-4">
        <div
          className={`flex items-center  outline-1 -outline-offset-1 outline-border-20 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-primary-50`}
        >
          {Icon && (
            // <div className="shrink-0 text-base text-primary select-none sm:text-sm/6">
            <div className="shrink-0 text-base text-primary select-none ml-4">
              <Icon />
            </div>
          )}
          {reg ? (
            <input
              {...props}
              {...register!(props.name!)}
              className={cn(
                `block min-w-0 custom-input appearance-none grow py-4 px-3 text-base ${background[variant]} focus:outline-none `,
                inputClassName
              )}
            />
          ) : (
            <input
              {...props}
              className={cn(
                `block min-w-0 custom-input appearance-none grow py-4 px-3 text-base ${background[variant]} focus:outline-none `,
                inputClassName
              )}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export const Select = ({
  name,
  label,
  items,
}: {
  name: string;
  label: string;
  items: Option[];
}) => {
  const { register } = useFormContext();

  return (
    <select
      {...register(name)}
      className=" border border-primary text-background focus:border-primary active:border-primary text-sm rounded-lg block w-full p-2.5 px-4 "
    >
      <option value={undefined}>{label}</option>
      {items.map((item, i) => {
        return (
          <option key={i} value={item.value}>
            {item.label}
          </option>
        );
      })}
    </select>
  );
};

export const Radio = ({
  label,
  name,
  dv,
  value,
}: {
  dv: string;
  value: string;
  name: string;
  label: string;
}) => {
  const { register } = useFormContext();
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        checked={dv == value}
        type="radio"
        {...register(name)}
        value={value}
        className="peer hidden"
      />

      <div
        className="
      w-4 h-4 rounded-full border border-gray-400
      flex items-center justify-center
      peer-checked:border-border
      peer-checked:bg-primary
      transition-all duration-200
    "
      ></div>

      <span className="text-sm font-medium">{label}</span>
    </label>
  );
};

export const TextArea = ({
  label,
  name,
  pl,
}: {
  pl: string;
  name: string;
  label: string;
}) => {
  const { register } = useFormContext();
  return (
    <div>
      <label className="block font-medium  mt-8 mb-4">{label}</label>
      <textarea
        {...register(name)}
        rows={5}
        className="border border-primary rounded-md w-full p-2 text-sm font-medium"
        placeholder={pl}
      ></textarea>
    </div>
  );
};
