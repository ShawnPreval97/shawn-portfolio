// Editorial illustrations, independent of campaign data.
function Ribbon({start, end, depth, ink, bend = 0}) {
  return Array.from({length: depth}, (_, i) => {
    const a = start + i * 4, b = end + i * 4;
    return <path key={i} stroke={ink} strokeWidth="1.7" fill="none"
      d={`M-5 ${a} H65 C188 ${a} 156 ${160+bend+i*2.2} 251 ${160+bend+i*2.2} S346 ${b} 460 ${b} H530`}/>;
  });
}

export default function WorkArt({kind}) {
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
