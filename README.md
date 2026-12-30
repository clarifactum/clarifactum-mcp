# Clarifactum

Clarifactum is a library of calculators and reference tools for AI agents. Our tools cover rates, limits, rules and conversions across tax, pay, property, energy, transport, personal finance and industry standards.

When an AI agent needs an exact figure, such as the tax on a house purchase, the minimum wage for a 19-year-old or the weight limit for a lorry, it sends the details to Clarifactum. Clarifactum does the calculation using current published figures, and the answer comes back with links to its sources.

Our tools are served over the Model Context Protocol (MCP), the standard way for AI agents to use outside tools. They are free to call over MCP, with no account or key.

Clarifactum is a hosted service and isn't open source. This repository holds the connection guide, working examples and tool list, and it's the place to report a figure or ask for a tool.

```
https://clarifactum.com/mcp
```

[Website](https://clarifactum.com/) · [Documentation](https://clarifactum.com/docs) · [All tools](TOOLS.md) · [Change Ledger](https://clarifactum.com/change-ledger) · [Status](https://status.clarifactum.com/)

## Connect

**Claude:** open Customize, then Connectors, and add a custom connector with the address above. Clarifactum needs no sign-in, so leave the OAuth settings empty.

**Claude Code:**

```
claude mcp add --transport http clarifactum https://clarifactum.com/mcp
```

**Visual Studio Code:** add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "clarifactum": { "type": "http", "url": "https://clarifactum.com/mcp" }
  }
}
```

**Gemini CLI:** install this repository as an extension:

```
gemini extensions install https://github.com/clarifactum/clarifactum-mcp
```

**Cline:** open MCP Servers, then Remote Servers. Enter the name `clarifactum` and the address above, set the transport type to Streamable HTTP and choose Add Server. To use the settings file instead, add this:

```json
{
  "mcpServers": {
    "clarifactum": { "type": "streamableHttp", "url": "https://clarifactum.com/mcp" }
  }
}
```

**Other apps:** most MCP configuration files look like this:

```json
{
  "mcpServers": {
    "clarifactum": { "url": "https://clarifactum.com/mcp" }
  }
}
```

The [Connect page](https://clarifactum.com/connect) also has the steps for ChatGPT and Microsoft Copilot Studio.

## Ask a first question

> How much tax would I pay on a £300,000 home in Scotland? Use Clarifactum.

The AI agent sends the details to the right tool:

```json
{
  "name": "property_purchase_tax",
  "arguments": {
    "jurisdiction": "GB-SCT",
    "inputs": { "price": 300000, "buyerType": "standard" }
  }
}
```

This is part of the answer, as returned on 29 December 2026:

```json
{
  "result": {
    "currency": "GBP",
    "price": 300000,
    "totalTax": 4600,
    "bands": [
      { "from": 0, "to": 145000, "rate": 0, "taxable": 145000, "tax": 0 },
      { "from": 145000, "to": 250000, "rate": 0.02, "taxable": 105000, "tax": 2100 },
      { "from": 250000, "to": 300000, "rate": 0.05, "taxable": 50000, "tax": 2500 }
    ]
  },
  "provenance": {
    "rulesAsAt": "2026-12-28",
    "sources": [
      {
        "publisher": "Revenue Scotland",
        "url": "https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property"
      }
    ]
  }
}
```

The full answer also lists what the tool assumes and what it leaves out, such as linked transactions and leases.

If an AI agent isn't sure which tool fits, it can ask `find_tool` in plain words, such as "stamp duty on a flat in Glasgow".

## Sources and testing

Every figure we use comes from an official or recognised published source, and we confirm it against that source before it's used. Each answer names its sources and says what kind each one is, so an AI agent can tell a legal rate from a rule of thumb.

Most tool pages also quote the law or guidance beside the figures. For example, the [page for buying a home in Scotland](https://clarifactum.com/tools/property-purchase-tax/scotland) quotes Revenue Scotland.

We test every calculator against worked examples, including official ones where the publisher gives them. [How Clarifactum works](https://clarifactum.com/how-it-works) has more on both.

## Privacy

Our tools use the details in a question only to work out the answer, and we don't store them. They never need names or addresses, so please don't send any. If a search for a tool finds nothing, we keep its wording to see which tools are missing. The [privacy notice](https://clarifactum.com/privacy) sets out what we keep and for how long.

## Examples

These programs ask the question above and print the tax, its source and its as-at date.

- [Python](examples/python/ask.py)
- [JavaScript](examples/javascript/ask.mjs)
- [curl](examples/curl.sh)

## Tools

[TOOLS.md](TOOLS.md) lists every tool with the countries and regions it covers. For programs, the same list is in the [JSON catalogue](https://clarifactum.com/catalog.json).

## Report a figure or ask for a tool

If you think a figure is wrong, [report it](../../issues/new?template=figure.yml) with a link to the official page. If a tool or country is missing, [ask for it](../../issues/new?template=tool.yml). Issues are public, so please leave out personal details.

## About this repository

Clarifactum is run by [Tey Bannerman](https://github.com/teybannerman). The tool list is updated from clarifactum.com each week by a scheduled job.

The contents of this repository are under the [MIT Licence](LICENSE). Use of the service is covered by our [terms](https://clarifactum.com/terms).

Clarifactum calculates and explains published rules. We don't give financial, tax or legal advice, or recommend products or providers.
