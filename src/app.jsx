import Portrait from './Portrait'
import React,{useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {configureStore,createSlice} from '@reduxjs/toolkit'
import {Provider,useSelector,useDispatch} from 'react-redux'
import {mountScene} from './scene'

const projects=[
 ['Executive dashboards','Mphasis','12','Power BI dashboards','I worked with business users to define what leadership needed to track. Across 12 interactive dashboards, I brought together more than 25 KPIs so managers could follow changes in performance.','Power BI   /   SQL   /   DAX'],
 ['Reporting automation','Mphasis','40%','less manual effort','I built pipelines to clean and transform over 1.5 million records, investigated discrepancies and automated recurring reports with Python and Power BI.','Python   /   Snowflake   /   Databricks'],
 ['Operational analytics','Tata Consultancy Services','1M+','records queried','I optimized SQL queries, built 10 Tableau dashboards and produced more than 25 monthly reports to help operations teams spot changes in performance.','Tableau   /   SQL   /   Excel']
]
const jobs=[
 ['Reporting & Data Analyst','Jan 2025 – Present','Mphasis · Ontario, Canada','I analyze over two million records, validate performance metrics and present trends to business leaders. My work spans AWS S3, Snowflake, Databricks and Power BI.'],
 ['Data Analyst','Aug 2020 – Jul 2023','Tata Consultancy Services · India','I cleaned over 800,000 records and worked with operations teams to translate their questions into dashboards and recurring reports.'],
 ['Research Analyst','Feb – Jul 2020','Tata Consultancy Services · India','I explored over 500,000 records in Python and Excel, checked data quality and documented how I calculated reporting metrics.']
]
const ui=createSlice({name:'portfolio',initialState:{model:0,chapter:0,job:0,menu:false,paused:false},reducers:{
 changeModel(s,a){s.model=(s.model+a.payload+4)%4},
 chapter(s,a){s.chapter=a.payload},
 expand(s,a){s.job=s.job===a.payload?-1:a.payload},
 menu(s,a){s.menu=a.payload},
 pause(s){s.paused=!s.paused}
}})
const store=configureStore({reducer:ui.reducer})
const actions=ui.actions
function Scene(){
 const ref=useRef()
 useEffect(()=>mountScene(ref.current,store,i=>store.dispatch(actions.chapter(i))),[])
 return <div ref={ref} className="universe" aria-hidden="true"/>
}
function Header(){
 const open=useSelector(s=>s.menu), dispatch=useDispatch()
 useEffect(()=>{
  const close=e=>{if(e.key==='Escape')dispatch(actions.menu(false))}
  window.addEventListener('keydown',close)
  return ()=>window.removeEventListener('keydown',close)
 },[])
 return <header onClick={e=>{if(e.target.closest('a'))dispatch(actions.menu(false))}}>
 <a href="#home" aria-label="Neha Gondaliya home"><img width="58" src="logo.svg" alt="NG"/></a>
 <nav className={open?'open':''}>{['Home','Work','Experience','About'].map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</nav>
 <a className="talk" href="#contact">Let’s talk <span>↗</span></a>
 <button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>dispatch(actions.menu(!open))}>{open?'×':'☰'}</button>
 </header>
}
function Hero(){
 const model=useSelector(s=>s.model), paused=useSelector(s=>s.paused), d=useDispatch()
 return <div id="home"><Header/>
 <div className="intro"><small><i/> BI &amp; Data Analyst</small>
 <h1>Neha<br/><em>Gondaliya</em></h1>
 <p>I turn complex data into dashboards and automated reports that help teams make better decisions.</p>
 <div className="actions"><a className="primary" href="#work">Explore work <span>↘</span></a>
 <a href="resume.pdf" download="Neha Gondaliya Resume.pdf"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>Résumé</a></div></div>
 <div className="bottom"><a href="#work" className="scroll"><b>↓</b> Scroll to explore</a>
 <div className="controls"><button className="pause" aria-label={paused?'Resume animation':'Pause animation'} onClick={()=>d(actions.pause())}>{paused?'▶':'Ⅱ'}</button>
 <label aria-live="polite">0{model+1} &nbsp; / &nbsp; {['Data orbit','Signal wave','Double helix','Data sphere'][model]}</label>
 <button aria-label="Previous sculpture" onClick={()=>d(actions.changeModel(-1))}>←</button><button aria-label="Next sculpture" onClick={()=>d(actions.changeModel(1))}>→</button></div></div></div>
}
function Work(){
 const index=useSelector(s=>s.chapter)
 const [name,company,value,unit,desc,tools]=projects[index]
 return <section id="work"><div className="pin">
 <div className="story"><small>Selected work &nbsp; / &nbsp; 0{index+1} — 03</small>
 <article key={index} aria-live="polite"><h2>{name}</h2><b>{company}</b><p>{desc}</p>
 <strong>{value}</strong> {unit}<div className="tech">{tools}</div></article>
 <div className="steps">{projects.map(([title],i)=><button key={title} aria-label={title} aria-pressed={i===index} onClick={()=>{
 const section=document.getElementById('work')
 window.scrollTo({top:section.offsetTop+(section.offsetHeight-innerHeight)*i/2})
 }}/>)}</div></div></div></section>
}
function Career(){
 const job=useSelector(s=>s.job),d=useDispatch()
 return <section id="experience"><small>Career path</small><h2>Experience</h2>
 {jobs.map(([title,date,where,text],i)=><div className="job" key={title}>
 <button aria-expanded={i===job} onClick={()=>d(actions.expand(i))}>{title}<time>{date}</time><span>{i===job?'−':'+'}</span></button>
 {i===job&&<article><b>{where}</b><p>{text}</p></article>}</div>)}</section>
}
function About(){
 return <section id="about"><Portrait/><div>
 <small>About me · Oshawa, Ontario</small><h2>From physics<br/>to <em>analytics</em></h2>
 <p>I’m Neha, a BI analyst with over four years of experience. When a number surprises me, I trace it back to its source. That habit started during my master’s in physics at Veer Narmad South Gujarat University.</p>
 <p>At Durham College, I earned postgraduate certificates in business data analytics and artificial intelligence. Today I use SQL, Python and Power BI to answer business questions.</p></div></section>
}
function App(){
 return <><Scene/><main><Hero/><Work/><div className="solid"><Career/><div className="band"><div>Power BI <em>✦</em> SQL <em>✦</em> Python <em>✦</em> Tableau <em>✦</em> Snowflake <em>✦</em> Databricks <em>✦</em> Power BI <em>✦</em> SQL</div></div><About/></div></main>
 <footer id="contact"><small>Contact</small><h2>Let’s <em>talk.</em></h2>
 <a href="mailto:nehagondaliya125@gmail.com">nehagondaliya125@gmail.com ↗</a>
 <div><a href="https://www.linkedin.com/in/neha-gondaliya-3165a128b/">LinkedIn ↗</a><a href="#home">Back to top ↑</a></div></footer></>
}
createRoot(document.getElementById('root')).render(<Provider store={store}><App/></Provider>)


