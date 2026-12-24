import Logo from "./Logo";

// First-load screen. Pure CSS: it fades out by itself, so it can never get stuck.
export default function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      <Logo size={76} className="splash-logo" />
      <p className="font-display text-3xl font-bold text-white">
        Fit<span className="text-lime">Log</span>
      </p>
      <div className="splash-bar">
        <span />
      </div>
    </div>
  );
}
