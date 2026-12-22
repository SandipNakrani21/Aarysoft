# Desktop navigation CI follow-up

Recorded 2026-12-22T18:16:29.521Z. Runtime baseline: d904edabac8a6f7a99c435cf253090ea284241c2.

The first remote run failed one desktop SVG-geometry case and retried one other case because its pointer click entered a hover-triggered menu before toggling it closed. The test then inspected geometry in the closed panel. The same hover-open/click-close sequence was reproduced at1024px and1920px; keyboard Enter and direct link hover both opened correctly. The failing CI run is retained: https://github.com/SandipNakrani21/Aarysoft/actions/runs/51130451007.

The corrected test waits for the hydrated control, opens/closes by keyboard with explicit visibility and aria-expanded assertions, opens by pointer hover, preserves the non-zero SVG geometry and aria-hidden checks, then verifies pointer click closes the open panel. No timeout was increased and no assertion/test was removed. CI now fails on flaky outcomes even if a retry passes.

Local stress test:30/30 cases pass, five repeats at each of six widths,0 flaky. Full suite:111 passed,3 not applicable,0 failures/flakes. Typecheck and15 HTTP tests pass. Runtime source/dependencies are unchanged from the guarded production build of d904eda; the follow-up CI run will build the final committed revision anew.

The dependency/indexing/cache fixes remain in Dev. sameAs and all owner-proof tasks remain deferred. Production Hostinger rollout, deployed dependency inventory and actual hPanel AI Readiness remain separately unverified.
