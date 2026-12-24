export function FloorPlanDiagram({
  slug,
  title,
  caption,
  areaLabel,
}: {
  slug: "compact-city-apartment" | "coastal-house" | "small-cafe";
  title: string;
  caption: string;
  areaLabel: string;
}) {
  return (
    <figure className="border border-hairline bg-plaster/40 p-6 md:p-10">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-4">
        <h3 className="font-display text-2xl text-ink">{title}</h3>
        <span className="text-xs text-olive-text">{areaLabel}</span>
      </div>

      {slug === "compact-city-apartment" && (
        <svg
          role="img"
          aria-label="Schematic floor plan of the 54 square metre Compact City Apartment showing the smoked-oak storage spine along the north wall and daylight entering from the south-east courtyard windows"
          viewBox="0 0 840 420"
          className="h-auto w-full"
        >
          <rect
            x="30"
            y="36"
            width="780"
            height="330"
            fill="#F4F1EA"
            stroke="#181816"
            strokeWidth="2.5"
          />
          <rect
            x="30"
            y="36"
            width="540"
            height="46"
            fill="#6B5644"
            fillOpacity="0.22"
            stroke="#6B5644"
            strokeWidth="1.5"
          />
          <text
            x="300"
            y="64"
            textAnchor="middle"
            fontSize="12"
            letterSpacing="1.2"
            fill="#181816"
          >
            7.4 M SMOKED-OAK STORAGE SPINE (WARDROBE · PANTRY · LAUNDRY)
          </text>
          <rect
            x="570"
            y="36"
            width="240"
            height="140"
            fill="#B88B74"
            fillOpacity="0.16"
            stroke="#181816"
            strokeWidth="1.5"
          />
          <text x="690" y="102" textAnchor="middle" fontSize="14" fill="#181816">
            04. Bath &amp; Threshold
          </text>
          <text x="690" y="122" textAnchor="middle" fontSize="11" fill="#5C5A52">
            Tadelakt Clay · Clerestory
          </text>
          <rect
            x="550"
            y="176"
            width="260"
            height="190"
            fill="#EAE5DB"
            stroke="#181816"
            strokeWidth="1.5"
          />
          <text x="680" y="268" textAnchor="middle" fontSize="14" fill="#181816">
            03. Sleeping Niche
          </text>
          <text x="680" y="288" textAnchor="middle" fontSize="11" fill="#5C5A52">
            Acoustic Pocket Panel
          </text>
          <rect
            x="310"
            y="82"
            width="240"
            height="284"
            fill="none"
            stroke="#5D6352"
            strokeDasharray="5 4"
            strokeWidth="1.2"
          />
          <text x="430" y="220" textAnchor="middle" fontSize="14" fill="#181816">
            02. Galley Kitchen
          </text>
          <text x="430" y="240" textAnchor="middle" fontSize="11" fill="#464C3D">
            Olive Lacquer &amp; Travertine
          </text>
          <text x="170" y="210" textAnchor="middle" fontSize="15" fill="#181816">
            01. Living &amp; Reading
          </text>
          <text x="170" y="232" textAnchor="middle" fontSize="11" fill="#5C5A52">
            Limewash Walls · Oak Sill
          </text>
          <line
            x1="85"
            y1="366"
            x2="175"
            y2="366"
            stroke="#464C3D"
            strokeWidth="6"
          />
          <line
            x1="225"
            y1="366"
            x2="315"
            y2="366"
            stroke="#464C3D"
            strokeWidth="6"
          />
          <path
            d="M 130 350 L 130 270 M 270 350 L 380 265"
            stroke="#8C5A42"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text x="200" y="396" textAnchor="middle" fontSize="12" fill="#8C5A42">
            ↑ SOUTH-EAST COURTYARD DAYLIGHT BORROWED THROUGH TRANSOM
          </text>
        </svg>
      )}

      {slug === "coastal-house" && (
        <svg
          role="img"
          aria-label="Schematic floor plan of the 142 square metre Coastal House showing the central honed basalt hearth anchoring the sea room, timber kitchen, and sheltered sleeping wing"
          viewBox="0 0 840 420"
          className="h-auto w-full"
        >
          <rect
            x="30"
            y="40"
            width="780"
            height="320"
            fill="#F4F1EA"
            stroke="#181816"
            strokeWidth="2.5"
          />
          {/* Seaward glazing */}
          <line
            x1="60"
            y1="40"
            x2="520"
            y2="40"
            stroke="#464C3D"
            strokeWidth="6"
          />
          <text x="290" y="24" textAnchor="middle" fontSize="11" fill="#464C3D">
            FLOOR-TO-CEILING TIMBER GLAZING · NORTH SEA HORIZON
          </text>
          {/* Basalt Hearth Core */}
          <rect
            x="290"
            y="145"
            width="170"
            height="42"
            fill="#2B2C2A"
            fillOpacity="0.88"
          />
          <text x="375" y="170" textAnchor="middle" fontSize="11" fill="#F4F1EA">
            4.0 M BASALT HEARTH CORE
          </text>
          {/* Sea Room */}
          <text x="200" y="110" textAnchor="middle" fontSize="15" fill="#181816">
            01. Hearth &amp; Sea Room
          </text>
          <text x="200" y="130" textAnchor="middle" fontSize="11" fill="#5C5A52">
            Douglas Fir Soffits · Salted Limewash
          </text>
          {/* Timber Kitchen */}
          <rect
            x="30"
            y="215"
            width="310"
            height="145"
            fill="#C5B097"
            fillOpacity="0.2"
            stroke="#181816"
            strokeWidth="1.2"
          />
          <text x="185" y="285" textAnchor="middle" fontSize="14" fill="#181816">
            02. Timber Kitchen &amp; Larder
          </text>
          <text x="185" y="305" textAnchor="middle" fontSize="11" fill="#5C5A52">
            Limestone Counter · Sheltered Light
          </text>
          {/* Sleeping Wing */}
          <rect
            x="540"
            y="40"
            width="270"
            height="320"
            fill="#EAE5DB"
            stroke="#181816"
            strokeWidth="1.5"
          />
          <text x="675" y="195" textAnchor="middle" fontSize="14" fill="#181816">
            Leeward Sleeping Wing
          </text>
          <text x="675" y="215" textAnchor="middle" fontSize="11" fill="#5C5A52">
            2 Bedrooms · Storm Porch
          </text>
        </svg>
      )}

      {slug === "small-cafe" && (
        <svg
          role="img"
          aria-label="Schematic floor plan of the 38 square metre Small Café showing the monolithic clay espresso bar along the back wall, olive banquette seating, and street window counter"
          viewBox="0 0 840 420"
          className="h-auto w-full"
        >
          <rect
            x="90"
            y="46"
            width="660"
            height="310"
            fill="#F4F1EA"
            stroke="#181816"
            strokeWidth="2.5"
          />
          {/* Clay Espresso Bar */}
          <rect
            x="130"
            y="78"
            width="380"
            height="72"
            fill="#B88B74"
            fillOpacity="0.28"
            stroke="#8C5A42"
            strokeWidth="1.5"
          />
          <text x="320" y="118" textAnchor="middle" fontSize="13" fill="#181816">
            01. MONOLITHIC CLAY ESPRESSO BAR
          </text>
          {/* Olive Banquette */}
          <rect
            x="530"
            y="78"
            width="190"
            height="200"
            fill="#5D6352"
            fillOpacity="0.18"
            stroke="#464C3D"
            strokeWidth="1.5"
          />
          <text x="625" y="175" textAnchor="middle" fontSize="13" fill="#181816">
            02. Olive Banquette
          </text>
          <text x="625" y="195" textAnchor="middle" fontSize="11" fill="#464C3D">
            Smoked-Oak Tables
          </text>
          {/* Window Bar */}
          <rect
            x="130"
            y="314"
            width="340"
            height="42"
            fill="#6B5644"
            fillOpacity="0.22"
            stroke="#6B5644"
            strokeWidth="1.2"
          />
          <text x="300" y="340" textAnchor="middle" fontSize="12" fill="#181816">
            03. STREET WINDOW BAR (36 CM OAK LEDGE)
          </text>
          <line
            x1="130"
            y1="356"
            x2="470"
            y2="356"
            stroke="#464C3D"
            strokeWidth="6"
          />
          <text x="420" y="388" textAnchor="middle" fontSize="11" fill="#5C5A52">
            VESTERBRO STREET GLAZING · MORNING SUNLIGHT
          </text>
        </svg>
      )}

      <figcaption className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
