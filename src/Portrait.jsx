import React,{useState} from 'react'

const tools=[
 ['microsoft-power-bi','Power BI','Executive dashboards and KPI reporting','#ffca36'],
 ['python','Python','Data analysis and reporting automation','#68aeec'],
 ['snowflake-icon','Snowflake','Cloud data warehousing and transformation','#3ad6ff'],
 ['databricks-icon','Databricks','Data cleaning and ETL pipelines','#ff7050'],
 ['tableau-icon','Tableau','Interactive operational dashboards','#ffab63'],
 ['git-icon','Git','Version control for analytics code','#ff7043'],
 ['numpy','NumPy','Numerical analysis in Python','#6e97ff'],
 ['aws-s3','Amazon S3','Storage for enterprise datasets','#9ddd54']
]

export default function Portrait(){
 const [active,select]=useState(null)
 return <div className="portrait">
  <div className="system" data-locked={active!==null}>
   <div className="halo"/>
   <div className="photo"><img loading="lazy" src="portrait.jpg" alt="Neha Gondaliya"/></div>
   <div className="orbit">
    <svg viewBox="-50 -50 100 100" aria-hidden="true">
     <defs>
      <linearGradient id="spectrum"><stop stopColor="#a69aff"/><stop offset=".43" stopColor="#fc83aa"/><stop offset="1" stopColor="#ffc171"/></linearGradient>
     </defs>
     <g transform="rotate(-29.79)" fill="none" stroke="url(#spectrum)">
      <ellipse rx="46" ry="38" strokeWidth=".18"/>
      <ellipse rx="48" ry="36" strokeWidth=".1" opacity=".65" transform="rotate(8)"/>
      <ellipse rx="44" ry="41" strokeWidth=".27" strokeDasharray=".13 1.28" opacity=".7"/>
     </g>
    </svg>
    {tools.map(([id,name,,color],i)=><button key={id} style={{'--glow':color}}
     aria-label={name} aria-pressed={active===i} onClick={()=>select(active===i?null:i)}>
     <img src={'logos/'+id+'.svg'} alt=""/><span>{name}</span>
    </button>)}
   </div>
  </div>
  <div className="tool-note" aria-live="polite">{active===null?
   <small>✧ &nbsp; Select a logo to explore</small>:
   <><b style={{color:tools[active][3]}}>{tools[active][1]}</b> · {tools[active][2]}</>}</div>
 </div>
}

