# Cursor MCP Configuration

This directory contains configuration for the Cursor Model Context Protocol (MCP) server.

## Setup Instructions

1. Copy `mcp.json.template` to `mcp.json`:
   ```bash
   copy .cursor\mcp.json.template .cursor\mcp.json
   ```

2. Edit `.cursor/mcp.json` and replace the placeholder values with your actual API keys:
   - `ANTHROPIC_API_KEY`: Get from https://console.anthropic.com/
   - `PERPLEXITY_API_KEY`: Get from https://www.perplexity.ai/settings/api

3. The `mcp.json` file is gitignored to prevent accidentally committing secrets.

## Important Security Notes

⚠️ **NEVER commit `mcp.json` with real API keys to Git!**

- The `.cursor/mcp.json` file is listed in `.gitignore` to protect your secrets
- Only the `mcp.json.template` file should be committed
- Keep your API keys secure and never share them
