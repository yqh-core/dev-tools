# API Studio environment bar geometry — 2026-11-30

## Delivered
PR #351, `fix(api-studio): improve environment management entry accessibility`, merged to Main as `7b17f76aa2d4708d9b14c2fc5bab3f45e242acc7`.

## Visual diagnosis and rejected intermediate
The first 44px Manage implementation caused the Environment selector, action and variable count to collide at 320/360/390px although the document had no horizontal overflow. Moving the count to a second row removed the collision, but increased the fixed-height sidebar and clipped the first-request/tree region on 320px and 390px. That intermediate design was rejected.

## Final accepted layout
At widths <=420px, a four-column one-row grid keeps Env, the shrinkable selector, 44px Manage/Close and variable count visible. The selector absorbs width pressure. The row does not consume extra vertical space. Desktop behavior remains in its original row layout.

The Manage button now has a 44px minimum target, visible focus style, state-aware accessible name and a stable `aria-controls` relationship to the Environment panel. The panel has a persistent ID and heading relationship. Existing localStorage keys, selected environment, scopes, secret flags and request/Relay behavior are unchanged.

## Verification evidence
- Feature branch head: `07b2f0bb87f27aa99ff5ccef74258a9affbdbb8f`.
- Main CI: [#46407321147](https://github.com/yqh-core/dev-tools/actions/runs/46407321147) SUCCESS.
- API Studio Verify: [#46407321177](https://github.com/yqh-core/dev-tools/actions/runs/46407321177) SUCCESS, **36/36 Chromium tests**.
- API Studio Pages Preview and Main/CoderKit Pages Preview both succeeded for the exact feature head.
- Visual artifact #15372912067 reviewed at 320/360/390/1440px. First-request flow and data-tools disclosure remained visible and usable.
- Merge SHA: `7b17f76aa2d4708d9b14c2fc5bab3f45e242acc7`.
- Main merge-SHA CI #46411066474, Verify #46411066275 and the API Studio Pages check #141821787398 were running at the latest reconciliation. No post-merge Production smoke success is recorded yet. Earlier runs #46389182262 and #46394553672 skipped their production-smoke job and are not proof.

## Reusable rule
Always test page overflow **and** actual sibling bounding-box intersection. In fixed-height mobile workbenches, rebalancing a row vertically can break a different high-value workflow even when the collision disappears. Use a shrinkable secondary field rather than adding a row or stealing space from the primary task surface.
