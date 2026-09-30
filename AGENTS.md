<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep PopePay's simulated ledger and preferences in client-side localStorage only, because this is an explicitly frontend-only demonstrator.
- Keep the five experiences in the index route as one mobile app shell, because tabs are in-app state rather than public content pages.
- Register the generated offline worker only on published standalone contexts, because preview caches can become stale.
