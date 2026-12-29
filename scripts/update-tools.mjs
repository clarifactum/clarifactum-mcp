// Writes TOOLS.md from Clarifactum's public index. It needs no key and no access to any other repository.
import { writeFile } from "node:fs/promises";

const response = await fetch("https://clarifactum.com/llms.txt");
if (!response.ok) throw new Error(`llms.txt answered ${response.status}`);

const sections = [];
for (const line of (await response.text()).split("\n")) {
  const heading = line.match(/^## (.+) \(MCP tool: (\w+)\)$/);
  if (heading) sections.push({ title: heading[1], tool: heading[2], links: [] });
  else if (line.startsWith("## ")) sections.push({ links: [] });
  const link = line.match(/^- \[(.+?)\]\((https:\/\/clarifactum\.com\/tools\/[^)]+)\)/);
  if (link && sections.length) sections.at(-1).links.push(`- [${link[1]}](${link[2]})`);
}
const tools = sections.filter((s) => s.tool && s.links.length);
// If the index changes shape, stop here and keep the list we have.
if (tools.length < 50) throw new Error(`Only ${tools.length} tools found in llms.txt`);

const body = tools.map((s) => `## ${s.title}\n\nMCP tool: \`${s.tool}\`\n\n${s.links.join("\n")}\n`).join("\n");
await writeFile("TOOLS.md", `# Clarifactum's tools\n\nEach link opens the tool's page, with its current figures, sources and as-at date.\n\n${body}`);
console.log(`${tools.length} MCP tools, ${tools.reduce((n, s) => n + s.links.length, 0)} pages`);
