export default function AboutHeading({ children, ghost }) {
  return (
    <div className="about-heading">
      {ghost && <span className="about-heading-ghost" aria-hidden="true">{ghost}</span>}
      <svg width="35" height="10" viewBox="0 0 35 10" aria-hidden="true">
        <path d="M15.11 0h-4.98L.95 9.06h4.99zM24.74 0h-4.98l-9.18 9.06h4.99zM34.37 0h-4.99l-9.16 9.06h4.98z" fill="#FF4D24" />
      </svg>
      <h2 className="about-title">{children}</h2>
    </div>
  );
}
