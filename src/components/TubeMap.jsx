import React from 'react';

const TubeMap = ({ highlightedAnswer, isCorrect, showHighlight }) => {
  const lineColors = {
    'Bakerloo': '#B36305',
    'Central': '#DC241F',
    'Circle': '#FFD300',
    'District': '#007D32',
    'Hammersmith & City': '#F3A9BB',
    'Jubilee': '#A0A5A9',
    'Metropolitan': '#9B0056',
    'Northern': '#000000',
    'Piccadilly': '#003688',
    'Victoria': '#0098D4',
    'Waterloo & City': '#95CDBA',
    'Elizabeth': '#6950A1',
    'DLR': '#00A4A7',
    'Overground': '#EE7C0E',
  };

  // Each station listed only once with primary line color
  const stations = {
    // Northern Line stations
    'High Barnet': { x: 285, y: 30, line: 'Northern' },
    'Archway': { x: 285, y: 90, line: 'Northern' },
    'Tufnell Park': { x: 285, y: 110, line: 'Northern' },
    'Kentish Town': { x: 285, y: 130, line: 'Northern' },
    'Camden Town': { x: 285, y: 160, line: 'Northern' },
    'Mornington Crescent': { x: 285, y: 180, line: 'Northern' },
    'Euston': { x: 285, y: 200, line: 'Northern' },
    'Warren Street': { x: 285, y: 225, line: 'Northern' },
    'Goodge Street': { x: 285, y: 250, line: 'Northern' },
    'Tottenham Court Road': { x: 285, y: 275, line: 'Northern' },
    'Leicester Square': { x: 285, y: 300, line: 'Northern' },
    'Charing Cross': { x: 285, y: 330, line: 'Northern' },
    'Embankment': { x: 285, y: 355, line: 'Northern' },
    'Waterloo': { x: 310, y: 380, line: 'Northern' },
    'Kennington': { x: 310, y: 420, line: 'Northern' },
    'Elephant & Castle': { x: 350, y: 420, line: 'Northern' },
    'Oval': { x: 310, y: 450, line: 'Northern' },
    'Stockwell': { x: 310, y: 475, line: 'Northern' },
    'Clapham North': { x: 285, y: 500, line: 'Northern' },
    'Clapham Common': { x: 260, y: 520, line: 'Northern' },
    'Clapham South': { x: 235, y: 540, line: 'Northern' },
    'Balham': { x: 210, y: 560, line: 'Northern' },
    'Tooting Bec': { x: 185, y: 580, line: 'Northern' },
    'Tooting Broadway': { x: 160, y: 600, line: 'Northern' },
    'Morden': { x: 135, y: 640, line: 'Northern' },
    'Angel': { x: 340, y: 180, line: 'Northern' },
    'Old Street': { x: 370, y: 200, line: 'Northern' },
    'Moorgate': { x: 400, y: 225, line: 'Northern' },
    'Bank': { x: 420, y: 280, line: 'Northern' },
    'London Bridge': { x: 440, y: 340, line: 'Northern' },
    'Borough': { x: 420, y: 380, line: 'Northern' },
    'Hampstead': { x: 250, y: 130, line: 'Northern' },
    'Golders Green': { x: 260, y: 110, line: 'Northern' },
    
    // Victoria Line
    'Walthamstow Central': { x: 420, y: 50, line: 'Victoria' },
    'Blackhorse Road': { x: 400, y: 80, line: 'Victoria' },
    'Tottenham Hale': { x: 380, y: 100, line: 'Victoria' },
    'Seven Sisters': { x: 360, y: 120, line: 'Victoria' },
    'Finsbury Park': { x: 330, y: 140, line: 'Victoria' },
    'Highbury & Islington': { x: 340, y: 160, line: 'Victoria' },
    "King's Cross St. Pancras": { x: 305, y: 195, line: 'Victoria' },
    'Victoria': { x: 230, y: 360, line: 'Victoria' },
    'Pimlico': { x: 230, y: 390, line: 'Victoria' },
    'Vauxhall': { x: 260, y: 420, line: 'Victoria' },
    'Brixton': { x: 285, y: 480, line: 'Victoria' },
    'Oxford Circus': { x: 270, y: 260, line: 'Victoria' },
    'Green Park': { x: 250, y: 295, line: 'Victoria' },
    
    // Central Line
    'Ealing Broadway': { x: 40, y: 260, line: 'Central' },
    'West Acton': { x: 70, y: 260, line: 'Central' },
    'North Acton': { x: 100, y: 260, line: 'Central' },
    "Shepherd's Bush": { x: 145, y: 260, line: 'Central' },
    'Holland Park': { x: 165, y: 260, line: 'Central' },
    'Notting Hill Gate': { x: 185, y: 260, line: 'Central' },
    'Queensway': { x: 200, y: 260, line: 'Central' },
    'Lancaster Gate': { x: 215, y: 260, line: 'Central' },
    'Marble Arch': { x: 235, y: 260, line: 'Central' },
    'Bond Street': { x: 255, y: 260, line: 'Central' },
    'Holborn': { x: 320, y: 275, line: 'Central' },
    'Chancery Lane': { x: 350, y: 275, line: 'Central' },
    "St. Paul's": { x: 380, y: 275, line: 'Central' },
    'Liverpool Street': { x: 440, y: 240, line: 'Central' },
    'Bethnal Green': { x: 480, y: 220, line: 'Central' },
    'Mile End': { x: 510, y: 220, line: 'Central' },
    'Stratford': { x: 560, y: 200, line: 'Central' },
    'Epping': { x: 600, y: 120, line: 'Central' },
    
    // Piccadilly Line
    'Heathrow Terminal 5': { x: 20, y: 400, line: 'Piccadilly' },
    'Heathrow Terminals 2 & 3': { x: 20, y: 370, line: 'Piccadilly' },
    'Hatton Cross': { x: 40, y: 350, line: 'Piccadilly' },
    'Hounslow West': { x: 55, y: 335, line: 'Piccadilly' },
    'Acton Town': { x: 110, y: 280, line: 'Piccadilly' },
    'Hammersmith': { x: 140, y: 300, line: 'Piccadilly' },
    "Earl's Court": { x: 170, y: 320, line: 'Piccadilly' },
    'Gloucester Road': { x: 195, y: 310, line: 'Piccadilly' },
    'South Kensington': { x: 200, y: 325, line: 'Piccadilly' },
    'Knightsbridge': { x: 215, y: 310, line: 'Piccadilly' },
    'Hyde Park Corner': { x: 230, y: 300, line: 'Piccadilly' },
    'Piccadilly Circus': { x: 270, y: 295, line: 'Piccadilly' },
    'Covent Garden': { x: 300, y: 290, line: 'Piccadilly' },
    'Russell Square': { x: 310, y: 250, line: 'Piccadilly' },
    'Caledonian Road': { x: 310, y: 165, line: 'Piccadilly' },
    'Holloway Road': { x: 315, y: 140, line: 'Piccadilly' },
    'Arsenal': { x: 330, y: 120, line: 'Piccadilly' },
    'Manor House': { x: 350, y: 110, line: 'Piccadilly' },
    'Turnpike Lane': { x: 370, y: 90, line: 'Piccadilly' },
    'Wood Green': { x: 390, y: 70, line: 'Piccadilly' },
    'Bounds Green': { x: 410, y: 50, line: 'Piccadilly' },
    'Arnos Grove': { x: 430, y: 35, line: 'Piccadilly' },
    'Southgate': { x: 450, y: 25, line: 'Piccadilly' },
    'Cockfosters': { x: 495, y: 20, line: 'Piccadilly' },
    
    // Jubilee Line
    'Stanmore': { x: 180, y: 50, line: 'Jubilee' },
    'Canons Park': { x: 195, y: 70, line: 'Jubilee' },
    'Queensbury': { x: 210, y: 90, line: 'Jubilee' },
    'Kingsbury': { x: 215, y: 110, line: 'Jubilee' },
    'Wembley Park': { x: 200, y: 140, line: 'Jubilee' },
    'Neasden': { x: 195, y: 160, line: 'Jubilee' },
    'Dollis Hill': { x: 195, y: 175, line: 'Jubilee' },
    'Willesden Green': { x: 195, y: 190, line: 'Jubilee' },
    'Kilburn': { x: 200, y: 205, line: 'Jubilee' },
    'West Hampstead': { x: 210, y: 175, line: 'Jubilee' },
    'Finchley Road': { x: 220, y: 190, line: 'Jubilee' },
    'Swiss Cottage': { x: 230, y: 200, line: 'Jubilee' },
    "St. John's Wood": { x: 240, y: 215, line: 'Jubilee' },
    'Baker Street': { x: 250, y: 235, line: 'Jubilee' },
    'Westminster': { x: 270, y: 350, line: 'Jubilee' },
    'Southwark': { x: 330, y: 370, line: 'Jubilee' },
    'Bermondsey': { x: 400, y: 390, line: 'Jubilee' },
    'Canada Water': { x: 450, y: 400, line: 'Jubilee' },
    'Canary Wharf': { x: 500, y: 380, line: 'Jubilee' },
    'North Greenwich': { x: 530, y: 360, line: 'Jubilee' },
    
    // Metropolitan Line
    'Chesham': { x: 100, y: 20, line: 'Metropolitan' },
    'Amersham': { x: 80, y: 50, line: 'Metropolitan' },
    'Chalfont & Latimer': { x: 95, y: 70, line: 'Metropolitan' },
    'Chorleywood': { x: 100, y: 90, line: 'Metropolitan' },
    'Rickmansworth': { x: 105, y: 105, line: 'Metropolitan' },
    'Moor Park': { x: 115, y: 120, line: 'Metropolitan' },
    'Northwood': { x: 125, y: 130, line: 'Metropolitan' },
    'Pinner': { x: 145, y: 150, line: 'Metropolitan' },
    'Harrow-on-the-Hill': { x: 170, y: 175, line: 'Metropolitan' },
    'Uxbridge': { x: 50, y: 180, line: 'Metropolitan' },
    'Ickenham': { x: 70, y: 175, line: 'Metropolitan' },
    'Ruislip': { x: 90, y: 170, line: 'Metropolitan' },
    'Eastcote': { x: 120, y: 170, line: 'Metropolitan' },
    'Rayners Lane': { x: 140, y: 175, line: 'Metropolitan' },
    'Great Portland Street': { x: 270, y: 235, line: 'Metropolitan' },
    'Farringdon': { x: 355, y: 245, line: 'Metropolitan' },
    'Barbican': { x: 380, y: 235, line: 'Metropolitan' },
    'Aldgate': { x: 460, y: 270, line: 'Metropolitan' },
    
    // District Line
    'Richmond': { x: 60, y: 380, line: 'District' },
    'Kew Gardens': { x: 75, y: 360, line: 'District' },
    'Gunnersbury': { x: 90, y: 340, line: 'District' },
    'Turnham Green': { x: 105, y: 320, line: 'District' },
    'Stamford Brook': { x: 120, y: 310, line: 'District' },
    'Ravenscourt Park': { x: 130, y: 305, line: 'District' },
    'Wimbledon': { x: 130, y: 520, line: 'District' },
    'Wimbledon Park': { x: 145, y: 490, line: 'District' },
    'Southfields': { x: 155, y: 470, line: 'District' },
    'East Putney': { x: 160, y: 450, line: 'District' },
    'Putney Bridge': { x: 160, y: 430, line: 'District' },
    'Parsons Green': { x: 160, y: 405, line: 'District' },
    'Fulham Broadway': { x: 160, y: 380, line: 'District' },
    'West Brompton': { x: 165, y: 355, line: 'District' },
    'West Kensington': { x: 155, y: 330, line: 'District' },
    'High Street Kensington': { x: 185, y: 285, line: 'District' },
    'Sloane Square': { x: 215, y: 345, line: 'District' },
    "St. James's Park": { x: 255, y: 360, line: 'District' },
    'Temple': { x: 310, y: 340, line: 'District' },
    'Blackfriars': { x: 340, y: 330, line: 'District' },
    'Mansion House': { x: 370, y: 310, line: 'District' },
    'Cannon Street': { x: 400, y: 300, line: 'District' },
    'Monument': { x: 420, y: 285, line: 'District' },
    'Tower Hill': { x: 470, y: 290, line: 'District' },
    'Aldgate East': { x: 475, y: 260, line: 'District' },
    'Whitechapel': { x: 490, y: 250, line: 'District' },
    'Stepney Green': { x: 505, y: 245, line: 'District' },
    'Bow Road': { x: 530, y: 220, line: 'District' },
    'West Ham': { x: 555, y: 245, line: 'District' },
    'Plaistow': { x: 565, y: 260, line: 'District' },
    'Upton Park': { x: 575, y: 275, line: 'District' },
    'East Ham': { x: 585, y: 290, line: 'District' },
    'Barking': { x: 595, y: 305, line: 'District' },
    'Upminster': { x: 620, y: 350, line: 'District' },
    
    // Bakerloo Line
    'Harrow & Wealdstone': { x: 160, y: 80, line: 'Bakerloo' },
    'Kenton': { x: 170, y: 100, line: 'Bakerloo' },
    'North Wembley': { x: 180, y: 130, line: 'Bakerloo' },
    'Wembley Central': { x: 185, y: 145, line: 'Bakerloo' },
    'Stonebridge Park': { x: 190, y: 160, line: 'Bakerloo' },
    'Harlesden': { x: 190, y: 175, line: 'Bakerloo' },
    'Willesden Junction': { x: 185, y: 190, line: 'Bakerloo' },
    'Kensal Green': { x: 190, y: 210, line: 'Bakerloo' },
    "Queen's Park": { x: 200, y: 225, line: 'Bakerloo' },
    'Kilburn Park': { x: 210, y: 235, line: 'Bakerloo' },
    'Maida Vale': { x: 225, y: 240, line: 'Bakerloo' },
    'Warwick Avenue': { x: 235, y: 250, line: 'Bakerloo' },
    'Paddington': { x: 220, y: 260, line: 'Bakerloo' },
    'Edgware Road': { x: 240, y: 255, line: 'Bakerloo' },
    'Marylebone': { x: 250, y: 250, line: 'Bakerloo' },
    "Regent's Park": { x: 265, y: 245, line: 'Bakerloo' },
    'Lambeth North': { x: 295, y: 400, line: 'Bakerloo' },
    
    // Circle/H&C stations  
    'Bayswater': { x: 195, y: 270, line: 'Circle' },
    
    // Ghost/Closed stations
    'Aldwych': { x: 315, y: 310, line: 'Piccadilly' },
    'Down Street': { x: 235, y: 295, line: 'Piccadilly' },
    'Brompton Road': { x: 205, y: 318, line: 'Piccadilly' },
    'British Museum': { x: 310, y: 270, line: 'Central' },
  };

  // Line paths - simplified schematic representation
  const lines = [
    // Northern Line - High Barnet branch
    { 
      path: 'M 285 30 L 285 160 L 285 225 L 285 300 L 285 355 L 310 380 L 310 475 L 285 500 L 235 540 L 135 640',
      color: lineColors.Northern, 
      name: 'Northern' 
    },
    // Northern Line - Bank branch
    { 
      path: 'M 285 160 L 340 180 L 370 200 L 400 225 L 420 280 L 440 340 L 420 380 L 310 420',
      color: lineColors.Northern, 
      name: 'Northern' 
    },
    // Victoria Line
    { 
      path: 'M 420 50 L 380 100 L 340 160 L 305 195 L 285 225 L 270 260 L 250 295 L 230 360 L 260 420 L 285 480',
      color: lineColors.Victoria, 
      name: 'Victoria' 
    },
    // Central Line
    { 
      path: 'M 40 260 L 185 260 L 270 260 L 320 275 L 380 275 L 420 280 L 440 240 L 510 220 L 560 200 L 600 120',
      color: lineColors.Central, 
      name: 'Central' 
    },
    // Piccadilly Line
    { 
      path: 'M 20 400 L 40 350 L 110 280 L 140 300 L 170 320 L 250 295 L 300 290 L 320 275 L 305 195 L 330 140 L 495 20',
      color: lineColors.Piccadilly, 
      name: 'Piccadilly' 
    },
    // Jubilee Line
    { 
      path: 'M 180 50 L 200 140 L 220 190 L 250 235 L 260 260 L 250 295 L 270 350 L 330 370 L 500 380 L 560 200',
      color: lineColors.Jubilee, 
      name: 'Jubilee' 
    },
    // Metropolitan Line
    { 
      path: 'M 100 20 L 95 70 L 170 175 L 220 190 L 250 235 L 305 195 L 355 245 L 440 240 L 460 270',
      color: lineColors.Metropolitan, 
      name: 'Metropolitan' 
    },
    // Metropolitan Line - Uxbridge branch
    { 
      path: 'M 50 180 L 140 175 L 170 175',
      color: lineColors.Metropolitan, 
      name: 'Metropolitan' 
    },
    // District Line - Richmond branch
    { 
      path: 'M 60 380 L 105 320 L 170 320 L 185 285 L 215 345 L 270 350 L 340 330 L 420 285 L 470 290 L 510 220 L 620 350',
      color: lineColors.District, 
      name: 'District' 
    },
    // District Line - Wimbledon branch
    { 
      path: 'M 130 520 L 160 430 L 170 320',
      color: lineColors.District, 
      name: 'District' 
    },
    // Bakerloo Line
    { 
      path: 'M 160 80 L 190 175 L 220 260 L 250 235 L 270 260 L 270 295 L 285 330 L 310 380 L 350 420',
      color: lineColors.Bakerloo, 
      name: 'Bakerloo' 
    },
    // Circle Line (partial)
    { 
      path: 'M 240 255 L 220 260 L 185 260 L 185 285 L 200 325 L 215 345 L 270 350 L 340 330 L 420 285 L 460 270 L 440 240 L 355 245 L 305 195 L 270 235 L 250 235 L 240 255',
      color: lineColors.Circle, 
      name: 'Circle' 
    },
    // Hammersmith & City
    { 
      path: 'M 140 300 L 185 285 L 220 260 L 250 235 L 305 195 L 355 245 L 440 240 L 490 250',
      color: lineColors['Hammersmith & City'], 
      name: 'Hammersmith & City' 
    },
    // Waterloo & City
    { 
      path: 'M 310 380 L 420 280',
      color: lineColors['Waterloo & City'], 
      name: 'Waterloo & City' 
    },
  ];

  const getHighlightColor = () => {
    if (!showHighlight) return null;
    return isCorrect ? '#22c55e' : '#ef4444';
  };

  const isLineHighlighted = (lineName) => {
    if (!showHighlight) return false;
    return highlightedAnswer === lineName;
  };

  const isStationHighlighted = (stationName) => {
    if (!showHighlight) return false;
    return highlightedAnswer === stationName;
  };

  // Interchange stations (larger dots)
  const interchanges = [
    { x: 250, y: 235, name: 'Baker Street' },
    { x: 270, y: 260, name: 'Oxford Circus' },
    { x: 305, y: 195, name: "King's Cross St. Pancras" },
    { x: 420, y: 280, name: 'Bank' },
    { x: 310, y: 380, name: 'Waterloo' },
    { x: 270, y: 350, name: 'Westminster' },
    { x: 440, y: 240, name: 'Liverpool Street' },
    { x: 170, y: 320, name: "Earl's Court" },
    { x: 220, y: 260, name: 'Paddington' },
    { x: 285, y: 355, name: 'Embankment' },
    { x: 560, y: 200, name: 'Stratford' },
    { x: 250, y: 295, name: 'Green Park' },
    { x: 230, y: 360, name: 'Victoria' },
    { x: 400, y: 225, name: 'Moorgate' },
    { x: 330, y: 140, name: 'Finsbury Park' },
  ];

  const interchangeNames = interchanges.map(i => i.name);

  return (
    <div className="tube-map-container">
      <svg viewBox="0 0 650 680" className="tube-map">
        {/* Background */}
        <rect width="650" height="680" fill="#f5f5f0" />
        
        {/* Thames River - curved path through central London */}
        <path
          d="M 0 390 Q 100 370 200 385 Q 300 400 400 380 Q 500 360 600 390 L 650 385"
          fill="none"
          stroke="#b8d4e8"
          strokeWidth="25"
          opacity="0.7"
        />
        <path
          d="M 0 390 Q 100 370 200 385 Q 300 400 400 380 Q 500 360 600 390 L 650 385"
          fill="none"
          stroke="#a0c8e0"
          strokeWidth="15"
          opacity="0.5"
        />

        {/* Grid lines for reference (subtle) */}
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e8e8e8" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="650" height="680" fill="url(#grid)" opacity="0.5" />

        {/* Lines */}
        {lines.map((line, index) => (
          <path
            key={index}
            d={line.path}
            fill="none"
            stroke={isLineHighlighted(line.name) ? getHighlightColor() : line.color}
            strokeWidth={isLineHighlighted(line.name) ? 8 : 5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={isLineHighlighted(line.name) ? 'highlighted-line' : ''}
          />
        ))}

        {/* Interchange markers - white circles where lines meet */}
        {interchanges.map((interchange, i) => {
          const highlighted = isStationHighlighted(interchange.name);
          return (
            <g key={`interchange-${i}`}>
              <circle
                cx={interchange.x}
                cy={interchange.y}
                r={highlighted ? 12 : 8}
                fill={highlighted ? getHighlightColor() : '#ffffff'}
                stroke={highlighted ? getHighlightColor() : '#333333'}
                strokeWidth={highlighted ? 3 : 2}
              />
              {highlighted && (
                <>
                  <circle
                    cx={interchange.x}
                    cy={interchange.y}
                    r={16}
                    fill="none"
                    stroke={getHighlightColor()}
                    strokeWidth={3}
                    className="pulse-ring"
                  />
                  <rect
                    x={interchange.x - 60}
                    y={interchange.y - 32}
                    width={120}
                    height={20}
                    rx={4}
                    fill={getHighlightColor()}
                  />
                  <text
                    x={interchange.x}
                    y={interchange.y - 18}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {interchange.name.length > 18 ? interchange.name.substring(0, 18) + '...' : interchange.name}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* Station dots (non-interchange) */}
        {Object.entries(stations).map(([name, data]) => {
          const highlighted = isStationHighlighted(name);
          const isInterchange = interchangeNames.includes(name);
          
          if (isInterchange) return null; // Already rendered above
          
          return (
            <g key={name} className={highlighted ? 'highlighted-station' : ''}>
              <circle
                cx={data.x}
                cy={data.y}
                r={highlighted ? 10 : 4}
                fill={highlighted ? getHighlightColor() : '#ffffff'}
                stroke={highlighted ? getHighlightColor() : lineColors[data.line] || '#333'}
                strokeWidth={highlighted ? 3 : 1.5}
              />
              {highlighted && (
                <>
                  <circle
                    cx={data.x}
                    cy={data.y}
                    r={14}
                    fill="none"
                    stroke={getHighlightColor()}
                    strokeWidth={3}
                    className="pulse-ring"
                  />
                  <rect
                    x={data.x - 55}
                    y={data.y - 30}
                    width={110}
                    height={20}
                    rx={4}
                    fill={getHighlightColor()}
                  />
                  <text
                    x={data.x}
                    y={data.y - 16}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {name.length > 16 ? name.substring(0, 16) + '...' : name}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* TfL Roundel decoration */}
        <g transform="translate(590, 640)">
          <circle cx="0" cy="0" r="22" fill="#DC241F" />
          <rect x="-28" y="-7" width="56" height="14" fill="#003688" />
          <circle cx="0" cy="0" r="14" fill="#ffffff" />
        </g>

        {/* Legend */}
        <g transform="translate(15, 620)">
          <text x="0" y="0" fontSize="10" fill="#666" fontWeight="bold">TUBE MAP</text>
          <text x="0" y="14" fontSize="8" fill="#999">Simplified schematic</text>
        </g>
      </svg>
    </div>
  );
};

export default TubeMap;
