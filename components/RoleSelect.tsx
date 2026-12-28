"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ROLES = ["Founder", "Investor", "Sponsor", "Speaker", "Student"];

export default function RoleSelect({ className, value, onChange }: { className: string; value: string; onChange: (role: string) => void }) {
  return (
    <Select defaultOpen value={value} onValueChange={onChange}>
      <SelectTrigger aria-label="Your role" className={className}>
        <SelectValue placeholder="Role" />
      </SelectTrigger>
      <SelectContent>
        {ROLES.map((role) => (
          <SelectItem key={role} value={role}>
            {role}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
