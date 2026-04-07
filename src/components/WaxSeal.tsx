export function WaxSeal() {
  return (
    <svg viewBox="0 0 100 100" className="w-20 h-20" aria-label="Official seal">
      {/* Outer wax */}
      <circle cx="50" cy="50" r="46" fill="#8b0000" />
      {/* Wax drip effects */}
      <circle cx="50" cy="50" r="46" fill="url(#sealGrad)" />
      {/* Inner circle */}
      <circle cx="50" cy="50" r="36" fill="none" stroke="#c9a227" strokeWidth="2" />
      {/* Star of David */}
      <polygon
        points="50,18 57,33 73,33 61,43 65,59 50,49 35,59 39,43 27,33 43,33"
        fill="none"
        stroke="#c9a227"
        strokeWidth="1.5"
      />
      {/* Hebrew-like letters (decorative) */}
      <text
        x="50"
        y="56"
        textAnchor="middle"
        fill="#c9a227"
        fontSize="12"
        fontFamily="serif"
        fontWeight="bold"
      >
        פסק
      </text>
      <defs>
        <radialGradient id="sealGrad" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#c40000" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.3" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function QRCode() {
  // Fake QR code using SVG rectangles
  const cells = [
    [1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,1,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0,1,0,1],
    [0,1,0,1,1,0,0,1,0,1,0,0,1,0,1,1,0,1,0],
    [1,1,0,0,1,1,1,0,1,0,1,0,1,1,0,1,0,0,1],
    [0,0,0,1,0,0,0,1,0,1,0,1,0,0,1,0,1,0,0],
    [1,1,1,1,1,1,1,0,0,0,1,1,1,0,1,0,1,1,0],
    [1,0,0,0,0,0,1,1,1,0,0,1,0,0,0,1,0,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,0,1,1,1,0,1,1,0],
    [1,0,1,1,1,0,1,1,1,1,0,1,0,0,0,1,0,1,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1,0,0],
    [1,0,0,0,0,0,1,0,0,1,0,0,0,1,0,1,1,0,1],
    [1,1,1,1,1,1,1,1,0,0,1,1,0,0,1,0,0,1,1],
  ];
  const size = 3;
  return (
    <svg viewBox={`0 0 ${19 * size + 8} ${19 * size + 8}`} className="w-16 h-16" aria-label="Verify psak QR code">
      <rect width={19 * size + 8} height={19 * size + 8} fill="white" />
      {cells.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`${r}-${c}`}
              x={c * size + 4}
              y={r * size + 4}
              width={size}
              height={size}
              fill="black"
            />
          ) : null
        )
      )}
    </svg>
  );
}
