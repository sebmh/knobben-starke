# Knobben Starke · 12 V wiring manual

An English discussion draft for a proposed rewire, not an as-built record or an installation plan. No equipment or circuit has been verified aboard. A qualified marine electrician must review the design before work.

## Read and print

Open `index.html` in a browser with JavaScript enabled. The files also work together offline. No build, packages, account or external assets are required.

- Start on **G1**. Open a cabin or choose a sheet in the index. Search for a tag such as `W17`, a device or a load. A sheet can be linked directly with `#F1`, for example.
- On **G3**, select a dashed connection to review its proposed function, the facts to confirm with the owner and checks for a marine electrician. Select an illustration for its equipment record. Use the list on a small screen, or focus a line or picture and press Enter or Space. Open a linked sheet and use **G3 overview** to return. **Reset** or Escape clears the trace. The full overview prints regardless of zoom or selection.
- **G3 only:** dashes mean proposed, not verified or energised. `+` is supply, `−` is return and `S` is a signal or control. An open end with `?` marks a missing endpoint, not an outstanding sizing calculation. Outlines represent functional groups, not physical terminals. The original detail sheets keep the G2 conventions.
- Use **Enlarge drawing** and scroll to trace details. **Route list** gives the same references in text. **G2** explains the symbols.
- Use **Print sheet** or **Print all**. Choose A4 landscape, 100% scale, browser headers and footers off. Select Save as PDF for an offline set.
- Print **R2** for the survey and a copy of **R1** per measured segment. Checklist ticks are not saved or transmitted.

## Update the draft

Edit the source on `main` and commit. GitHub Pages serves the repository root. Check the deployed sheet and print preview after each revision.

| Source | Change here |
| --- | --- |
| `register.js` | Revision, equipment, functional routes, branch IDs, load names, review points and measurement fields |
| `linework.js` | Drawing symbols, area plan and shared branch ladder |
| `schematics.js` | Individual bank, charging, engine and dedicated-service drawings |
| `overview.js` | G3 equipment, proposed paths and review notes (`mapConnections`, `mapLoads`). Keep each tag aligned with the register, which supplies the detail links. |
| `manual.js` | Drawing notes, schedules, checklist, sheet order and cross-references |
| `reader.js`, `index.html`, `style.css` | Navigation, page frame, screen and print layout |

Keep route tags stable. For example, editing the name on the `W17` line updates its branch drawing, component entry and route list. Check related prose and the cable page too. `H` and `J` routes can represent several conductors. Only enter reviewed values in `measurements` when they apply to the whole record; otherwise split the record and its drawing references first. A missing value is shown as `?`, never zero or an implied exemption.

If adding routes or sheets, update the register ranges and drawing layout, check every link, then confirm the full print has one page per sheet. The drawing set is public: do not add source documents, scans, personal information, serial numbers, field notes or private file paths, even temporarily.
