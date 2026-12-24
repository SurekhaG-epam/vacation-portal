# MCP integrations for CP-4

The workspace-root `.mcp.json` uses Copilot's portable `mcpServers` format.

- **Atlassian Rovo MCP:** Connects to Jira/Confluence through the hosted Atlassian endpoint. Sign-in/authorization is handled by the MCP client; do not put tokens in this repository. Only use it to read the requested Jira ticket and linked documentation unless the user explicitly authorizes a write.
- **Workspace Files MCP:** Runs the official filesystem server restricted to the repository working directory and `--read-only`. The server cannot edit or delete workspace files.

An agent can select MCP tools through the configured server namespaces (for example `atlassian/*` or `workspace-files/*`) when those servers are available. The orchestrator and requirements agent use Atlassian for ticket context; the agents use filesystem access for read-only inspection. Regular repository edits must use the normal approved editing tools.

MCP server definitions do not prove that a server started or authenticated. Verify availability in the intended Copilot client before relying on Jira/Confluence context. The filesystem server is pinned to version `2.5.0`; its package requires Node.js 24 or newer.
