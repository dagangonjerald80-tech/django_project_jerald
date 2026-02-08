"use client"

export function ErdDiagram() {
  return (
    <div className="rounded-lg border bg-card p-6">
      <h3 className="mb-4 text-sm font-semibold text-foreground">
        Entity Relationship Diagram
      </h3>
      <svg
        viewBox="0 0 800 260"
        className="w-full"
        aria-label="ERD showing Doctor, Appointment, and Patient entities with their relationships"
        role="img"
      >
        {/* Doctor Entity */}
        <rect
          x="20"
          y="30"
          width="220"
          height="200"
          rx="8"
          fill="#F0FDFA"
          stroke="#0D9488"
          strokeWidth="2"
        />
        <rect
          x="20"
          y="30"
          width="220"
          height="40"
          rx="8"
          fill="#0D9488"
        />
        <rect x="20" y="62" width="220" height="8" fill="#0D9488" />
        <text
          x="130"
          y="56"
          textAnchor="middle"
          fill="#F0FDFA"
          fontSize="15"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          Doctor
        </text>
        {[
          { label: "id", type: "PK", y: 92 },
          { label: "first_name", type: "", y: 114 },
          { label: "last_name", type: "", y: 136 },
          { label: "specialization", type: "", y: 158 },
          { label: "email", type: "", y: 180 },
          { label: "phone", type: "", y: 202 },
        ].map((field) => (
          <g key={field.label}>
            {field.type === "PK" && (
              <text
                x="36"
                y={field.y}
                fill="#0D9488"
                fontSize="10"
                fontWeight="bold"
                fontFamily="system-ui, sans-serif"
              >
                PK
              </text>
            )}
            <text
              x={field.type ? 60 : 36}
              y={field.y}
              fill="#1E293B"
              fontSize="12"
              fontFamily="system-ui, sans-serif"
              fontWeight={field.type ? "bold" : "normal"}
            >
              {field.label}
            </text>
          </g>
        ))}

        {/* Appointment Entity */}
        <rect
          x="310"
          y="30"
          width="200"
          height="200"
          rx="8"
          fill="#F0FDFA"
          stroke="#0D9488"
          strokeWidth="2"
        />
        <rect
          x="310"
          y="30"
          width="200"
          height="40"
          rx="8"
          fill="#0D9488"
        />
        <rect x="310" y="62" width="200" height="8" fill="#0D9488" />
        <text
          x="410"
          y="56"
          textAnchor="middle"
          fill="#F0FDFA"
          fontSize="15"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          Appointment
        </text>
        {[
          { label: "id", type: "PK", y: 92 },
          { label: "doctor_id", type: "FK", y: 114 },
          { label: "patient_id", type: "FK", y: 136 },
          { label: "date", type: "", y: 158 },
          { label: "time", type: "", y: 180 },
          { label: "status", type: "", y: 202 },
        ].map((field) => (
          <g key={field.label}>
            {field.type && (
              <text
                x="326"
                y={field.y}
                fill={field.type === "PK" ? "#0D9488" : "#B45309"}
                fontSize="10"
                fontWeight="bold"
                fontFamily="system-ui, sans-serif"
              >
                {field.type}
              </text>
            )}
            <text
              x={field.type ? 348 : 326}
              y={field.y}
              fill="#1E293B"
              fontSize="12"
              fontFamily="system-ui, sans-serif"
              fontWeight={field.type ? "bold" : "normal"}
            >
              {field.label}
            </text>
          </g>
        ))}

        {/* Patient Entity */}
        <rect
          x="580"
          y="30"
          width="200"
          height="200"
          rx="8"
          fill="#F0FDFA"
          stroke="#0D9488"
          strokeWidth="2"
        />
        <rect
          x="580"
          y="30"
          width="200"
          height="40"
          rx="8"
          fill="#0D9488"
        />
        <rect x="580" y="62" width="200" height="8" fill="#0D9488" />
        <text
          x="680"
          y="56"
          textAnchor="middle"
          fill="#F0FDFA"
          fontSize="15"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          Patient
        </text>
        {[
          { label: "id", type: "PK", y: 92 },
          { label: "first_name", type: "", y: 114 },
          { label: "last_name", type: "", y: 136 },
          { label: "date_of_birth", type: "", y: 158 },
          { label: "email", type: "", y: 180 },
          { label: "phone", type: "", y: 202 },
        ].map((field) => (
          <g key={field.label}>
            {field.type === "PK" && (
              <text
                x="596"
                y={field.y}
                fill="#0D9488"
                fontSize="10"
                fontWeight="bold"
                fontFamily="system-ui, sans-serif"
              >
                PK
              </text>
            )}
            <text
              x={field.type ? 618 : 596}
              y={field.y}
              fill="#1E293B"
              fontSize="12"
              fontFamily="system-ui, sans-serif"
              fontWeight={field.type ? "bold" : "normal"}
            >
              {field.label}
            </text>
          </g>
        ))}

        {/* Relationship lines */}
        {/* Doctor 1 --< Appointment */}
        <line
          x1="240"
          y1="130"
          x2="310"
          y2="130"
          stroke="#0D9488"
          strokeWidth="2"
        />
        {/* 1-side marker at Doctor */}
        <line
          x1="248"
          y1="120"
          x2="248"
          y2="140"
          stroke="#0D9488"
          strokeWidth="2"
        />
        {/* Many-side crow's foot at Appointment */}
        <line
          x1="302"
          y1="120"
          x2="310"
          y2="130"
          stroke="#0D9488"
          strokeWidth="2"
        />
        <line
          x1="302"
          y1="140"
          x2="310"
          y2="130"
          stroke="#0D9488"
          strokeWidth="2"
        />
        <line
          x1="302"
          y1="130"
          x2="310"
          y2="130"
          stroke="#0D9488"
          strokeWidth="2"
        />

        {/* Appointment >-- 1 Patient */}
        <line
          x1="510"
          y1="130"
          x2="580"
          y2="130"
          stroke="#0D9488"
          strokeWidth="2"
        />
        {/* Many-side crow's foot at Appointment */}
        <line
          x1="518"
          y1="120"
          x2="510"
          y2="130"
          stroke="#0D9488"
          strokeWidth="2"
        />
        <line
          x1="518"
          y1="140"
          x2="510"
          y2="130"
          stroke="#0D9488"
          strokeWidth="2"
        />
        <line
          x1="518"
          y1="130"
          x2="510"
          y2="130"
          stroke="#0D9488"
          strokeWidth="2"
        />
        {/* 1-side marker at Patient */}
        <line
          x1="572"
          y1="120"
          x2="572"
          y2="140"
          stroke="#0D9488"
          strokeWidth="2"
        />

        {/* Labels */}
        <text
          x="275"
          y="118"
          textAnchor="middle"
          fill="#64748B"
          fontSize="10"
          fontFamily="system-ui, sans-serif"
        >
          1 : N
        </text>
        <text
          x="545"
          y="118"
          textAnchor="middle"
          fill="#64748B"
          fontSize="10"
          fontFamily="system-ui, sans-serif"
        >
          N : 1
        </text>
      </svg>
    </div>
  )
}
