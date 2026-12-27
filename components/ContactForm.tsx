"use client";

import dynamic from "next/dynamic";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const FIELD = "text-sm sm:text-base md:text-lg";
const TRIGGER =
  "flex h-10 items-center justify-between rounded-md border border-input bg-background px-3 py-2 ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 [&>span]:line-clamp-1 w-[180px] text-sm sm:text-base md:text-lg";

const RoleSelect = dynamic(() => import("@/components/RoleSelect"), { ssr: false, loading: () => <RoleTrigger /> });

function RoleTrigger({ onOpen }: { onOpen?: () => void }) {
  return (
    <button
      type="button"
      aria-label="Your role"
      aria-haspopup="listbox"
      onClick={onOpen}
      onPointerEnter={() => void import("@/components/RoleSelect")}
      onFocus={() => void import("@/components/RoleSelect")}
      className={TRIGGER}
    >
      <span>Role</span>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </button>
  );
}

export default function ContactForm() {
  const [role, setRole] = useState("");
  const [picking, setPicking] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ ...Object.fromEntries(new FormData(e.currentTarget)), role });
  };

  return (
    <form onSubmit={onSubmit} className="w-2/3 space-y-6">
      <Input name="name" aria-label="Your name" autoComplete="name" className={FIELD} placeholder="Enter your name" />
      <Input name="email" type="email" aria-label="Your email" autoComplete="email" className={FIELD} placeholder="Enter your email" />
      <Input name="phone" type="tel" aria-label="Your phone number" autoComplete="tel" className={FIELD} placeholder="Enter your phone number" />
      <Textarea name="message" aria-label="Your message" className={`${FIELD} min-h-[120px]`} placeholder="Enter your message" />
      {picking ? <RoleSelect className={TRIGGER} value={role} onChange={setRole} /> : <RoleTrigger onOpen={() => setPicking(true)} />}
      <Button className="w-full bg-[#C42F35] text-white hover:bg-[#A3262B] text-base sm:text-lg md:text-xl font-semibold py-6" type="submit">
        Submit
      </Button>
    </form>
  );
}
