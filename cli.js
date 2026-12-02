#!/usr/bin/env node
import { startStdioMcpServer } from "./lib/stdio-server.js";
startStdioMcpServer("shopware", "shopware-scraper-mcp");
