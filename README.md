# shopware-scraper-mcp

MCP server for extracting Shopware 5 and 6 catalogs, EUR pricing, and plugins via Apify.

- Actor page & pricing: [jvon/shopware-scraper](https://apify.com/jvon/shopware-scraper)
- Transport: Apify Standby HTTP with async run fallback

## Prerequisites

- Node.js 18+
- `APIFY_TOKEN` from [Apify](https://apify.com?fpr=jvon) (Console -> Settings -> Integrations)

## Installation (Claude Desktop, Cursor, Claude Code)

```json
{
  "mcpServers": {
    "shopware-scraper-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "shopware-scraper-mcp"
      ],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

## Remote HTTP MCP Endpoint

Clients supporting remote Streamable HTTP MCP servers can connect directly without local Node execution:

- URL: `https://jvon--shopware-scraper.apify.actor/mcp`
- Header: `Authorization: Bearer <YOUR_APIFY_TOKEN>`

## Tools

### `scrape_shopware_catalog`

Extract European Shopware 6 and 5 catalogs, normalized EUR pricing, and plugin stacks.

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `storeUrl` | `string` | Yes | - | Storefront URL or domain |
| `maxProducts` | `integer` | No | `25` | Maximum products to return |

## Multi-Platform Storefront Hub

If you need all 9 storefront catalog extractors in a single server, see [`ecom-mcp`](https://www.npmjs.com/package/ecom-mcp).

## License

MIT
