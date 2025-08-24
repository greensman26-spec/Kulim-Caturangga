
'use client';

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps extends React.ComponentProps<typeof Button> {
    href: string;
    children: React.ReactNode;
}

export function AnimatedButton({ href, children, className, ...props }: AnimatedButtonProps) {
  return (
    <Button asChild className={cn("group relative overflow-hidden font-garamond text-base", className)} size="lg" {...props}>
      <Link href={href}>
        <span className="mr-8 transition-opacity duration-500 group-hover:opacity-0">
          {children}
        </span>
        <i className="absolute right-1 top-1 bottom-1 rounded-sm z-10 grid w-1/4 place-items-center transition-all duration-500 bg-gradient-to-r from-[#0C63E7] to-[#0D41E1] group-hover:w-[calc(100%-0.5rem)] group-active:scale-95 text-primary-foreground">
            <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
        </i>
      </Link>
    </Button>
  );
}
