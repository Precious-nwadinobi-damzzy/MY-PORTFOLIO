export default function NavRoutes({pass, className}) {
  return <p className={`section-eyebrow select-none ${className ?? ""}`}>{pass}</p>;
}
