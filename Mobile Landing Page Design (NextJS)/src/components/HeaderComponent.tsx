import svgPaths from "../imports/svg-kn4lvj3pgw";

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

export function HeaderComponent() {
  return (
    <header className="header-primary sticky-top shadow-lg">
      <div className="container-fluid px-3 px-lg-4 py-2 py-lg-3">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <AxisLogo />
          </div>
          <button className="btn btn-light btn-sm button-3d shadow">
            <i className="bi bi-box-arrow-in-right me-2"></i>
            <span>Login</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export { AxisLogo };
