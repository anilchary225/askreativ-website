import { introductions, prompts } from "../src/city/conversation.js";
import { guides, clients, receptionist } from "../src/city/officeGuide.js";
import { readdirSync } from "node:fs";
const folder=new URL("../src/city/buildings/",import.meta.url);
const lines={};
for(const file of readdirSync(folder).filter(f=>f.endsWith(".data.js"))){
  const {default:b}=await import(new URL(file,folder));
  const {hello,example,together,start}=guides[b.id];
  const host=receptionist(b.id);
  lines[b.id]={host,clips:{intro:introductions[b.id],hello,example,together,start,...Object.fromEntries(b.services.map((s,i)=>["service"+i,s.detail]))}};
  lines[host]={host,clips:{...prompts,teams:clients.map(c=>c.name).join(", "),door:"Drag to explore or return to reception."}};
}
console.log(JSON.stringify(lines));
