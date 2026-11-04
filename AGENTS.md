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

- Keep association legal details and external portal destinations in `src/lib/association.ts` so the page and legal-detail tests share a single source of truth.
- Store uploaded association images as CDN asset pointers and render them uncropped with Arabic alternative text; flag conflicting printed details beside the image so approved association data remains authoritative.
- Render shared navigation and footer in the root shell, reuse association content sections on leaf routes, and generate per-page metadata through a shared SEO helper to keep canonicals unique.
