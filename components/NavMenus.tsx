"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, LogOut, Sparkles, UserCheck, User as UserIcon } from "lucide-react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SJ_TRIGGER_CLASS } from "@/components/navStyles";

const PANEL = "mt-2 w-56 rounded-2xl bg-[#050505]/95 text-white border border-white/15 shadow-[0_20px_45px_rgba(0,0,0,0.9)] backdrop-blur-xl";

export function SJMenu({ cities, open, onOpenChange }: { cities: string[]; open: boolean; onOpenChange: (open: boolean) => void }) {
	return (
		<DropdownMenu open={open} onOpenChange={onOpenChange} modal={false}>
			<DropdownMenuTrigger asChild>
				<button type="button" className={SJ_TRIGGER_CLASS}>
					SJ
					<ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
				</button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="center" className={PANEL}>
				<DropdownMenuLabel className="text-xs text-white/60">Startup Junction</DropdownMenuLabel>
				<DropdownMenuSeparator className="bg-white/15" />
				{cities.map((city) => (
					<DropdownMenuItem key={city} className="cursor-pointer text-[#4FA3E3] hover:text-white hover:bg-white/10 transition-colors">
						<Link href={`/SJ/${city}`} className="flex w-full items-center justify-between text-sm">
							<span className="font-medium text-[#4FA3E3] group-hover:text-white transition-colors">
								SJ - {city.charAt(0).toUpperCase() + city.slice(1)}
							</span>
							<ChevronDown size={13} className="rotate-[-90deg] text-[#4FA3E3]/60" />
						</Link>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

export function AccountMenu({ user, logout }: { user: any; logout: () => void }) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<button type="button" className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[13px] font-medium transition-all">
					{user?.image ? (
						<Image unoptimized src={user.image} alt={user.name || "User"} width={22} height={22} className="rounded-full" />
					) : (
						<UserIcon size={14} className="text-[#F86531]" />
					)}
					<span className="max-w-[85px] truncate">{user?.name?.split(" ")[0] || "Account"}</span>
					<ChevronDown size={13} className="text-white/60" />
				</button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className={`${PANEL} p-1`}>
				<DropdownMenuLabel className="text-xs text-white/60 px-3 py-2 truncate">{user?.email}</DropdownMenuLabel>
				<DropdownMenuSeparator className="bg-white/15" />
				<DropdownMenuItem asChild className="cursor-pointer rounded-xl hover:bg-white/10">
					<Link href="/profile" className="flex items-center gap-2 w-full px-3 py-2 text-sm">
						<UserCheck size={14} className="text-[#F86531]" />
						My Details
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild className="cursor-pointer rounded-xl hover:bg-white/10">
					<Link href="/events" className="flex items-center gap-2 w-full px-3 py-2 text-sm">
						<Sparkles size={14} className="text-[#C42F35]" />
						Events
					</Link>
				</DropdownMenuItem>
				<DropdownMenuSeparator className="bg-white/15" />
				<DropdownMenuItem
					onClick={() => logout()}
					className="cursor-pointer rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 flex items-center gap-2 px-3 py-2 text-sm"
				>
					<LogOut size={14} />
					Sign Out
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
