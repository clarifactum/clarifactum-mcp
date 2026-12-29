# pip install "mcp>=2"
import asyncio

from mcp import Client


async def main():
    async with Client("https://clarifactum.com/mcp") as client:
        reply = await client.call_tool(
            "property_purchase_tax",
            {"jurisdiction": "GB-SCT", "inputs": {"price": 300000, "buyerType": "standard"}},
        )
        if reply.is_error:
            raise RuntimeError(reply.content[0].text)
        answer = reply.structured_content
        print("Tax due:", answer["result"]["currency"], answer["result"]["totalTax"])
        print("Source:", answer["provenance"]["sources"][0]["url"])
        print("Rules as at:", answer["provenance"]["rulesAsAt"])


asyncio.run(main())
