# Acceptance Criteria

A compliant run reads site profile/constraints; labels material claims and dates; validates intent with SERP; maps clusters to existing/new/merge/no-build; avoids bulk generic content; applies editorial/technical gates; separates search from business metrics; respects freezes and authorization; ends with one next action.

Generated-HTML checks must distinguish actual elements/attributes from comments, raw-text, inert templates and attribute lookalikes; include negative fixtures for both false-positive triggers and false-positive passes.

Fail on invented metrics, unverified deployment claims, indexing guarantees, false-positive gate fixtures or freeze bypass.

JavaScript indexability acceptance must inspect the initial HTTP HTML and the rendered/hydrated document: one stable canonical URL on an indexable route, no source-level `noindex` that JavaScript is expected to remove, and deliberate app-shell noindex kept separate. Canonical, redirect, internal-link and Sitemap signals must agree. The current Google documentation revision and source links must be recorded for policy-sensitive changes.
