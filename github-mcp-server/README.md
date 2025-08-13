# GitHub MCP Server

Minimal Model Context Protocol server that exposes lightweight GitHub querying tools (issues, repos, user, search) to MCP-compatible clients.

## Features
- List user public repos
- Get repo details
- Search issues (basic)
- Fetch open issues of a repo
- Simple rate-limit reporting

All via MCP tool calls.

## Setup
```bash
cd github-mcp-server
npm install
npm run dev
```

Set an environment variable `GITHUB_TOKEN` (classic PAT or fine‑grained with repo:read) to increase rate limits.

## Protocol
Implements a JSON-RPC 2.0 stdin/stdout server per Model Context Protocol. Tools exposed:
- `github_list_repos` { user }
- `github_repo` { owner, repo }
- `github_list_issues` { owner, repo, state? }
- `github_search_issues` { q }
- `github_rate_limit` {}

## Example (manual) invocation
You can pipe JSON-RPC messages:
```bash
echo '{"jsonrpc":"2.0","id":"1","method":"tools/list"}' | node dist/server.js
```

## Config (client side)
Example client entry (pseudocode):
```json
{
  "mcpServers": {
    "github": {
      "command": "node",
      "args": ["/absolute/path/github-mcp-server/dist/server.js"],
      "env": { "GITHUB_TOKEN": "YOUR_TOKEN" }
    }
  }
}
```

## Notes
- Error handling kept concise for clarity.
- Extend with pagination or additional endpoints as needed.
