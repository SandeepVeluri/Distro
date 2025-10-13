import svgPaths from "../imports/svg-kn4lvj3pgw";
import { Button } from "./ui/button";
import { LogIn } from "lucide-react";

function AxisLogo({ className = "h-8" }: { className?: string }) {
  return (
    <svg className={`${className} w-auto`} fill="none" viewBox="0 0 258 42" preserveAspectRatio="xMidYMid meet">
      <g clipPath="url(#clip0_1_122)">
        <g>
          <path clipRule="evenodd" d={svgPaths.p27d57ec0} fill="white" fillRule="evenodd" />
          <path clipRule="evenodd" d={svgPaths.p5ec4b80} fill="white" fillRule="evenodd" />
        </g>
        <path clipRule="evenodd" d={svgPaths.p3c4ddf80} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p4322180} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p1a664280} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p3cd3c980} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p2a10d200} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.pff5e8b1} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p34923b00} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p1c01c100} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p342fc200} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p3936ff00} fill="white" fillRule="evenodd" />
        <path clipRule="evenodd" d={svgPaths.p1a5a0680} fill="white" fillRule="evenodd" />
      </g>
      <defs>
        <clipPath id="clip0_1_122">
          <rect fill="white" height="42" width="258" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function Header() {
  return (
    <header className="bg-primary sticky top-0 z-50 shadow-lg backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 lg:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <AxisLogo />
          </div>
          
          {/* Login Button */}
          <Button 
            variant="secondary" 
            size="sm"
            className="bg-white text-primary hover:bg-white/90 button-3d shadow-md lg:px-6 lg:py-5"
          >
            <LogIn className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
            <span className="text-sm lg:text-base">Login</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

export { AxisLogo };
