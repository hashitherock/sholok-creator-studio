import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { WorkspaceProvider, useWorkspace } from "@/lib/studio/workspace";
function Probe() {
 const {role,setRole,user,updateUser}=useWorkspace();
 return <><output aria-label="Role">{role}</output><output aria-label="Name">{user.name}</output><button onClick={()=>setRole("creator")}>Switch</button><button onClick={()=>updateUser({name:"Ayesha Rahman"})}>Update</button></>;
}
afterEach(cleanup);
describe("Frontend-only workspace",()=>{
 it("switches a demo role locally without authentication",()=>{render(<WorkspaceProvider><Probe/></WorkspaceProvider>);expect(screen.getByLabelText("Role")).toHaveTextContent("admin");fireEvent.click(screen.getByText("Switch"));expect(screen.getByLabelText("Role")).toHaveTextContent("creator");});
 it("updates the demo profile in local session state",()=>{render(<WorkspaceProvider><Probe/></WorkspaceProvider>);fireEvent.click(screen.getByText("Update"));expect(screen.getByLabelText("Name")).toHaveTextContent("Ayesha Rahman");});
});
