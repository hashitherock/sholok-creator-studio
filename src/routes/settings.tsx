import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/studio/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useWorkspace } from "@/lib/studio/workspace";
import { pageHead } from "@/lib/studio/page-head";
export const Route = createFileRoute("/settings")({ head: () => pageHead("Settings", "Your Sholok workspace profile and notification preferences."), component: SettingsPage });
function SettingsPage(){
 const {user,updateUser}=useWorkspace();
 const [name,setName]=useState(user.name), [email,setEmail]=useState(user.email), [title,setTitle]=useState(user.title);
 const [review,setReview]=useState(true),[service,setService]=useState(true);
 return <div className="space-y-8"><PageHeader title="Workspace settings" description="Your profile and preferences."/>
 <form className="max-w-2xl space-y-5" onSubmit={e=>{e.preventDefault();updateUser({name,email,title});toast.success("Profile updated in this demo session");}}><h2 className="border-b pb-3 text-base font-semibold">Profile</h2>
 <div className="grid gap-5 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="name">Full name</Label><Input id="name" required value={name} onChange={e=>setName(e.target.value)}/></div><div className="space-y-2"><Label htmlFor="email">Email address</Label><Input id="email" type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></div></div>
 <div className="space-y-2"><Label htmlFor="title">Job title</Label><Input id="title" value={title} onChange={e=>setTitle(e.target.value)}/></div><Button type="submit"><Save/>Save changes</Button></form>
 <section className="max-w-2xl"><h2 className="border-b pb-3 text-base font-semibold">Notifications</h2><div className="flex items-center justify-between gap-4 border-b py-5"><Label htmlFor="review-alerts">Content review updates</Label><Switch id="review-alerts" checked={review} onCheckedChange={setReview}/></div><div className="flex items-center justify-between gap-4 border-b py-5"><Label htmlFor="service-alerts">Service status alerts</Label><Switch id="service-alerts" checked={service} onCheckedChange={setService}/></div></section></div>;
}
