# Handoff

Read this before you start work, and update it in every pull request.

## Status

*Last updated: 2026-12-30*

Version one is built on the branch `feature/version-one` and is waiting for review.

| Issue | Topic | State |
| --- | --- | --- |
| #1 | App shell | Built, in review |
| #2 | Step and progress flow | Built, in review |
| #3 | Offline use and reminders | Built, in review |
| #4 | Docs and safety | Built, in review |

## Decisions

- **Plain HTML, CSS, and JavaScript.** No frameworks, build step, or dependencies.
- **The safety notice cannot be dismissed.** Finishing all steps never says that
  equipment is safe.
- **No absolute safety claims.** Step 6 is "Verify isolation", not "zero energy".
  Steps point to the official, machine-specific procedure.
- **"Reviewed", not "done".** Check marks track learning, not real lockout work.
- **Editing a step clears its check mark,** because the new wording has not been
  reviewed yet.
- **Reset clears progress only.** Edited wording is kept.
- **Reminders are off by default,** have no countdown, and appear at the bottom
  of the screen without blocking the page.
- **Offline copy first.** The app loads its saved copy before the network, so it
  works with poor signal. The cost: `VERSION` in `sw.js` must change whenever an
  app file changes.
- **Data stays in `localStorage`** under the key `loto-reminder-v2`. Wording is saved
  only for edited steps, so corrections to the original wording reach everyone else.

## Testing

Tested on 2026-12-30 with an automated run in desktop Chrome, using a phone-size
screen (390 × 844). All checks passed:

- All six steps, Back and Next, check-off, and progress
- Edit, cancel, empty edit refused, original wording restored
- Edits and progress kept after a reload; reset keeps the edits
- Reminders off by default, on time, repeating, and stopping when turned off
- Vibration called only when chosen (simulated, not felt on a device)
- App opens and works with the web server stopped
- Clear messages when storage, offline support, or vibration is missing
- Wording is stored only for edited steps
- Damaged saved data, and double-size text on a 320-pixel screen

**Not tested:** real iPhone or Android devices, Safari, Firefox, screen readers,
and adding the app to a home screen.

### Quick check by hand

1. Go through all six steps and check each one off.
2. Edit a step, reload the page, and confirm that the edit is still there.
3. Reset progress, and confirm that the edit is still there.
4. Turn on reminders for every minute, and wait for one.
5. Wait for "Ready to use offline", turn on airplane mode, and reopen the app.

## Next steps

1. Review and merge the version one pull request.
2. Have a qualified safety person review the six steps. **Required before any
   workplace use.**
3. Choose where to host the app, then test it on a real iPhone and Android phone.

## Questions for the owner

- Is the MIT license right for this project? It is included as a proposal.
- Should the app be hosted on GitHub Pages?
- Who can review the safety wording?

## Working together

- One issue per topic, one branch per change, and a pull request for every change.
- Never commit secrets, personal data, or confidential site procedures.
