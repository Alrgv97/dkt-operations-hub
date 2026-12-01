<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- App UI lives in src/components/app (shell + shared glass primitives); sample data in src/lib/data.ts until Cloud is enabled — keeps modules swappable to real queries.

- Keep preview identity and synchronization in the shared OperationsProvider, with clearly simulated states and no credentials or external writes — visual flows must remain swappable to authenticated services.
- Validate operational input in src/lib/operations.ts and test fixed planning structure and enrollment lead time there — one shared rule source prevents inconsistent forms.
- Source previews without configured official URLs must say they are disconnected; never invent Google document IDs or verified citations — the prototype must not imply official synchronization.
- Store preview planning overrides by person and local calendar date in OperationsProvider; week, month and display views read the same session state so edits never repeat across dates or disappear on navigation.
- Section development status uses session overrides in OperationsProvider with initial defaults in AppShell's nav array; sidebar and header read the same state so manual choices remain consistent across navigation.
