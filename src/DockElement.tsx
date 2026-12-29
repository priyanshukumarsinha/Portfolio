import React, { type JSX } from "react";
import { HomeIcon, Moon, Sun } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Dock, DockIcon } from "./components/ui/dock";

// icons from react-icons
import { FaRegEnvelope } from "react-icons/fa";
import { LuNotebook } from "react-icons/lu";
import { GoFileDirectory } from "react-icons/go";
import { GrDocumentText } from "react-icons/gr";

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

// export type IconProps = React.HTMLAttributes<SVGElement>;

const Icons = {
  blogs: (props: IconProps) => <LuNotebook  {...props} />,
};


const DATA = {
  navbar: [
    { href: "/#", icon: HomeIcon, label: "Home" },
    { href: "mailto:sinhapriyanshukumar05@gmail.com", icon: FaRegEnvelope, label: "Contact" },
  ],
  contact: {
    social: {
      Blogs: {
        name: "Blogs",
        url: "https://dev.to/priyanshukumarsinha/",
        icon: Icons.blogs,
      },
        Projects: {
        name: "Projects",
        url: "/#projects",
        icon: GoFileDirectory ,
      },
        Resume: {
        name: "Resume",
        url: "https://priyanshukumarsinha.github.io/priyanshukumarsinha/PriyanshuKumarSinha.pdf",
        icon: GrDocumentText  ,
      },
    },
  },
}

const iconClass = "size-12 rounded-full hover:bg-surface-strong hover:text-current";

// On every page. The mini apps are plain HTML and have the same dock in public/mini-apps/dock.js
export default function DockElement(): JSX.Element {
  return (
    <TooltipProvider>
      {/* The page fades out behind the dock */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-48 bg-gradient-to-t from-background via-background/30 to-transparent" />
      <nav aria-label="Main" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center">
      <Dock 
      className="pointer-events-auto mx-0 mt-0 rounded-full bg-dock px-2 sm:px-4 py-2 gap-1 sm:gap-2 shadow-lg border border-border"
      direction="middle">
        {DATA.navbar.map((item) => (
          <DockIcon 
          className = "text-foreground "
          key={item.label}>
            <Tooltip>
              <TooltipTrigger asChild>
                {/* Use <a> for plain React. If using react-router, replace with <RouterLink to={item.href}> */}
                <a
                  href={item.href}
                  aria-label={item.label}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    iconClass,
                  )}
                >
                  <item.icon className="size-4" />
                </a>
              </TooltipTrigger>
              <TooltipContent>
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}

        <Separator orientation="vertical" className="h-full bg-border" />

        {Object.entries(DATA.contact.social).map(([name, social]) => (
          <DockIcon 
          className = "text-foreground"
          key={name}>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={social.url}
                  aria-label={social.name}
                  // open external links safely
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    iconClass,
                  )}
                >
                  <social.icon className="size-4" />
                </a>
              </TooltipTrigger>
              <TooltipContent>
                <p>{name}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}

        <Separator orientation="vertical" className="h-full bg-border" />

        <DockIcon className="text-foreground">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label="Switch between light and dark"
                onClick={(event) => window.switchTheme(event.currentTarget)}
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }), iconClass, "relative cursor-pointer")}
              >
                {/* Both are here, and the theme decides which one shows */}
                <Sun className="absolute size-4 scale-0 -rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0" />
                <Moon className="size-4 transition-transform duration-300 dark:scale-0 dark:rotate-90" />
              </button>
            </TooltipTrigger>
            <TooltipContent>
              <p><span className="dark:hidden">Dark</span><span className="hidden dark:inline">Light</span></p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>
      </Dock>
      </nav>
    </TooltipProvider>
  );
}
