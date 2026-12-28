"use client";
import React, { useState, useEffect, FunctionComponent, useRef } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import HoverLink from "@/components/ui/HoverLink";
import { SJ_TRIGGER_CLASS } from "@/components/navStyles";
import { Menu, X, ChevronDown, LogIn, LogOut, UserCheck } from "lucide-react";
import { useESummitAuth } from "@/context/ESummitAuthContext";
const navItems = [
	{ name: "Events", link: "/events" },
	{ name: "Speakers", link: "/speakers" },
	{ name: "Itinerary", link: "/itinerary" },
	{ name: "Partners", link: "/partners" },
	{ name: "Merch", link: "/merch" },
	{ name: "Initiative", link: "/initiative" },
	{ name: "Startup Expo", link: "/startup-expo" },
	{ name: "Million Dollar Pitch", shortName: "MDP", link: "/milliondollarpitch" },
];
const sjCities = ["delhi", "mumbai", "bangalore"];
const SJStatic = () => (
	<button type="button" className={SJ_TRIGGER_CLASS}>
		SJ
		<ChevronDown size={14} className="transition-transform" />
	</button>
);
const SJMenu = dynamic(() => import("@/components/NavMenus").then((m) => m.SJMenu), { ssr: false, loading: SJStatic });
const AccountMenu = dynamic(() => import("@/components/NavMenus").then((m) => m.AccountMenu), { ssr: false });
const Navbar: FunctionComponent = () => {
	const pathname = usePathname();
	const { user, isAuthenticated, hasProfile, login, logout, status } = useESummitAuth();
	const [scrolling, setScrolling] = useState(false);
	const [isHoveringSJ, setIsHoveringSJ] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [menusReady, setMenusReady] = useState(false);
	const hoverTimeout = useRef<NodeJS.Timeout | null>(null);
	useEffect(() => {
		if (menusReady || !window.matchMedia("(min-width: 1024px)").matches) return;
		const ready = () => setMenusReady(true);
		const events = ["pointermove", "keydown"] as const;
		events.forEach((e) => window.addEventListener(e, ready, { once: true, passive: true }));
		return () => events.forEach((e) => window.removeEventListener(e, ready));
	}, [menusReady]);
	useEffect(() => {
		let last = window.scrollY > 10;
		let raf = 0;
		setScrolling(last);
		const check = () => {
			raf = 0;
			const next = window.scrollY > 10;
			if (next !== last) {
				last = next;
				setScrolling(next);
			}
		};
		const handleScroll = () => {
			if (!raf) raf = requestAnimationFrame(check);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", handleScroll);
			cancelAnimationFrame(raf);
		};
	}, []);
	const handleSJEnter = () => {
		if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
		setIsHoveringSJ(true);
	};
	const handleSJLeave = () => {
		hoverTimeout.current = setTimeout(() => {
			setIsHoveringSJ(false);
		}, 120);
	};
	const closeMobileMenu = () => setIsMobileMenuOpen(false);
	return (
		<>
			{/* ================= HEADER ================= */}
			<header
				className={`
          fixed left-1/2 -translate-x-1/2
          z-[9999] isolate
          w-full max-w-[82rem]
          px-4 md:px-0
          transition-all duration-300
          ${scrolling ? "top-2" : "top-4"}
        `}
			>
				<nav
					className={`
            relative w-full
            rounded-[999px]
            transition-all duration-300 ease-out
            ${
				scrolling
					? "bg-[#07111D]/[0.92] border border-[#F5EFE6]/[0.12] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] scale-[0.98]"
					: "bg-[#07111D]/[0.78] border border-[#F5EFE6]/10 shadow-[0_12px_30px_-16px_rgba(0,0,0,0.8)]"
			}
          `}
				>
					{/* subtle inner ring */}
					<div className="pointer-events-none absolute inset-0 rounded-[999px] ring-1 ring-white/5" />
					<div className="relative px- md:px-6 py-0">
						<div className="flex items-center justify-between gap-4">
							{/* Left: logo + brand text (like Apple wordmark) */}
							<HoverLink
								href="/"
								className="flex items-center gap-0 shrink-0 group"
							>
								<img
									src="/brand/esummit27-logo-320.webp"
									alt="E-Summit'27: Dawn of the Defiant"
									width={153}
									height={58}
									className={`
                    object-contain transition-transform duration-300
                    ${scrolling ? "scale-[0.9]" : "scale-100"}
                  `}
								/>
								{/* <span
                  className={`
                    hidden sm:inline-block text-[15px] tracking-[0.18em]
                    uppercase text-white/70 group-hover:text-white
                    transition-colors
                  `}
                >
                  E‑Summit 27
                </span> */}
							</HoverLink>
							{/* ========== DESKTOP NAV (APPLE‑LIKE) ========== */}
							<div className="hidden lg:flex items-center justify-between flex-1">
								<ul className="flex items-center gap-1 xl:gap-2 mx-auto text-[13px] xl:text-[14px] font-semibold">
									{navItems.map((item) => {
										const isActive = pathname === item.link;
										return (
											<li key={item.link} className="shrink-0">
												<HoverLink
													href={item.link}
													className={`
                            px-2.5 xl:px-3 py-1.5 rounded-full whitespace-nowrap block
                            transition-all duration-200
                            ${
								isActive
									? "text-white bg-white/10"
									: "text-white/70 hover:text-white hover:bg-white/5"
							}
                          `}
												>
													{"shortName" in item && item.shortName ? (
														<>
															<span className="hidden xl:inline">{item.name}</span>
															<span className="xl:hidden">{item.shortName}</span>
														</>
													) : (
														item.name
													)}
												</HoverLink>
											</li>
										);
									})}
									{/* SJ DESKTOP - inline, like Apple “Store / Mac / iPad / … More” */}
									<li
										onMouseEnter={handleSJEnter}
										onMouseLeave={handleSJLeave}
										className="relative shrink-0"
									>
										{menusReady ? <SJMenu cities={sjCities} open={isHoveringSJ} onOpenChange={setIsHoveringSJ} /> : <SJStatic />}
									</li>
								</ul>

								{/* Right: Auth + Pass */}
								<div className="flex items-center gap-3">
									{isAuthenticated ? (
										<AccountMenu user={user} logout={logout} />
									) : (
										<button
											type="button"
											onClick={() => login()}
											className="justify-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13324F] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 rounded-full text-[13px] font-semibold text-white px-3.5 py-1.5 h-auto bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 flex items-center gap-1.5"
										>
											<LogIn size={14} />
											Login
										</button>
									)}

									<HoverLink
										href="/payment?type=esummit"
										className="group inline-flex h-10 items-center gap-2.5 rounded-full bg-[#F5EFE6] pl-4 pr-1.5 text-[14px] font-bold text-[#07111D] shadow-[0_10px_24px_-12px_rgba(248,101,49,0.9)] transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(248,101,49,1)]"
									>
										Get Pass
										<span className="grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(100deg,#F86531,#C42F35_55%,#13324F)] text-[#F5EFE6] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45">
											<svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
												<path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
											</svg>
										</span>
									</HoverLink>
								</div>
							</div>

							{/* ========== MOBILE NAV TRIGGER (RIGHT) ========== */}
							<div className="flex lg:hidden items-center gap-2">
								<button
									type="button"
									className="whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13324F] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:text-white bg-transparent border-2 border-white/30 text-white hover:bg-white/20 rounded-full h-14 w-14 p-0 flex items-center justify-center mr-4 sm:mr-6"
									onClick={() =>
										setIsMobileMenuOpen((prev) => !prev)
									}
									aria-label={
										isMobileMenuOpen
											? "Close menu"
											: "Open menu"
									}
								>
									{isMobileMenuOpen ? (
										<X className="h-6 w-6" />
									) : (
										<Menu className="h-6 w-6" />
									)}
								</button>
							</div>
						</div>
					</div>
				</nav>
			</header>

			{/* ========== MOBILE FULLSCREEN MENU (APPLE‑LIKE) ========== */}
			<div
				className={`
          fixed inset-0 z-[9998]
          lg:hidden
          transition-all duration-300 ease-out
          ${isMobileMenuOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"}
        `}
			>
				{/* Dim background */}
				<div
					className={`
            absolute inset-0 bg-[#07111D]/85
            transition-opacity duration-300
            ${isMobileMenuOpen ? "opacity-100" : "opacity-0"}
          `}
					onClick={closeMobileMenu}
				/>

				{/* Sliding sheet from top (like Apple’s global nav overlay) */}
				<div
					className={`
            absolute top-10 left-0 right-0
            bg-[#050505] text-white
            pt-20 pb-10 px-6
            rounded-b-3xl
            border-b border-white/10
            shadow-[0_40px_80px_rgba(0,0,0,0.9)]
            transform transition-transform duration-300 ease-out
            ${isMobileMenuOpen ? "translate-y-0" : "-translate-y-[110%]"}
          `}
				>
					{/* Title row inside sheet, like Apple “Store” label */}
					<div className="mb-6 flex items-center justify-between">
						<span className="text-xl uppercase tracking-[0.18em] text-white/50">
							Menu
						</span>
						<span className="text-[20px] text-white/40">
							E‑Summit 27
						</span>
					</div>

					<nav className="space-y-6">
						{/* Primary nav items */}
						<ul className="space-y-1 text-[15px] font-medium">
							{navItems.map((item) => {
								const isActive = pathname === item.link;
								return (
									<li key={item.link}>
										<HoverLink
											href={item.link}
											onClick={closeMobileMenu}
											className={`
                        flex items-center justify-between
                        py-2.5
                        border-b border-white/[0.08]
                      `}
										>
											<span
												className={
													isActive
														? "text-white"
														: "text-white/80"
												}
											>
												{item.name}
											</span>
											{/* tiny gradient pill accent */}
											<span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#F86531] via-[#C42F35] to-[#13324F] opacity-70" />
										</HoverLink>
									</li>
								);
							})}
						</ul>

						{/* Startup Junction group */}
						<div className="pt-4 border-t border-white/10">
							<p className="text-xs uppercase tracking-[0.18em] text-white/50 mb-2">
								Startup Junction
							</p>
							<div className="flex flex-col gap-1">
								{sjCities.map((city) => (
									<HoverLink
										key={city}
										href={`/SJ/${city}`}
										onClick={closeMobileMenu}
										className="
                      flex items-center justify-between
                      py-2 text-[14px]
                      text-white/80 hover:text-white
                    "
									>
										<span>
											SJ -{" "}
											{city.charAt(0).toUpperCase() +
												city.slice(1)}
										</span>
										<ChevronDown
											size={14}
											className="rotate-[-90deg] text-white/40"
										/>
									</HoverLink>
								))}
							</div>
						</div>

						{/* Auth in Mobile Menu */}
						<div className="pt-2">
							{isAuthenticated ? (
								<div className="flex flex-col gap-2">
									<HoverLink
										href="/profile"
										onClick={closeMobileMenu}
										className="w-full flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/10 border border-white/15 text-white text-sm"
									>
										<span className="flex items-center gap-2">
											<UserCheck size={16} className="text-[#F86531]" />
											My Details
										</span>
										<ChevronDown size={14} className="rotate-[-90deg] text-white/40" />
									</HoverLink>
									<button
										onClick={() => {
											closeMobileMenu();
											logout();
										}}
										className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm hover:bg-red-500/20 transition-colors"
									>
										<LogOut size={14} />
										Sign Out ({user?.name?.split(" ")[0] || "Account"})
									</button>
								</div>
							) : (
								<button
									type="button"
									onClick={() => {
										closeMobileMenu();
										login();
									}}
									className="whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13324F] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 w-full rounded-full font-semibold text-white py-2.5 text-[14px] bg-white/10 border border-white/20 hover:bg-white/20 flex items-center justify-center gap-2"
								>
									<LogIn size={16} />
									Login with Google
								</button>
							)}
						</div>

						{/* Pass / Register button */}
						<div className="pt-2">
							<HoverLink
								href="/payment?type=esummit"
								onClick={closeMobileMenu}
								className="flex h-12 w-full items-center justify-center rounded-full bg-[#F5EFE6] text-[15px] font-bold text-[#07111D] shadow-[0_12px_28px_-12px_rgba(248,101,49,0.9)] transition-colors duration-300 hover:bg-white"
							>
								Get Summit Pass
							</HoverLink>
						</div>
					</nav>
				</div>
			</div>
		</>
	);
};

export default Navbar;
