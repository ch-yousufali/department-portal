import { useEffect, useRef, useState } from "react"
import { createRoot } from "react-dom/client"
import { Atom, Bookmark, ArrowRight, CalendarDays, MapPin, Clock3, X, Pin, Search, Landmark, LayoutGrid, Megaphone, Users, GraduationCap, FileText, FlaskConical, ChevronRight } from "lucide-react"
import "@fontsource-variable/inter/index.css"
import "./style.css"
import { Collision } from "./Collision"
import { notices, events, faculty } from "./data"

const pages = ["Overview","Announcements","Events","Faculty","Saved"]
const categories = ["All", ...new Set(notices.map(n=>n.category))]
type Item = typeof notices[number] | typeof events[number] | typeof faculty[number]
const currentPage = () => pages.find(p=>p.toLowerCase()===location.hash.slice(1)) ?? pages[0]

function Details({item, close}:{item:Item, close:()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(()=>dialog.current?.showModal(),[])
  return <dialog ref={dialog} onClose={close} aria-labelledby="title">
    <button className="icon" aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button>
    <small>{"by" in item ? item.by+" · "+item.date : "time" in item ? item.date+" · "+item.time+" · "+item.place : "Faculty"}</small>
    <h2 id="title">{item.title}</h2>
    <p>{item.body}</p>
    {"room" in item && <p>{item.room}<br/>Office hours on {item.hours}</p>}
  </dialog>
}

const navIcons = [LayoutGrid,Megaphone,CalendarDays,Users]
const categoryIcons:Record<string,typeof Atom> = {Exams:FileText,Academic:GraduationCap,General:Megaphone,Research:FlaskConical}

function PortalSearch({select}:{select:(item:Item)=>void}){
  const ref=useRef<HTMLDialogElement>(null)
  const [visible,setVisible]=useState(false)
  const [term,setTerm]=useState("")
  const results=[...notices,...events,...faculty].filter(entry=>
    Object.values(entry).join(" ").toLowerCase().includes(term.trim().toLowerCase()))
  function show(){
    if(!document.querySelector("dialog[open]")){
      setVisible(true)
      setTerm("")
      ref.current?.showModal()
      ref.current?.querySelector("input")?.focus()
    }
  }
  useEffect(()=>{
    function shortcut(e:KeyboardEvent){
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
        e.preventDefault()
        show()
      }
    }
    window.addEventListener("keydown",shortcut)
    return ()=>window.removeEventListener("keydown",shortcut)
  },[])
  return <>
    <button className="search" aria-label="Search portal" onClick={show}><Search size={19}/><span>Search</span></button>
    <dialog onClose={()=>setVisible(false)} className="finder" ref={ref} aria-label="Search portal">
      <div className="searchRow">
        <label><Search size={18}/><input aria-label="Search everything" placeholder="Search the portal" value={term} onChange={e=>setTerm(e.target.value)}/></label>
        <button className="icon" aria-label="Close search" onClick={()=>ref.current?.close()}><X/></button>
      </div>
      <div className="results">
        {visible && results.map(r=><button key={r.title} onClick={()=>{ref.current?.close();select(r)}}>
          <small>{"by" in r?r.category:"time" in r?"Event":"Faculty"}</small>{r.title}
        </button>)}
        {!results.length && <p>No results. Try another keyword.</p>}
      </div>
    </dialog>
  </>
}

