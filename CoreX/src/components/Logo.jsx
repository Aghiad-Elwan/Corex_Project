import logo from "../assets/coreX.svg";

const Logo = () => (
  <div className="flex items-center gap-3 select-none">
    <img
      src={logo}
      alt="CoreX Logo"
      className="w-12 h-12 md:w-14 md:h-14"
    />
    <span className="font-display font-bold text-2xl tracking-widest text-white">
      <span className="text-accent"></span>
    </span>
  </div>
);

export default Logo;
