/**
 * Reusable Card container
 */
export function Card({ children, className = "", padding = "normal" }) {
  return (
    <div className={`card card--${padding} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div className="card-header">
      <div>
        {title && <h3 className="card-title">{title}</h3>}
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
      </div>
      {action && <div className="card-action">{action}</div>}
    </div>
  );
}

