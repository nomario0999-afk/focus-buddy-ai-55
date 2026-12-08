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

- Keep the legacy exam URL redirecting to the study home page so removed teacher/payment screens cannot be opened from old links; retain existing records.
- Keep the first-page promotional video in a dedicated component using CDN asset pointers, with user-initiated playback, sharing, and download; this avoids loading the full video before playback.
- Route final wake-word questions through the same tutor handler as typed questions and read its reply aloud outside focus sessions; ignore recognition during speech to prevent self-triggering.
- Keep session background options in a shared validated module and store selections on-device; changing ambience must not reset the timer or camera.
- Complimentary device-profile study grants target an existing profile ID rather than a display name; they must never grant owner/admin rights or bypass server authorization.
