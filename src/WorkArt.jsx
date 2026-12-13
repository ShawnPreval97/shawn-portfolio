// Editorial illustrations, independent of campaign data.
function Ribbon({start, end, depth, ink, bend = 0}) {
  return Array.from({length: depth}, (_, i) => {
    const a = start + i * 4, b = end + i * 4;
    return <path key={i} stroke={ink} strokeWidth="1.7" fill="none"
      d={`M-5 ${a} H65 C188 ${a} 156 ${160+bend+i*2.2} 251 ${160+bend+i*2.2} S346 ${b} 460 ${b} H530`}/>;
  });
}

// Survey figures are from the articles linked alongside each chart.
function ResearchChart({ workflow }) {
  const ink = "#183947", accent = "#b43c20";
  const motivations = [
    ["Operational efficiency", 59],
    ["Customer experience", 54],
    ["Task automation", 47],
  ];
  const adoption = [
    ["Gen Z", 72], ["Millennials", 62], ["Gen X", 44], ["59–68", 26], ["69–77", 20],
  ];
  const title = workflow ? "Why companies adopt AI" : "Who had tried generative AI?";
  const caption = workflow ? "2024 AI readiness survey · 454 respondents" : "2023 consumer survey · By generation or age";
  const labels = (workflow ? motivations : adoption).map(([k,v]) => k + " " + v + "%").join(", ");
  return <svg className="work-art" viewBox="0 0 520 320" role="img"
    aria-label={title + ". " + caption + ". " + labels} fill={ink} fontFamily="DM, sans-serif">
    <rect width="520" height="320" fill={workflow ? "#f5e6d6" : "#dce9eb"}/>
    <text x="28" y="49" fontFamily="Newsreader, Georgia, serif" fontWeight="550" fontSize="31">{title}</text>
    <text x="28" y="77" fontSize="17">{caption}</text>
    {workflow ? motivations.map(([label,value],i) =>
      <g key={label} transform={`translate(28 ${116 + i*68})`}>
        <text fontSize="19" fontWeight="550" y="9">{label}</text>
        <text fontSize="23" fontWeight="700" y="9" x="464" textAnchor="end">{value}%</text>
        <rect y="21" width="464" height="16" fill="#e0d2c1"/>
        <rect y="21" width={464*value/100} height="16" fill={i===0 ? accent : ink}/>
      </g>
    ) : <>
      <path d="M25 261H495" stroke={ink} strokeWidth="1.4"/>
      {adoption.map(([label,value],i) =>
        <g key={label} transform={`translate(${72 + 94*i} 261)`}>
          <rect x="-26" y={-value*1.82} width="52" height={value*1.82} fill={i===0 ? accent : ink}/>
          <text textAnchor="middle" fontSize="21" fontWeight="700" y={-value*1.82-10}>{value}%</text>
          <text textAnchor="middle" fontSize="17" fontWeight="550" y="28">{label}</text>
        </g>
      )}
    </>}
  </svg>;
}

