import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, FilePen, Search } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/studio/PageHeader";
import { ContentStatusBadge } from "@/components/studio/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { initialContent, services, getService, contentStatusLabels, type ContentStatus, type ContentItem } from "@/lib/studio/mock-data";
import { useWorkspace } from "@/lib/studio/workspace";
import { pageHead } from "@/lib/studio/page-head";
export const Route = createFileRoute("/content")({head:()=>pageHead("Creator Workspace","Your Sholok drafts, reviews and published content in one workspace."),component:ContentPage});
function ContentPage(){
 const {user}=useWorkspace();
 const [items,setItems]=useState(initialContent),[query,setQuery]=useState(""),[filter,setFilter]=useState<ContentStatus|"all">("all");
 const [open,setOpen]=useState(false),[title,setTitle]=useState(""),[serviceId,setServiceId]=useState("news");
 const visible=items.filter(i=>(filter==="all"||i.status===filter)&&`${i.title} ${getService(i.serviceId)?.name}`.toLowerCase().includes(query.toLowerCase()));
 function createDraft(){const item:ContentItem={id:`draft-${Date.now()}`,title:title.trim(),serviceId,type:"Article",status:"draft",author:user.name,updated:"Just now",views:null};setItems(all=>[item,...all]);setFilter("all");setQuery("");setOpen(false);setTitle("");toast.success("Draft created in your workspace");}
 return <div className="space-y-6"><PageHeader title="Creator Workspace" description="Your next story starts here." actions={<Button onClick={()=>setOpen(true)}><Plus/>New draft</Button>}/>
 <div className="flex flex-col justify-between gap-4 sm:flex-row"><div className="flex flex-wrap gap-2"><Button variant={filter==="all"?"default":"outline"} onClick={()=>setFilter("all")}>All content</Button>{Object.entries(contentStatusLabels).map(([key,label])=><Button key={key} variant={filter===key?"default":"outline"} onClick={()=>setFilter(key as ContentStatus)}>{label}</Button>)}</div><div className="relative sm:max-w-xs"><Search className="absolute left-3 top-3 size-4 text-muted-foreground"/><Input aria-label="Search content" className="pl-9" placeholder="Search content" value={query} onChange={e=>setQuery(e.target.value)}/></div></div>
 <div className="overflow-x-auto rounded-lg border bg-card"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-muted/60 text-xs text-muted-foreground"><tr><th className="px-5 py-3 font-medium">Content</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Updated</th><th className="px-4 py-3 font-medium">Views</th><th className="px-4 py-3 font-medium">Action</th></tr></thead><tbody className="divide-y">{visible.map(i=><tr key={i.id} className="transition-colors hover:bg-muted/40"><td className="max-w-sm px-5 py-4"><p className="font-medium">{i.title}</p><p className="mt-1 text-xs text-muted-foreground">{getService(i.serviceId)?.name} · {i.type} · {i.author}</p></td><td className="px-4"><ContentStatusBadge status={i.status}/></td><td className="whitespace-nowrap px-4 text-muted-foreground">{i.updated}</td><td className="px-4 tabular">{i.views?.toLocaleString()??"—"}</td><td className="px-4">{i.status==="draft"?<Button variant="ghost" size="sm" onClick={()=>{setItems(all=>all.map(row=>row.id===i.id?{...row,status:"review",updated:"Just now"}:row));toast.success("Draft submitted for review in this demo");}}>Submit review</Button>:<span className="text-xs text-muted-foreground">{i.status==="review"?"Awaiting review":i.status==="scheduled"?"Queued":"Published"}</span>}</td></tr>)}</tbody></table>{!visible.length&&<div className="flex flex-col items-center gap-2 py-14 text-muted-foreground"><FilePen/><p>No content matches your filters.</p></div>}</div>
 <Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogHeader><DialogTitle>Start a new draft</DialogTitle><DialogDescription>Choose a destination for your next story.</DialogDescription></DialogHeader><form className="space-y-5" onSubmit={e=>{e.preventDefault();if(title.trim())createDraft();}}><div className="space-y-2"><Label htmlFor="draft-title">Title</Label><Input id="draft-title" required value={title} onChange={e=>setTitle(e.target.value)} placeholder="Untitled story"/></div><div className="space-y-2"><Label>Service</Label><Select value={serviceId} onValueChange={setServiceId}><SelectTrigger aria-label="Draft service"><SelectValue/></SelectTrigger><SelectContent>{services.filter(s=>s.access!=="none").map(s=><SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent></Select></div><div className="flex justify-end gap-2"><Button type="button" variant="outline" onClick={()=>setOpen(false)}>Cancel</Button><Button disabled={!title.trim()} type="submit"><Plus/>Create draft</Button></div></form></DialogContent></Dialog>
 </div>;
}
