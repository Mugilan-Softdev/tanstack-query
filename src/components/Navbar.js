"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  const links = [
    { href: "/regular-fetch", label: "Regular Fetch" },
    { href: "/tanstack-query", label: "React Query" },
    { href: "/swr", label: "SWR" },
    { href: "/axios", label: "Axios" },
    { href: "/tanstack", label: "TanStack" },
  ];

  return (
    <div className="bg-black w-full h-16 text-white flex items-center gap-3 pl-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`p-3 rounded-md transition-colors ${
            pathname === link.href ? "bg-gray-900" : "hover:bg-gray-700"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
};

export default Navbar;
