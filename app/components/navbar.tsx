"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false); // Placeholder for mobile detection logic

	return (
		<header className="">
			<nav className="flex items-center justify-between w-[92%] mx-auto h-16">
				<div className="text-xl font-bold">Safa Quran</div>

				<div className={`absolute md:static left-0 ${isMenuOpen ? 'block' : 'hidden'} md:block top-16 md:top-0 w-full md:w-auto bg-base-100`}>
					<ul className="flex gap-6 md:gap-0 flex-col md:flex-row items-center justify-center w-full py-4">
						<li className="px-4 md:mb-0 hover:text-primary">
							<Link href="/">Home</Link>
						</li>
						<li className="px-4 md:mb-0 hover:text-primary">
							<Link href="/about">About</Link>
						</li>
						<li className="px-4 md:mb-0 hover:text-primary">
							<Link href="/posts">Posts</Link>
						</li>
						<li className="px-4 md:mb-0 hover:text-primary">
							<Link href="/users">Users</Link>
						</li>
					</ul>
				</div>

				<div className="flex items-center gap-4">
					
					<p className="inline cursor-pointer md:hidden text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
						{isMenuOpen ? '✕' : '☰'}
					</p>
				</div>
			</nav>
		</header>
	);
}