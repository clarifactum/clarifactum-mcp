#!/bin/sh
# The reply is an event stream, with the answer on the line that starts with data:
curl -sS https://clarifactum.com/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"property_purchase_tax","arguments":{"jurisdiction":"GB-SCT","inputs":{"price":300000,"buyerType":"standard"}}}}'
