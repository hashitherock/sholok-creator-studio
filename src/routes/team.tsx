import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/studio/PageHeader";
import { UserAvatar } from "@/components/studio/UserAvatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { initialMembers, getService } from "@/lib/studio/mock-data";
import { pageHead } from "@/lib/studio/page-head";
export const Route = createFileRoute("/team")({ head: () => pageHead("Team", "The administrators and content creators who make Sholok happen."), component: TeamPage });
function TeamPage() {
 const [query,setQuery] = useState("");
 const members = initialMembers.filter(m => `${m.name} ${m.role} ${m.title}`.toLowerCase().includes(query.toLowerCase()));
 return <div className="space-y-6"><PageHeader title="Your Sholok team" description="Service administrators and creators, working together." />
 <div className="relative max-w-md"><Search className="absolute left-3 top-3 size-4 text-muted-foreground"/><Input className="pl-9" placeholder="Find a team member" aria-label="Find a team member" value={query} onChange={e=>setQuery(e.target.value)}/></div>
 <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{members.map(m=><article key={m.id} className="surface p-5"><div className="flex items-center gap-3"><UserAvatar name={m.name} online={m.online} size="lg"/><div className="min-w-0"><h2 className="font-semibold">{m.name}</h2><p className="text-sm text-muted-foreground">{m.title}</p></div></div><p className="mt-4 break-all text-sm text-muted-foreground">{m.email}</p><Badge className="mt-3" variant={m.role === "Content Creator" ? "ember" : "soft"}>{m.role}</Badge><div className="mt-4 flex flex-wrap gap-2 border-t pt-4">{m.services.map(id=><Badge key={id} variant="outline">{getService(id)?.name}</Badge>)}</div></article>)}</div>
 {!members.length && <p className="py-12 text-center text-muted-foreground">No team members match your search.</p>}</div>;
}
