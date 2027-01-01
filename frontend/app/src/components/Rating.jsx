import React, { useId } from "react";

function StarIcon({ fillPercent }) {
  const gradId = useId();

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ marginRight: "2px", flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={gradId}>
          <stop offset={`${fillPercent * 100}%`} stopColor="#f59e0b" />
          <stop offset={`${fillPercent * 100}%`} stopColor="#d1d5db" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
      />
    </svg>
  );
}

function Rating({ value = 0, text = "" }) {
  const numericValue = Math.max(0, Math.min(5, Number(value) || 0));

  return (
    <div className="d-flex align-items-center flex-wrap gap-1 rating-row">
      <div
        className="d-flex align-items-center"
        aria-label={`Rated ${numericValue} out of 5`}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const fill = Math.max(0, Math.min(1, numericValue - (star - 1)));
          return <StarIcon key={star} fillPercent={fill} />;
        })}
      </div>
      {text && <span className="text-muted small ms-1">{text}</span>}
    </div>
  );
}

export default Rating;
