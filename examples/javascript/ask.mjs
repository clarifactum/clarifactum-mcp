// npm install @modelcontextprotocol/client
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const client = new Client({ name: "clarifactum-example", version: "1.0.0" });
await client.connect(new StreamableHTTPClientTransport(new URL("https://clarifactum.com/mcp")));

const reply = await client.callTool({
  name: "property_purchase_tax",
  arguments: { jurisdiction: "GB-SCT", inputs: { price: 300000, buyerType: "standard" } },
});
if (reply.isError) throw new Error(reply.content[0].text);

const { result, provenance } = reply.structuredContent;
console.log("Tax due:", result.currency, result.totalTax);
console.log("Source:", provenance.sources[0].url);
console.log("Rules as at:", provenance.rulesAsAt);
await client.close();