function Portal(){
  const [page,setPage]=useState(currentPage)
  const [filter,setFilter]=useState("All")
  const [query,setQuery]=useState("")
  const [item,open]=useState<Item>()
  const [saved,setSaved]=useState<string[]>(()=>JSON.parse(localStorage.getItem("chep.saved") || "[]"))
  useEffect(()=>{
    function navigate(){
      setPage(currentPage())
      setFilter("All")
      setQuery("")
      open(undefined)
      window.scrollTo(0,0)
    }
    window.addEventListener("hashchange",navigate)
    return ()=>window.removeEventListener("hashchange",navigate)
  },[])
  function toggle(title:string){
    const next=saved.includes(title)?saved.filter(t=>t!==title):[...saved,title]
    localStorage.setItem("chep.saved",JSON.stringify(next))
    setSaved(next)
  }
  const home=page==="Overview"
  const matches=(entry:Item)=>Object.values(entry).join(" ").toLowerCase().includes(query.trim().toLowerCase())
  const feed=notices.filter(n=>matches(n) && (page!=="Saved" || saved.includes(n.title)) && (filter==="All" || n.category===filter))
  const upcoming=events.filter(matches)
  const people=faculty.filter(matches)
  const empty=<p>{page==="Saved" && !saved.length ? "Use the bookmark on any announcement to save it here." : "No matches. Try another search or filter."}</p>
  return <>
    <header><div className="wrap bar">
      <a className="logo" href="#overview"><Atom size={35}/>CHEP <span>Student Portal</span></a>
      <nav>{pages.slice(0,4).map((p,index)=>{const Icon=navIcons[index];return <a key={p} href={"#"+p.toLowerCase()} aria-current={page===p?"page":undefined}><Icon size={20}/>{p}</a>})}</nav>
      <div className="tools"><PortalSearch select={open}/>
      <a className="saved" href="#saved" aria-current={page==="Saved"?"page":undefined}><Bookmark size={19}/>Saved{saved.length>0 && " ("+saved.length+")"}</a></div>
    </div></header>
    <main className="wrap">
      {home ? <section className="hero">
        <Collision/>
        <div><Landmark size={17}/> University of the Punjab, Lahore</div>
        <h1>Centre for <span>High Energy Physics</span></h1>
        <div><CalendarDays size={17}/> Wednesday, December 16, 2026</div>
      </section> : <div className="heading">
        <h1>{page==="Saved"?"Saved announcements":page}</h1>
        <label><Search size={18}/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={"Search "+page.toLowerCase()} aria-label={"Search "+page.toLowerCase()}/></label>
      </div>}
      <div className={home?"columns":""}>
        {(home||page==="Announcements"||page==="Saved") && <section>
          {home && <div className="heading"><h2>Latest announcements</h2><a href="#announcements">View all <ArrowRight/></a></div>}
          <div className="filters">{categories.map(c=><button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}</div>
          {feed.slice(0,home?4:undefined).map(n=>{
            const Symbol=categoryIcons[n.category] ?? Megaphone
            return <article key={n.title} data-category={n.category}>
            <button className="entry" onClick={()=>open(n)}>
              <span className="tile"><Symbol size={23}/></span>
              <small><b>{n.category}</b>{n===notices[0] && <span><Pin size={13}/> Pinned</span>}</small>
              <strong>{n.title}</strong>
              <small>{n.by} <i/> {n.date}</small>
            </button>
            <button className="icon" aria-label={"Save "+n.title} aria-pressed={saved.includes(n.title)} onClick={()=>toggle(n.title)}><Bookmark size={20}/></button>
          </article>})}
          {!feed.length && empty}
        </section>}
        {(home||page==="Events") && <section>
          {home && <div className="heading"><h2>Upcoming events</h2><a href="#events">View all <ArrowRight/></a></div>}
          <div className="events">{upcoming.slice(0,home?3:undefined).map(e=><button className="event" key={e.title} onClick={()=>open(e)}>
            <span className="date">{e.date.slice(0,3)}<em>{e.date.slice(4)}</em></span>
            <span><strong>{e.title}</strong><small><Clock3/>{e.time}</small><small><MapPin/>{e.place}</small></span>
            <ChevronRight size={17}/>
          </button>)}{!upcoming.length && empty}</div>
        </section>}
        {page==="Faculty" && (people.length?people.map(f=><article key={f.title}><button className="entry" onClick={()=>open(f)}><strong>{f.title}</strong><small>{f.body} <i/> {f.room}</small></button></article>):empty)}
      </div>
      <footer>CHEP Student Portal · Design preview with sample data</footer>
    </main>
    {item && <Details item={item} close={()=>open(undefined)}/>}
  </>
}
createRoot(document.getElementById("root")!).render(<Portal/>)
