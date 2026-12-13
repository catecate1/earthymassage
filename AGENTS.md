# Architecture rules

- Resolve Lovable asset-pointer paths against the published Lovable origin for externally hosted pages; relative asset paths do not exist on the Apache host.

- Identify service cards by both title and duration, so options sharing a name remain distinct when reordered or removed.

- Apply seasonal header artwork through PageHeader and button colors through shared Button variants and semantic CSS tokens; this keeps seasonal changes consistent without recoloring unrelated content.

- Render seasonal falling artwork through one shared, pointer-transparent overlay in App, using bundled or inline SVG artwork and CSS-only motion; this keeps every page consistent without dependencies or interaction interference.
- Keep the Specials contest rules in a shared configuration tested for dates and eligibility; entry collection and drawing are managed by the therapist through phone/email, not automated enrollment.
- Visitor chat and IP tracking go through one backend function that records the caller's IP server-side; the owner desk at /admin reads them via owner-role access, because browsers cannot see their own IP reliably and visitors must not read others' data.
- Keep owner_status reads owner-only; public chat gets only the online flag through the visitor function, so activity timestamps and offline settings stay private. Read-only live security regression checks belong under tests/security, separate from mocked frontend tests.
- Keep offer dates, codes, and eligibility in one tested module under src/lib; gate time-limited cards on their display window, but advertise open-ended advance-booking offers immediately with a stated beginning date and no expiration, so clients can book ahead.
- Keep per-visitor offer state (such as a discount-wheel spin and its wait) on the visitor's own device rather than in the database, because these offers need no sign-in and the therapist does not want personal data stored for them.