export default function WorkArt({kind}) {
  if (kind === "ai-everywhere") {
    const heights = [12,26,48,34,18,46,83,59,102,74,33,48,20,12,26,54,38,64,94,52,28,44,22,14,37,75,112,86,54,32,46,18,28,52,67,34,21,12];
    return <svg className="work-art" viewBox="0 0 520 320" aria-hidden="true" fontFamily="DM,sans-serif" fill="#183947">
      <rect width="520" height="320" fill="#f5e6d6"/>
      <text x="28" y="47" fontSize="18" letterSpacing="2">THE KEY POINT PODCAST</text>
      <circle cx="60" cy="161" r="33" fill="#b43c20"/>
      <path d="M52 146L75 161L52 176Z" fill="white"/>
      {heights.map((h,i) => <rect key={i} x={111+i*10} y={161-h/2} width="5" height={h} rx="2.5"/>)}
      <text x="28" y="281" fontSize="41" fontFamily="Newsreader,Georgia,serif">AI Everywhere</text>
    </svg>;
  }
  if (kind === "ai-workflows" || kind === "consumer-ai") {
    return <ResearchChart workflow={kind === "ai-workflows"} />;
  }
  const red="#bd4325", navy="#183947", cream="#fdf9ef";
  return <svg className={'work-art '+kind} aria-hidden="true" viewBox="0 0 520 320">
    {kind === "readers" && <>
      <Ribbon start={12} end={28} depth={18} ink={red} bend={-87}/>
      <Ribbon start={100} end={220} depth={19} ink={navy} bend={-35}/>
      <Ribbon start={220} end={128} depth={15} ink={red} bend={25}/>
      <Ribbon start={308} end={310} depth={16} ink={navy} bend={80}/>
      {[90,252,436].map((x,i)=><g key={x} transform={`translate(${x},${[132,171,132][i]})`}>
        <circle r="45" fill={cream} stroke={navy} strokeWidth="2"/>
        <g stroke={navy} fill="none" strokeWidth="2.6" strokeLinejoin="round">
          {i===0?<><path d="M-16-21H16V21H-16Z M-10 1H10 M-10 8H10 M-10 15H2"/><path d="M-10-14H10V-6H-10Z" fill={red} stroke="none"/></>:
            i===1?<path d="M-21-14h42v28h-42Z M-21-14 0 2 21-14M-21 14-5-2M21 14 5-2"/>:
            <path fill={red} stroke="none" d="M0 20-18 2C-32-13-12-28 0-14 12-28 32-13 18 2Z"/>}
        </g>
      </g>)}
    </>}
    {kind === "crm" && <g stroke={navy} strokeWidth="2.5" strokeLinejoin="round">
      {Array.from({length:10},(_,i)=><path key={i} d={`M-5 ${100+13*i}H530`} opacity=".35" strokeDasharray="4 6" strokeWidth="1.5"/>)}
      {[-1,1,0].map(i=><g key={i} transform={`translate(${260+119*i} ${165+Math.abs(i)*7}) rotate(${i*15})`}>
        <path d="M-85-34 0-107 85-34V77H-85Z" fill={i ? '#92b0ba':navy}/>
        <path d="M-61-77H61V58H-61Z" fill={cream}/>
        <circle cx="-35" cy="-52" r="10" fill={red} stroke="none"/>
        <path d="M-14-54H39M-14-47H25M-42-23H42M-42-12H42M-42-1H22"/>
        <path d="M-85-34 0 28 85-34V77H-85Z" fill={i?'#bcd0d5':cream}/>
        <path d="M-85 77 0 10 85 77Z" fill={i?'#d8e5e7':cream}/>
        {!i && <circle cy="24" r="15" stroke="none" fill={red}/>}
      </g>)}
    </g>}
    {kind === "media-planning" && <g stroke={navy} strokeWidth="2.6" strokeLinejoin="round">
      <rect width="520" height="320" fill="#e4e9d9" stroke="none"/>
      {Array.from({length:11},(_,i)=><path key={i} d={`M0 ${45+i*23}H520`} stroke="#aab89d" strokeDasharray="3 6" strokeWidth="1.3"/>)}
      <g transform="translate(221 164)">
        {[119,94,69,44,19].map((radius,i)=><circle key={radius} r={radius} fill={[cream,'#8daa99',cream,'#8daa99',red][i]}/>)}
        <g transform="rotate(-26)">
          <path d="M156-3 192-31H244L208-3M156 3 192 31H244L208 3" fill={red}/>
          <path d="M13-3H247V3H13Z" fill={navy}/>
          <path d="M0 0 32-13 26 0 32 13Z" fill={cream}/>
          {[175,190,205].map(x=><path key={x} d={`M${x} -4l33-26M${x} 4l33 26`} fill="none"/>)}
        </g>
      </g>
    </g>}
    {kind === "market-research" && <g stroke={navy} strokeWidth="2.5" strokeLinejoin="round">
      <path fill="#f1e8ce" stroke="none" d="M0 0H520V320H0Z"/>
      <circle cx="260" cy="157" r="136" fill="#e9ce8e" stroke="none"/>
      <path fill={cream} d="M175 141V35H345V141Z"/>
      <path fill="#548275" d="M258 111Q197 116 199 58Q249 60 258 111ZM263 93Q264 50 319 49Q313 99 263 93Z"/>
      <path fill="none" d="M260 133V108L297 68M260 118L217 75" strokeLinecap="round"/>
      <rect x="118" y="116" width="284" height="117" rx="12" fill="#95b5ae"/>
      <path fill="#c4d7cf" d="M119 156H401V220Q401 233 389 233H131Q119 233 119 220Z"/>
      <circle cx="370" cy="136" r="6" fill={red}/>
      <path d="M140 136H191M148 193H372" strokeWidth="7" strokeLinecap="round"/>
      <path d="M180 193H340L361 280H159Z" fill={cream}/>
      <path d="M199 214H319M196 228H322M193 242H325M190 256H265" fill="none"/>
    </g>}
    {kind === "reporting" && <g stroke={navy} strokeWidth="2.4" strokeLinejoin="round">
      <rect fill="#dee5ee" stroke="none" width="520" height="320"/>
      {[-1,1].map(i=><g key={i} transform={`translate(${260+100*i} 156) rotate(${i*8})`}>
        <rect x="-80" y="-102" width="160" height="204" fill={cream}/>
        <path d="M-61-77H23M-61-65H-8" strokeWidth="4"/>
        <path d="M-60-38H60V75H-60Z M-60-11H60M-60 18H60M-60 47H60M-17-38V75M24-38V75" fill="none" opacity=".6"/>
        <rect x="-58" y={i===1?20:-9} width="116" height="25" fill={i===1?'#91a9cb':'#e6aa89'} stroke="none"/>
      </g>)}
      <g transform="translate(250 147) rotate(-42)">
        <rect x="-11" y="58" width="22" height="108" rx="9" fill={navy}/>
        <circle r="76" fill="#9db2ce"/><circle r="65" fill={cream}/>
        <path transform="rotate(42)" d="M-31 0L-10 21 32-24" fill="none" stroke={red} strokeWidth="10" strokeLinecap="round"/>
      </g>
    </g>}
    {kind === "emerson" && <g stroke="#413451" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M-10 280 130 160 149 180 245 83 350 189 400 135 550 270" fill="none"/>
      {[-1,1].map(i=><g key={i} transform={`translate(${260+i*194} 177)`}>
        <path d="M-131 164V-61H131V164Z" fill="#b5a7c3"/>
        <path d="M-131-61V-74H131V-61Z" fill={cream}/>
        {Array.from({length:24},(_,j)=><g key={j} transform={`translate(${-111+j%6*40},${-42+Math.floor(j/6)*56})`}>
          <path d="M0 0H20V34H0ZM0 14H20M10 0V34" fill={cream}/>
        </g>)}
      </g>)}
      <rect x="184" y="31" width="152" height="266" rx="22" fill="#413451"/>
      <rect x="190" y="34" width="146" height="258" rx="19" fill={cream}/>
      <path d="M239 46H287M241 281H285" strokeWidth="4" strokeLinecap="round"/>
      <path d="M208 73H318V123H208Z" fill="#765889"/>
      <path d="M223 94 263 81 303 94ZM230 99V111M246 99V111M263 99V111M280 99V111M296 99V111M222 115H304" stroke={cream} strokeWidth="3" fill="none"/>
      {[144,175,206,237].map((y,i)=><g key={y} transform={`translate(210 ${y})`}>
        <rect width="18" height="18" rx="3" fill={i===1?red:'#c9bed5'} stroke="none"/><path d="M28 5H102M28 13H75"/>
      </g>)}
    </g>}
  </svg>;
}
