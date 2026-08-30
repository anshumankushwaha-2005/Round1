"use client";

import { motion } from "framer-motion";
import { Receipt, Gavel, CheckSquare, FileText } from "lucide-react";
import Image from "next/image";

// icon lookup
const icons = {
  billing: Receipt,
  matters: Gavel,
  tasks: CheckSquare,
  documents: FileText,
} as const;

// pill bg colors
const pillColors = {
  blue: "bg-blue-600 text-white",
  orange: "bg-orange-500 text-white",
  dark: "bg-ink text-white",
  plum: "bg-plum text-white",
} as const;

type PillVariantProps = {
  variant?: "pill";
  color: keyof typeof pillColors;
  icon: keyof typeof icons;
  label: string;
};

type PortalVariantProps = {
  variant: "portal";
  name: string;
  message: string;
  meta: string;
  avatarSrc: string;
};

type FloatingCardProps = (PillVariantProps | PortalVariantProps) & {
  position: string;
  rotation?: string;
  floatClass?: string;
  delay?: number;
};

export default function FloatingCard(props: FloatingCardProps) {
  const { position, rotation = "", floatClass = "", delay = 0 } = props;

  return (
    <motion.div
      className={`absolute ${position}`}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      <div
        className={`float-anim ${floatClass} ${rotation} hover:rotate-0 hover:scale-105 transition-transform duration-200`}
      >
        {props.variant === "portal" ? (
          // portal / message card
          <div className="card-shadow w-[230px] sm:w-[250px] rounded-2xl bg-white dark:bg-[#1e1440] p-4">
            <div className="flex items-center gap-3">
              <Image
                src={props.avatarSrc}
                alt={props.name}
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold text-ink dark:text-white leading-tight">
                  {props.name}
                </p>
                <p className="text-[11px] text-slate-400">Client message</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-300 leading-snug">
              {props.message}
            </p>
            <p className="mt-2 text-[10px] font-medium text-indigo-500">
              {props.meta}
            </p>
          </div>
        ) : (
          // pill card
          <div
            className={`card-shadow flex items-center gap-3 rounded-full px-5 py-3.5 ${
              pillColors[props.color]
            }`}
          >
            {(() => {
              const Icon = icons[props.icon];
              return <Icon className="w-5 h-5" strokeWidth={2} />;
            })()}
            <span className="font-semibold text-sm">{props.label}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
