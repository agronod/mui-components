## 4.2.0-fix-support-menu-position.0 (2026-12-29)

* feat: place the AgronodSupport menu relative to the button, with menuAlign ([44da6bf](https://github.com/agronod/mui-components/commit/44da6bf))
* 4.1.1 ([1040c75](https://github.com/agronod/mui-components/commit/1040c75))



## <small>4.1.1 (2026-12-10)</small>

* chore: remove Chromatic now the dev-cluster Storybook works (#175) ([59b295c](https://github.com/agronod/mui-components/commit/59b295c)), closes [#175](https://github.com/agronod/mui-components/issues/175)
* 4.1.0 ([a5261c9](https://github.com/agronod/mui-components/commit/a5261c9))



## 4.1.0 (2026-12-10)

* feat: host Storybook in the dev cluster, beside Chromatic (#174) ([7955783](https://github.com/agronod/mui-components/commit/7955783)), closes [#174](https://github.com/agronod/mui-components/issues/174)
* 4.0.0 ([dc51467](https://github.com/agronod/mui-components/commit/dc51467))



## 4.0.0 (2026-11-23)

* 3.0.3 ([3334efd](https://github.com/agronod/mui-components/commit/3334efd))
* feat!: ship images as files, Inter as embedded woff2, and a Vite plugin (GN-05) (#173) ([034a65b](https://github.com/agronod/mui-components/commit/034a65b)), closes [#173](https://github.com/agronod/mui-components/issues/173) [#172](https://github.com/agronod/mui-components/issues/172) [#173](https://github.com/agronod/mui-components/issues/173)


### BREAKING CHANGE

* Vite apps must add agronodMuiComponents() from
@agronod/mui-components/vite to their plugins, or the dev server cannot
find the error page images. header_background is a URL to a file next to
the bundle instead of a data URI. baseTheme's MuiCssBaseline.styleOverrides
is a function instead of a string. The bundle uses import.meta.url, so it
cannot be loaded through a CommonJS transform such as Jest with babel-jest.

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>


## <small>3.0.3 (2026-10-15)</small>

* fix: keep AgronodDialog bottom sheet full width when callers set a paper width (DES-12) (#171) ([ad1f3bf](https://github.com/agronod/mui-components/commit/ad1f3bf)), closes [#171](https://github.com/agronod/mui-components/issues/171)
* 3.0.2 ([a5f04e8](https://github.com/agronod/mui-components/commit/a5f04e8))



## <small>3.0.2 (2026-10-08)</small>

* fix: admin theme checkbox and text button use primary main/medium (DES-11) (#170) ([c6c70bc](https://github.com/agronod/mui-components/commit/c6c70bc)), closes [#170](https://github.com/agronod/mui-components/issues/170)
* 3.0.1 ([a53b688](https://github.com/agronod/mui-components/commit/a53b688))



## <small>3.0.1 (2026-10-05)</small>

* fix: correct AgronodLogo asset to current wordmark (#169) ([d0024fb](https://github.com/agronod/mui-components/commit/d0024fb)), closes [#169](https://github.com/agronod/mui-components/issues/169)
* 3.0.0 ([568bc0b](https://github.com/agronod/mui-components/commit/568bc0b))



## 3.0.0 (2026-10-01)

* 2.0.1 ([0847041](https://github.com/agronod/mui-components/commit/0847041))
* feat!: remove tertiary colour, add Admin theme and data-visualization palette (DES-10) (#168) ([b0c732e](https://github.com/agronod/mui-components/commit/b0c732e)), closes [#168](https://github.com/agronod/mui-components/issues/168)


### BREAKING CHANGE

* `theme.palette.tertiary` and `Button color="tertiary"` are
removed. The burgundy scale is now the primary colour of the new `adminTheme`,
and charts use the new `theme.palette.dataViz` palette (gold, green, blue,
brown, coral, purple with steps 700–100, plus `other`). `BarChart` and
`StackedChart` take `colorScheme="coral"` instead of `"tertiary"`.

Agronod and Admin share component overrides through `createBrandTheme`.
Per-repo migration mapping lives in docs/migrations/remove-tertiary.md.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>

* 3.0.0-feat-remove-tertiary-admin-theme-dataviz-palette.0

* feat: update coral data-viz ramp to the revised Figma steps

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>

* 3.1.0-feat-remove-tertiary-admin-theme-dataviz-palette.0


## <small>2.0.1 (2026-09-21)</small>

* fix: raise form-field placeholder contrast to WCAG 2.2 AA (AG-280) (#167) ([2132d41](https://github.com/agronod/mui-components/commit/2132d41)), closes [#167](https://github.com/agronod/mui-components/issues/167) [#A3A19](https://github.com/agronod/mui-components/issues/A3A19)
* 2.0.0 ([0e6be20](https://github.com/agronod/mui-components/commit/0e6be20))



## 2.0.0 (2026-09-18)

* 1.29.1 ([db80070](https://github.com/agronod/mui-components/commit/db80070))
* feat!: upgrade to Material UI 9, Storybook 10 and security dependencies (#165) ([450e64f](https://github.com/agronod/mui-components/commit/450e64f)), closes [#165](https://github.com/agronod/mui-components/issues/165)


### BREAKING CHANGE

* consuming apps must upgrade @mui/material,
@mui/icons-material and @mui/utils to ^9 and react-router-dom to
^6.30.6, and run the MUI 9 codemods on their own code. React 18 stays
supported. See MIGRATION.md for the step-by-step procedure.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>

* ci: generate CHANGELOG.md in the release workflow

The changelog was a manual README step ("push, pull the version, run
npm run changelog, commit") and went stale twice because the release
workflow pushed the version commit without it.

- release.yml: bump with `npm version --no-git-tag-version`, run
  `npm run changelog -- -u` so the commits since the previous tag land
  under the new version, and commit package.json, package-lock.json and
  CHANGELOG.md together as the version commit. The remote tag is still
  created by the tag action; the GitHub release step is unchanged.
- `-r 0` rebuilds the whole file from tags on every run, so releases
  missed earlier (currently 1.29.0 and 1.29.1) are backfilled on the
  next publish without manual action.
- README: replace the manual procedure with the new behaviour and a
  local preview command.
- steering release context updated to match.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>

* ci: fix prerelease publish and shallow-clone changelog regeneration

First run of the release workflow on Node 24 (run 35220830076) failed
and exposed two problems:

- npm 11 refuses `npm publish` of a prerelease without an explicit
  dist-tag. Publish now uses `--tag next` for versions containing a
  hyphen and `--tag latest` otherwise. Side effect worth having: feat/*
  pre-releases no longer become `latest`, so a plain
  `npm install @agronod/mui-components` keeps resolving to the stable
  release.
- `actions/checkout` clones shallowly with no tags, so the `-r 0`
  changelog regeneration saw no releases and rewrote CHANGELOG.md down
  to 5 lines (1187 deletions in the version commit; not pushed because
  publish failed first). The build checkout now uses `fetch-depth: 0`,
  and the changelog step exits before regenerating if the checkout has
  no tags. Both checkout steps moved to actions/checkout@v4.

MIGRATION.md and the steering release context document the `next`
dist-tag and the fetch-depth requirement.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>

* 2.0.0-feat-mui-9.1

* ci: drop empty unreleased header from generated changelog

The first successful automated run (2.0.0-feat-mui-9.1) wrote an empty
"## Unreleased" section above the release section. With a full-history
checkout the tag action's tag is already at HEAD when the changelog is
generated, so `-r 0` alone writes the new version's section and `-u`
only adds the empty header. Remove the flag; README and steering notes
updated to match.

Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>


## <small>1.29.1 (2026-09-17)</small>

* chore: regenerate changelog and update Chromatic project token (#164) ([e88cf37](https://github.com/agronod/mui-components/commit/e88cf37)), closes [#164](https://github.com/agronod/mui-components/issues/164)
* 1.29.0 ([f9de65c](https://github.com/agronod/mui-components/commit/f9de65c))



## 1.29.0 (2026-09-17)

* feat: update alert styles and semi bold body font (#163) ([4c7bdb5](https://github.com/agronod/mui-components/commit/4c7bdb5)), closes [#163](https://github.com/agronod/mui-components/issues/163)
* 1.28.0 ([9a11977](https://github.com/agronod/mui-components/commit/9a11977))
* Update README.md ([09b6582](https://github.com/agronod/mui-components/commit/09b6582))



## 1.28.0 (2026-05-21)

* feat: add maxValue and maxBarHeight props to VerticalBarChart (#162) ([f5fddc0](https://github.com/agronod/mui-components/commit/f5fddc0)), closes [#162](https://github.com/agronod/mui-components/issues/162)
* 1.27.1 ([ffd71d6](https://github.com/agronod/mui-components/commit/ffd71d6))



## <small>1.27.1 (2026-05-05)</small>

* fix: show less than for small values (#161) ([6a9ce3b](https://github.com/agronod/mui-components/commit/6a9ce3b)), closes [#161](https://github.com/agronod/mui-components/issues/161)
* 1.27.0 ([d1deefa](https://github.com/agronod/mui-components/commit/d1deefa))



## 1.27.0 (2026-03-04)

* feat: add grouped bar chart (AS-3248) (#160) ([48c8ef4](https://github.com/agronod/mui-components/commit/48c8ef4)), closes [#160](https://github.com/agronod/mui-components/issues/160)
* 1.26.1 ([017f7ae](https://github.com/agronod/mui-components/commit/017f7ae))



## <small>1.26.1 (2026-01-30)</small>

* fix: show int 0 as <1 in tooltip (#159) ([dbbcb1e](https://github.com/agronod/mui-components/commit/dbbcb1e)), closes [#159](https://github.com/agronod/mui-components/issues/159)
* 1.26.0 ([5ec2594](https://github.com/agronod/mui-components/commit/5ec2594))



## 1.26.0 (2025-12-17)

* feat: enable click vertical bar chart (#153) ([e83dadc](https://github.com/agronod/mui-components/commit/e83dadc)), closes [#153](https://github.com/agronod/mui-components/issues/153)
* 1.25.3 ([12713e5](https://github.com/agronod/mui-components/commit/12713e5))



## <small>1.25.3 (2025-12-09)</small>

* 1.25.2 ([472e64e](https://github.com/agronod/mui-components/commit/472e64e))
* Fix TypeScript types and expose additional MUI props (#152) ([0998039](https://github.com/agronod/mui-components/commit/0998039)), closes [#152](https://github.com/agronod/mui-components/issues/152)



## <small>1.25.2 (2025-11-13)</small>

* fix: use sorting order of provided data autocomplete (#151) ([f4d9503](https://github.com/agronod/mui-components/commit/f4d9503)), closes [#151](https://github.com/agronod/mui-components/issues/151)
* 1.25.1 ([3e898f0](https://github.com/agronod/mui-components/commit/3e898f0))



## <small>1.25.1 (2025-11-12)</small>

* fix: Alert and Dialog fixes (#150) ([a6e8989](https://github.com/agronod/mui-components/commit/a6e8989)), closes [#150](https://github.com/agronod/mui-components/issues/150)
* 1.25.0 ([63a94a1](https://github.com/agronod/mui-components/commit/63a94a1))



## 1.25.0 (2025-11-12)

* feat: enable grouping in autocomplete (AS-3097) (#149) ([e3e1f94](https://github.com/agronod/mui-components/commit/e3e1f94)), closes [#149](https://github.com/agronod/mui-components/issues/149)
* 1.24.0 ([8ee644a](https://github.com/agronod/mui-components/commit/8ee644a))



## 1.24.0 (2025-10-13)

* feat: added AgronodDialog and fixed bug in AgronodTooltip (#148) ([3e41f0f](https://github.com/agronod/mui-components/commit/3e41f0f)), closes [#148](https://github.com/agronod/mui-components/issues/148)
* fix: generated changelog ([c272df8](https://github.com/agronod/mui-components/commit/c272df8))
* 1.23.0 ([7885107](https://github.com/agronod/mui-components/commit/7885107))



## 1.23.0 (2025-10-06)

* feat: upgrade Material-UI from v5 to v7 (#147) ([a29789b](https://github.com/agronod/mui-components/commit/a29789b)), closes [#147](https://github.com/agronod/mui-components/issues/147)
* 1.22.1 ([f267b7a](https://github.com/agronod/mui-components/commit/f267b7a))



## <small>1.22.1 (2025-10-03)</small>

* fix: deps upgrades, eslint and linting fixing issues (#146) ([1470f8d](https://github.com/agronod/mui-components/commit/1470f8d)), closes [#146](https://github.com/agronod/mui-components/issues/146)
* 1.22.0 ([64f4211](https://github.com/agronod/mui-components/commit/64f4211))



## 1.22.0 (2025-08-26)

* feat: added loading variant to AgronodAlert component (#140) ([ba735b0](https://github.com/agronod/mui-components/commit/ba735b0)), closes [#140](https://github.com/agronod/mui-components/issues/140)
* 1.21.3 ([edc6dca](https://github.com/agronod/mui-components/commit/edc6dca))



## <small>1.21.3 (2025-08-12)</small>

* fix: changed AgronodIcon.tsx  (#145) ([80fcf78](https://github.com/agronod/mui-components/commit/80fcf78)), closes [#145](https://github.com/agronod/mui-components/issues/145)
* 1.21.2 ([5216ed2](https://github.com/agronod/mui-components/commit/5216ed2))



## <small>1.21.2 (2025-08-11)</small>

* fix: warning causes error logs on text field and numeric field (AS-2916) (#144) ([7be1af1](https://github.com/agronod/mui-components/commit/7be1af1)), closes [#144](https://github.com/agronod/mui-components/issues/144)
* 1.21.1 ([28e95fb](https://github.com/agronod/mui-components/commit/28e95fb))



## <small>1.21.1 (2025-07-02)</small>

* fix: added hint colors to agronod, agrosfar and baseTheme (#143) ([68c8edb](https://github.com/agronod/mui-components/commit/68c8edb)), closes [#143](https://github.com/agronod/mui-components/issues/143)
* 1.21.0 ([1198d84](https://github.com/agronod/mui-components/commit/1198d84))



## 1.21.0 (2025-06-23)

* feat: simplify tooltip for horizontal bar chart (#142) ([830bbdc](https://github.com/agronod/mui-components/commit/830bbdc)), closes [#142](https://github.com/agronod/mui-components/issues/142)
* 1.20.13 ([3eb2d8a](https://github.com/agronod/mui-components/commit/3eb2d8a))



## <small>1.20.13 (2025-05-20)</small>

* fix: used svgr instead of svgx vite plugin and updated outlined icons (#141) ([a1dc8d8](https://github.com/agronod/mui-components/commit/a1dc8d8)), closes [#141](https://github.com/agronod/mui-components/issues/141)
* 1.20.12 ([72e9257](https://github.com/agronod/mui-components/commit/72e9257))



## <small>1.20.12 (2025-04-16)</small>

* 1.20.11 ([d9b8d92](https://github.com/agronod/mui-components/commit/d9b8d92))
* reduce padding for cards in mobile (#139) ([ccd9277](https://github.com/agronod/mui-components/commit/ccd9277)), closes [#139](https://github.com/agronod/mui-components/issues/139)



## <small>1.20.11 (2025-03-20)</small>

* 1.20.10 ([8701c81](https://github.com/agronod/mui-components/commit/8701c81))
* changed colors for warning and text fields (#137) ([0354275](https://github.com/agronod/mui-components/commit/0354275)), closes [#137](https://github.com/agronod/mui-components/issues/137)



## <small>1.20.10 (2025-01-29)</small>

* fix: add wordbreak to agronodChip (#135) ([d62b5af](https://github.com/agronod/mui-components/commit/d62b5af)), closes [#135](https://github.com/agronod/mui-components/issues/135)
* 1.20.9 ([27c868a](https://github.com/agronod/mui-components/commit/27c868a))



## <small>1.20.9 (2024-12-18)</small>

* fix: make autocomplete usable with keyboard (#134) ([c9a8c25](https://github.com/agronod/mui-components/commit/c9a8c25)), closes [#134](https://github.com/agronod/mui-components/issues/134)
* 1.20.8 ([ee5470c](https://github.com/agronod/mui-components/commit/ee5470c))



## <small>1.20.8 (2024-12-10)</small>

* fix: improve search functionality in autocomplete (#133) ([03de557](https://github.com/agronod/mui-components/commit/03de557)), closes [#133](https://github.com/agronod/mui-components/issues/133)
* 1.20.7 ([4c20197](https://github.com/agronod/mui-components/commit/4c20197))



## <small>1.20.7 (2024-12-09)</small>

* fix: reset availableOptions if value is empty (#132) ([3c29ddf](https://github.com/agronod/mui-components/commit/3c29ddf)), closes [#132](https://github.com/agronod/mui-components/issues/132)
* 1.20.6 ([531ffdb](https://github.com/agronod/mui-components/commit/531ffdb))



## <small>1.20.6 (2024-11-04)</small>

* fix: adjust tooltip to scroll (#131) ([24a5513](https://github.com/agronod/mui-components/commit/24a5513)), closes [#131](https://github.com/agronod/mui-components/issues/131)
* 1.20.5 ([c7ab133](https://github.com/agronod/mui-components/commit/c7ab133))



## <small>1.20.5 (2024-11-04)</small>

* fix: add a mobile version for support btn (#130) ([aec83bb](https://github.com/agronod/mui-components/commit/aec83bb)), closes [#130](https://github.com/agronod/mui-components/issues/130)
* 1.20.4 ([e51b0a0](https://github.com/agronod/mui-components/commit/e51b0a0))



## <small>1.20.4 (2024-10-15)</small>

* fix: add pointerEvents for safari instead of position (#129) ([436504e](https://github.com/agronod/mui-components/commit/436504e)), closes [#129](https://github.com/agronod/mui-components/issues/129)
* 1.20.3 ([2ec6629](https://github.com/agronod/mui-components/commit/2ec6629))



## <small>1.20.3 (2024-10-15)</small>

* fix: remove position relative for safari (#128) ([45dbb1a](https://github.com/agronod/mui-components/commit/45dbb1a)), closes [#128](https://github.com/agronod/mui-components/issues/128)
* 1.20.2 ([9b48d6f](https://github.com/agronod/mui-components/commit/9b48d6f))



## <small>1.20.2 (2024-10-08)</small>

* fix: issue with open / close logic autocomplete (#126) ([560df9e](https://github.com/agronod/mui-components/commit/560df9e)), closes [#126](https://github.com/agronod/mui-components/issues/126)
* 1.20.1 ([06fb7eb](https://github.com/agronod/mui-components/commit/06fb7eb))



## <small>1.20.1 (2024-09-25)</small>

* fix: add story for alertMessage and move it so always visible (#125) ([e522596](https://github.com/agronod/mui-components/commit/e522596)), closes [#125](https://github.com/agronod/mui-components/issues/125)
* 1.20.0 ([2e398c7](https://github.com/agronod/mui-components/commit/2e398c7))



## 1.20.0 (2024-09-25)

* feat: add agrosfar logo (#123) ([d508524](https://github.com/agronod/mui-components/commit/d508524)), closes [#123](https://github.com/agronod/mui-components/issues/123)
* 1.19.4 ([8244c60](https://github.com/agronod/mui-components/commit/8244c60))



## <small>1.19.4 (2024-09-25)</small>

* fix: add prop for sending jsx to autocompletesearch (#122) ([cc24821](https://github.com/agronod/mui-components/commit/cc24821)), closes [#122](https://github.com/agronod/mui-components/issues/122)
* 1.19.3 ([004d97f](https://github.com/agronod/mui-components/commit/004d97f))



## <small>1.19.3 (2024-09-17)</small>

* fix: disableRipple effect & add missing prop to NumberField (#121) ([ae613af](https://github.com/agronod/mui-components/commit/ae613af)), closes [#121](https://github.com/agronod/mui-components/issues/121)
* 1.19.2 ([d0f646e](https://github.com/agronod/mui-components/commit/d0f646e))



## <small>1.19.2 (2024-09-13)</small>

* fix: default placeholder prop numberfield (#120) ([4efc23d](https://github.com/agronod/mui-components/commit/4efc23d)), closes [#120](https://github.com/agronod/mui-components/issues/120)
* 1.19.1 ([0be2341](https://github.com/agronod/mui-components/commit/0be2341))



## <small>1.19.1 (2024-09-13)</small>

* fix: should default to highlighted (#119) ([a38d884](https://github.com/agronod/mui-components/commit/a38d884)), closes [#119](https://github.com/agronod/mui-components/issues/119)
* 1.19.0 ([d75dcd8](https://github.com/agronod/mui-components/commit/d75dcd8))



## 1.19.0 (2024-09-13)

* feat: migrate components from agrosphere (#118) ([1c1e7e3](https://github.com/agronod/mui-components/commit/1c1e7e3)), closes [#118](https://github.com/agronod/mui-components/issues/118)
* 1.18.1 ([8bc7830](https://github.com/agronod/mui-components/commit/8bc7830))



## <small>1.18.1 (2024-08-30)</small>

* fix: change color on description prop for checkbox (#117) ([d9c9a24](https://github.com/agronod/mui-components/commit/d9c9a24)), closes [#117](https://github.com/agronod/mui-components/issues/117)
* 1.18.0 ([2a288b9](https://github.com/agronod/mui-components/commit/2a288b9))



## 1.18.0 (2024-08-26)

* feat: add description prop to checkbox (#116) ([ff37352](https://github.com/agronod/mui-components/commit/ff37352)), closes [#116](https://github.com/agronod/mui-components/issues/116)
* 1.17.0 ([ac7409a](https://github.com/agronod/mui-components/commit/ac7409a))



## 1.17.0 (2024-08-14)

* feat: adjust rounding and pie chart tooltip (#115) ([188e971](https://github.com/agronod/mui-components/commit/188e971)), closes [#115](https://github.com/agronod/mui-components/issues/115)
* 1.16.0 ([6fe6083](https://github.com/agronod/mui-components/commit/6fe6083))



## 1.16.0 (2024-08-14)

* feat: add gris icon (#114) ([b0389d1](https://github.com/agronod/mui-components/commit/b0389d1)), closes [#114](https://github.com/agronod/mui-components/issues/114)
* 1.15.1 ([2b91b88](https://github.com/agronod/mui-components/commit/2b91b88))



## <small>1.15.1 (2024-08-12)</small>

* fix: add word-break in chart & size for nyckeltalGrid (#113) ([7f58bb9](https://github.com/agronod/mui-components/commit/7f58bb9)), closes [#113](https://github.com/agronod/mui-components/issues/113)
* 1.15.0 ([c49b9c6](https://github.com/agronod/mui-components/commit/c49b9c6))



## 1.15.0 (2024-08-05)

* feat: adjust piechart to show percentage and define sorting (#112) ([1484aa3](https://github.com/agronod/mui-components/commit/1484aa3)), closes [#112](https://github.com/agronod/mui-components/issues/112)
* 1.14.17 ([b6ffaee](https://github.com/agronod/mui-components/commit/b6ffaee))
* push changelog ([6622a72](https://github.com/agronod/mui-components/commit/6622a72))



## <small>1.14.17 (2024-07-02)</small>

* 1.14.16 ([866170b](https://github.com/agronod/mui-components/commit/866170b))
* fix number field width so it supports 100% with tooltip ([af15cfe](https://github.com/agronod/mui-components/commit/af15cfe))



## <small>1.14.16 (2024-07-02)</small>

* 1.14.15 ([b7c6abe](https://github.com/agronod/mui-components/commit/b7c6abe))
* fix tooltip ref ([ddf612f](https://github.com/agronod/mui-components/commit/ddf612f))



## <small>1.14.15 (2024-07-02)</small>

* 1.14.14 ([0f05b0e](https://github.com/agronod/mui-components/commit/0f05b0e))
* fix tooltip error with ref ([8f4ff12](https://github.com/agronod/mui-components/commit/8f4ff12))
* new components update ([d84a589](https://github.com/agronod/mui-components/commit/d84a589))



## <small>1.14.14 (2024-06-30)</small>

* 1.14.13 ([32e65c9](https://github.com/agronod/mui-components/commit/32e65c9))
* fix icon state (#111) ([2815b7f](https://github.com/agronod/mui-components/commit/2815b7f)), closes [#111](https://github.com/agronod/mui-components/issues/111)
* updated changelog ([9253e18](https://github.com/agronod/mui-components/commit/9253e18))



## <small>1.14.13 (2024-06-25)</small>

* 1.14.12 ([30e92d7](https://github.com/agronod/mui-components/commit/30e92d7))
* Feat/pf 804 button support input migration (#109) ([9ee0daa](https://github.com/agronod/mui-components/commit/9ee0daa)), closes [#109](https://github.com/agronod/mui-components/issues/109)



## <small>1.14.12 (2024-06-24)</small>

* 1.14.11 ([4ecadc3](https://github.com/agronod/mui-components/commit/4ecadc3))
* Migrate switch to AgronodSwitch (#110) ([decec4c](https://github.com/agronod/mui-components/commit/decec4c)), closes [#110](https://github.com/agronod/mui-components/issues/110)
* neww changelog ([c6966fc](https://github.com/agronod/mui-components/commit/c6966fc))



## <small>1.14.11 (2024-06-19)</small>

* 1.14.10 ([3605cae](https://github.com/agronod/mui-components/commit/3605cae))
* fix changelog ([76500f2](https://github.com/agronod/mui-components/commit/76500f2))
* Mapping bold variants of typography to p (#108) ([c3e5d5a](https://github.com/agronod/mui-components/commit/c3e5d5a)), closes [#108](https://github.com/agronod/mui-components/issues/108)



## <small>1.14.10 (2024-06-14)</small>

* 1.14.9 ([972bd16](https://github.com/agronod/mui-components/commit/972bd16))
* do not restrict props for link and typography ([e4aa820](https://github.com/agronod/mui-components/commit/e4aa820))
* push changelog ([8eec3d1](https://github.com/agronod/mui-components/commit/8eec3d1))



## <small>1.14.9 (2024-06-14)</small>

* 1.14.8 ([dcf0391](https://github.com/agronod/mui-components/commit/dcf0391))
* add onClickProperty ([0423606](https://github.com/agronod/mui-components/commit/0423606))
* changelog ([a419ec6](https://github.com/agronod/mui-components/commit/a419ec6))



## <small>1.14.8 (2024-06-14)</small>

* 1.14.7 ([8e9ea23](https://github.com/agronod/mui-components/commit/8e9ea23))
* add color property for AgronodTypography ([8bc56a6](https://github.com/agronod/mui-components/commit/8bc56a6))
* push changelog ([e054090](https://github.com/agronod/mui-components/commit/e054090))



## <small>1.14.7 (2024-06-13)</small>

* 1.14.6 ([141908d](https://github.com/agronod/mui-components/commit/141908d))
* add target property to a link ([2aba17c](https://github.com/agronod/mui-components/commit/2aba17c))
* fix changelog ([faeaf7f](https://github.com/agronod/mui-components/commit/faeaf7f))



## <small>1.14.6 (2024-06-13)</small>

* 1.14.5 ([5f9ddbd](https://github.com/agronod/mui-components/commit/5f9ddbd))
* add on click to a link ([28639a8](https://github.com/agronod/mui-components/commit/28639a8))
* changelog ([6568215](https://github.com/agronod/mui-components/commit/6568215))



## <small>1.14.5 (2024-06-13)</small>

* 1.14.3 ([b9cd2ef](https://github.com/agronod/mui-components/commit/b9cd2ef))
* Feat/pf 711 (#107) ([ddc5d0d](https://github.com/agronod/mui-components/commit/ddc5d0d)), closes [#107](https://github.com/agronod/mui-components/issues/107)



## <small>1.14.3 (2024-05-29)</small>

* 1.14.2 ([6d43d49](https://github.com/agronod/mui-components/commit/6d43d49))
* small fix for good alerts ([41b970e](https://github.com/agronod/mui-components/commit/41b970e))



## <small>1.14.2 (2024-05-28)</small>

* 1.14.1 ([e0bf6d6](https://github.com/agronod/mui-components/commit/e0bf6d6))
* small fixes of agronodCard and agronod alert ([3ba61cc](https://github.com/agronod/mui-components/commit/3ba61cc))



## <small>1.14.1 (2024-05-28)</small>

* 1.14.0 ([798a575](https://github.com/agronod/mui-components/commit/798a575))
* small corrections ([5921d18](https://github.com/agronod/mui-components/commit/5921d18))



## 1.14.0 (2024-05-28)

* feat: add filled styles for alert component (#104) ([2aa07da](https://github.com/agronod/mui-components/commit/2aa07da)), closes [#104](https://github.com/agronod/mui-components/issues/104)
* 1.13.6 ([c9d0830](https://github.com/agronod/mui-components/commit/c9d0830))



## <small>1.13.6 (2024-05-27)</small>

* 1.13.5 ([f11516a](https://github.com/agronod/mui-components/commit/f11516a))
* Feat/pf 806 new icons (#106) ([9e32f6d](https://github.com/agronod/mui-components/commit/9e32f6d)), closes [#106](https://github.com/agronod/mui-components/issues/106)



## <small>1.13.5 (2024-05-23)</small>

* 1.13.4 ([f8967ab](https://github.com/agronod/mui-components/commit/f8967ab))
* fix default theme when coming to storybook, fix warning (#105) ([9755fbf](https://github.com/agronod/mui-components/commit/9755fbf)), closes [#105](https://github.com/agronod/mui-components/issues/105)



## <small>1.13.4 (2024-05-22)</small>

* 1.13.3 ([6a1dcaf](https://github.com/agronod/mui-components/commit/6a1dcaf))
* Feat/update versions (#103) ([9695511](https://github.com/agronod/mui-components/commit/9695511)), closes [#103](https://github.com/agronod/mui-components/issues/103)



## <small>1.13.3 (2024-05-16)</small>

* 1.13.2 ([7e306b4](https://github.com/agronod/mui-components/commit/7e306b4))
* stil same fix ([c59113d](https://github.com/agronod/mui-components/commit/c59113d))



## <small>1.13.2 (2024-05-16)</small>

* 1.13.1 ([2c84452](https://github.com/agronod/mui-components/commit/2c84452))
* small scroll fix ([b2a09cf](https://github.com/agronod/mui-components/commit/b2a09cf))



## <small>1.13.1 (2024-05-16)</small>

* 1.13.0 ([bc60369](https://github.com/agronod/mui-components/commit/bc60369))
* small fix ([85c4f1c](https://github.com/agronod/mui-components/commit/85c4f1c))



## 1.13.0 (2024-05-16)

* feat: add skeleton to chart (#101) ([bb07073](https://github.com/agronod/mui-components/commit/bb07073)), closes [#101](https://github.com/agronod/mui-components/issues/101)
* 1.12.20 ([78e2ef1](https://github.com/agronod/mui-components/commit/78e2ef1))



## <small>1.12.20 (2024-05-13)</small>

* 1.12.19 ([1c940ca](https://github.com/agronod/mui-components/commit/1c940ca))
* update modal name and properties (#102) ([902b748](https://github.com/agronod/mui-components/commit/902b748)), closes [#102](https://github.com/agronod/mui-components/issues/102)



## <small>1.12.19 (2024-05-07)</small>

* 1.12.18 ([92f2cf4](https://github.com/agronod/mui-components/commit/92f2cf4))
* small fix ([1ce1127](https://github.com/agronod/mui-components/commit/1ce1127))



## <small>1.12.18 (2024-05-07)</small>

* 1.12.17 ([4d54126](https://github.com/agronod/mui-components/commit/4d54126))
* upgrade not found page ([1614f13](https://github.com/agronod/mui-components/commit/1614f13))



## <small>1.12.17 (2024-05-06)</small>

* 1.12.16 ([c42112c](https://github.com/agronod/mui-components/commit/c42112c))
* update chip ([dc44d7b](https://github.com/agronod/mui-components/commit/dc44d7b))



## <small>1.12.16 (2024-05-06)</small>

* 1.12.15 ([0697345](https://github.com/agronod/mui-components/commit/0697345))
* fix checkbox for safari ([22208d3](https://github.com/agronod/mui-components/commit/22208d3))



## <small>1.12.15 (2024-05-06)</small>

* 1.12.14 ([88e381d](https://github.com/agronod/mui-components/commit/88e381d))
* add id prop ([6aa3df1](https://github.com/agronod/mui-components/commit/6aa3df1))



## <small>1.12.14 (2024-04-30)</small>

* 1.12.13 ([71bfc4e](https://github.com/agronod/mui-components/commit/71bfc4e))
* fix color ([fc46893](https://github.com/agronod/mui-components/commit/fc46893))



## <small>1.12.13 (2024-04-30)</small>

* 1.12.12 ([35aa534](https://github.com/agronod/mui-components/commit/35aa534))
* add controling padding ([6e27dc5](https://github.com/agronod/mui-components/commit/6e27dc5))



## <small>1.12.12 (2024-04-28)</small>

* 1.12.11 ([b8f676e](https://github.com/agronod/mui-components/commit/b8f676e))
* Feat/search autocomplete (#100) ([dc5a168](https://github.com/agronod/mui-components/commit/dc5a168)), closes [#100](https://github.com/agronod/mui-components/issues/100)



## <small>1.12.11 (2024-04-05)</small>

* 1.12.10 ([739f027](https://github.com/agronod/mui-components/commit/739f027))
* expose chip ([bd4a55c](https://github.com/agronod/mui-components/commit/bd4a55c))



## <small>1.12.10 (2024-04-05)</small>

* 1.12.9 ([6d96136](https://github.com/agronod/mui-components/commit/6d96136))
* add chip component, fix whitespace for menu items ([74eb134](https://github.com/agronod/mui-components/commit/74eb134))



## <small>1.12.9 (2024-03-13)</small>

* 1.12.8 ([65ac4aa](https://github.com/agronod/mui-components/commit/65ac4aa))
* small fix ([0de6e34](https://github.com/agronod/mui-components/commit/0de6e34))



## <small>1.12.8 (2024-03-13)</small>

* 1.12.7 ([32054df](https://github.com/agronod/mui-components/commit/32054df))
* update color story padding ([e541d8b](https://github.com/agronod/mui-components/commit/e541d8b))



## <small>1.12.7 (2024-03-12)</small>

* fix build ([318fc8b](https://github.com/agronod/mui-components/commit/318fc8b))



## <small>1.12.6 (2024-03-12)</small>

* fix props ([3d509aa](https://github.com/agronod/mui-components/commit/3d509aa))



## <small>1.12.5 (2024-03-12)</small>

* small fix ([da8063a](https://github.com/agronod/mui-components/commit/da8063a))



## <small>1.12.4 (2024-03-12)</small>

* 1.12.3 ([ac33800](https://github.com/agronod/mui-components/commit/ac33800))
* add card component, fix some paddings ([94910f7](https://github.com/agronod/mui-components/commit/94910f7))



## <small>1.12.3 (2024-03-08)</small>

* 1.12.2 ([349eb66](https://github.com/agronod/mui-components/commit/349eb66))
* fix small issues (#99) ([9fbf5b1](https://github.com/agronod/mui-components/commit/9fbf5b1)), closes [#99](https://github.com/agronod/mui-components/issues/99)



## <small>1.12.2 (2024-03-06)</small>

* 1.12.1 ([87a061a](https://github.com/agronod/mui-components/commit/87a061a))
* Feat/colors update (#98) ([073abf0](https://github.com/agronod/mui-components/commit/073abf0)), closes [#98](https://github.com/agronod/mui-components/issues/98)



## <small>1.12.1 (2024-02-28)</small>

* fix: add warning-icon & modify some css for formHelperText (#96) ([e58900b](https://github.com/agronod/mui-components/commit/e58900b)), closes [#96](https://github.com/agronod/mui-components/issues/96)
* fix: resolve conflict ([610e6a7](https://github.com/agronod/mui-components/commit/610e6a7))
* 1.12.0 ([d9f558d](https://github.com/agronod/mui-components/commit/d9f558d))



## 1.12.0 (2024-02-28)

* feat: fix security issues (#97) ([1b77d19](https://github.com/agronod/mui-components/commit/1b77d19)), closes [#97](https://github.com/agronod/mui-components/issues/97)
* 1.11.7 ([94ea552](https://github.com/agronod/mui-components/commit/94ea552))



## <small>1.11.7 (2024-02-15)</small>

* 1.11.6 ([222c5bb](https://github.com/agronod/mui-components/commit/222c5bb))
* Feat/pf 675 notfound page (#95) ([4f89cb9](https://github.com/agronod/mui-components/commit/4f89cb9)), closes [#95](https://github.com/agronod/mui-components/issues/95)



## <small>1.11.6 (2024-02-13)</small>

* fix: bug with the tooltip (#94) ([1e3ce45](https://github.com/agronod/mui-components/commit/1e3ce45)), closes [#94](https://github.com/agronod/mui-components/issues/94)
* 1.11.5 ([9c9cd56](https://github.com/agronod/mui-components/commit/9c9cd56))



## <small>1.11.5 (2024-02-13)</small>

* fix: show hovereffect when selectedId (#93) ([cc59891](https://github.com/agronod/mui-components/commit/cc59891)), closes [#93](https://github.com/agronod/mui-components/issues/93)
* 1.11.4 ([f380d2b](https://github.com/agronod/mui-components/commit/f380d2b))



## <small>1.11.4 (2024-02-13)</small>

* fix: add hover effect verticalchart & handle if less then 4 bars (#92) ([182b9e2](https://github.com/agronod/mui-components/commit/182b9e2)), closes [#92](https://github.com/agronod/mui-components/issues/92)
* 1.11.3 ([0f59621](https://github.com/agronod/mui-components/commit/0f59621))



## <small>1.11.3 (2024-02-12)</small>

* 1.11.2 ([baa9f49](https://github.com/agronod/mui-components/commit/baa9f49))
* support modal fix (#91) ([f2fab8c](https://github.com/agronod/mui-components/commit/f2fab8c)), closes [#91](https://github.com/agronod/mui-components/issues/91)



## <small>1.11.2 (2024-02-12)</small>

* 1.11.1 ([107484e](https://github.com/agronod/mui-components/commit/107484e))
* Feat/pf 675 input number update (#90) ([6b2eb62](https://github.com/agronod/mui-components/commit/6b2eb62)), closes [#90](https://github.com/agronod/mui-components/issues/90)



## <small>1.11.1 (2024-02-12)</small>

* fix: update chart css & add icons (#88) ([98f377c](https://github.com/agronod/mui-components/commit/98f377c)), closes [#88](https://github.com/agronod/mui-components/issues/88)
* 1.11.0 ([2818021](https://github.com/agronod/mui-components/commit/2818021))



## 1.11.0 (2024-02-07)

* feat: piechart & barchart (#87) ([9370cc3](https://github.com/agronod/mui-components/commit/9370cc3)), closes [#87](https://github.com/agronod/mui-components/issues/87)
* 1.10.0 ([b6ae352](https://github.com/agronod/mui-components/commit/b6ae352))



## 1.10.0 (2024-01-08)

* feat: allow specifying decimals nyckeltal (#85) ([58ca52d](https://github.com/agronod/mui-components/commit/58ca52d)), closes [#85](https://github.com/agronod/mui-components/issues/85)
* 1.9.14 ([6553cf7](https://github.com/agronod/mui-components/commit/6553cf7))



## <small>1.9.14 (2024-01-05)</small>

* 1.9.13 ([e839b40](https://github.com/agronod/mui-components/commit/e839b40))
* changed some values for types based on figma (#83) ([0982e63](https://github.com/agronod/mui-components/commit/0982e63)), closes [#83](https://github.com/agronod/mui-components/issues/83)



## <small>1.9.13 (2024-01-03)</small>

* 1.9.12 ([5adc2d4](https://github.com/agronod/mui-components/commit/5adc2d4))
* added darker color for agrosphere darkmode buttons (#82) ([82695b3](https://github.com/agronod/mui-components/commit/82695b3)), closes [#82](https://github.com/agronod/mui-components/issues/82)



## <small>1.9.12 (2024-01-03)</small>

* 1.9.11 ([5638154](https://github.com/agronod/mui-components/commit/5638154))
* changed colors and borders for buttons (#81) ([a9f1b1e](https://github.com/agronod/mui-components/commit/a9f1b1e)), closes [#81](https://github.com/agronod/mui-components/issues/81)



## <small>1.9.11 (2023-12-21)</small>

* 1.9.10 ([69c54a5](https://github.com/agronod/mui-components/commit/69c54a5))
* change checkbox outline ([7594a95](https://github.com/agronod/mui-components/commit/7594a95))



## <small>1.9.10 (2023-12-21)</small>

* 1.9.9 ([b3cb54f](https://github.com/agronod/mui-components/commit/b3cb54f))
* small fix for outline switch ([ba3a016](https://github.com/agronod/mui-components/commit/ba3a016))



## <small>1.9.9 (2023-12-21)</small>

* 1.9.8 ([544ade0](https://github.com/agronod/mui-components/commit/544ade0))
* Feat/pf 607 new graphical profile (#80) ([365d47b](https://github.com/agronod/mui-components/commit/365d47b)), closes [#80](https://github.com/agronod/mui-components/issues/80)



## <small>1.9.8 (2023-12-05)</small>

* fix: add cardMaxWidth prop to modal (#79) ([f1d9500](https://github.com/agronod/mui-components/commit/f1d9500)), closes [#79](https://github.com/agronod/mui-components/issues/79)
* 1.9.7 ([9360c25](https://github.com/agronod/mui-components/commit/9360c25))



## <small>1.9.7 (2023-12-04)</small>

* 1.9.6 ([2448c9f](https://github.com/agronod/mui-components/commit/2448c9f))
* add key ([7634eab](https://github.com/agronod/mui-components/commit/7634eab))



## <small>1.9.6 (2023-11-29)</small>

* fix: updated beta logo (#77) ([33ab9b7](https://github.com/agronod/mui-components/commit/33ab9b7)), closes [#77](https://github.com/agronod/mui-components/issues/77)
* 1.9.5 ([2f1fcf0](https://github.com/agronod/mui-components/commit/2f1fcf0))



## <small>1.9.5 (2023-11-29)</small>

* 1.9.4 ([daade5a](https://github.com/agronod/mui-components/commit/daade5a))
* small fix ([c2e2807](https://github.com/agronod/mui-components/commit/c2e2807))



## <small>1.9.4 (2023-11-29)</small>

* 1.9.3 ([99018c8](https://github.com/agronod/mui-components/commit/99018c8))
* export component ([865b2da](https://github.com/agronod/mui-components/commit/865b2da))



## <small>1.9.3 (2023-11-29)</small>

* 1.9.2 ([a2312a8](https://github.com/agronod/mui-components/commit/a2312a8))
* add support button (#76) ([a733c17](https://github.com/agronod/mui-components/commit/a733c17)), closes [#76](https://github.com/agronod/mui-components/issues/76)



## <small>1.9.2 (2023-11-27)</small>

* 1.9.1 ([8bbff24](https://github.com/agronod/mui-components/commit/8bbff24))
* fix small typo (#75) ([5a7fdd1](https://github.com/agronod/mui-components/commit/5a7fdd1)), closes [#75](https://github.com/agronod/mui-components/issues/75)



## <small>1.9.1 (2023-11-24)</small>

* fix: adjust react props (#74) ([a05800a](https://github.com/agronod/mui-components/commit/a05800a)), closes [#74](https://github.com/agronod/mui-components/issues/74)
* 1.9.0 ([413f1b1](https://github.com/agronod/mui-components/commit/413f1b1))



## 1.9.0 (2023-11-24)

* feat: add beta logo (#73) ([60d0e72](https://github.com/agronod/mui-components/commit/60d0e72)), closes [#73](https://github.com/agronod/mui-components/issues/73)
* 1.8.0 ([9c9dc95](https://github.com/agronod/mui-components/commit/9c9dc95))



## 1.8.0 (2023-11-24)

* feat: enable stacked bar charts (#72) ([eab4c50](https://github.com/agronod/mui-components/commit/eab4c50)), closes [#72](https://github.com/agronod/mui-components/issues/72)
* 1.7.17 ([3d04eb8](https://github.com/agronod/mui-components/commit/3d04eb8))



## <small>1.7.17 (2023-10-19)</small>

* 1.7.16 ([d6c9c8b](https://github.com/agronod/mui-components/commit/d6c9c8b))
* Fix/update storybook (#71) ([14f0075](https://github.com/agronod/mui-components/commit/14f0075)), closes [#71](https://github.com/agronod/mui-components/issues/71)



## <small>1.7.16 (2023-10-18)</small>

* 1.7.15 ([e7282b0](https://github.com/agronod/mui-components/commit/e7282b0))
* Feat/pf 490 (#70) ([e5ed226](https://github.com/agronod/mui-components/commit/e5ed226)), closes [#70](https://github.com/agronod/mui-components/issues/70)



## <small>1.7.15 (2023-10-10)</small>

* 1.7.14 ([d669075](https://github.com/agronod/mui-components/commit/d669075))
* Fix/update storybook version (#69) ([16819c0](https://github.com/agronod/mui-components/commit/16819c0)), closes [#69](https://github.com/agronod/mui-components/issues/69)



## <small>1.7.14 (2023-10-06)</small>

* 1.7.13 ([8e490bf](https://github.com/agronod/mui-components/commit/8e490bf))
* delete all files for dark mode, revert changes (#68) ([4c65ae5](https://github.com/agronod/mui-components/commit/4c65ae5)), closes [#68](https://github.com/agronod/mui-components/issues/68)



## <small>1.7.13 (2023-10-06)</small>

* 1.7.12 ([f6c1f91](https://github.com/agronod/mui-components/commit/f6c1f91))
* fix try 2 (#67) ([280fbd8](https://github.com/agronod/mui-components/commit/280fbd8)), closes [#67](https://github.com/agronod/mui-components/issues/67)



## <small>1.7.12 (2023-10-06)</small>

* 1.7.11 ([dd62617](https://github.com/agronod/mui-components/commit/dd62617))
* remove latest changes (#66) ([575230b](https://github.com/agronod/mui-components/commit/575230b)), closes [#66](https://github.com/agronod/mui-components/issues/66)



## <small>1.7.11 (2023-10-04)</small>

* 1.7.10 ([1d4609c](https://github.com/agronod/mui-components/commit/1d4609c))
* Feat/a20 blfh 1329 dark background button (#65) ([477b751](https://github.com/agronod/mui-components/commit/477b751)), closes [#65](https://github.com/agronod/mui-components/issues/65)



## <small>1.7.10 (2023-10-03)</small>

* 1.7.9 ([5e1fe62](https://github.com/agronod/mui-components/commit/5e1fe62))
* Feat/pf 476 close modal on esc (#64) ([1ba13f6](https://github.com/agronod/mui-components/commit/1ba13f6)), closes [#64](https://github.com/agronod/mui-components/issues/64)



## <small>1.7.9 (2023-09-27)</small>

* 1.7.8 ([88a5262](https://github.com/agronod/mui-components/commit/88a5262))
* update modal card title (#63) ([8a497a3](https://github.com/agronod/mui-components/commit/8a497a3)), closes [#63](https://github.com/agronod/mui-components/issues/63)



## <small>1.7.8 (2023-09-25)</small>

* 1.7.7 ([b52b1ca](https://github.com/agronod/mui-components/commit/b52b1ca))
* fix double (#62) ([e8b1f6c](https://github.com/agronod/mui-components/commit/e8b1f6c)), closes [#62](https://github.com/agronod/mui-components/issues/62)



## <small>1.7.7 (2023-09-25)</small>

* 1.7.6 ([993b2f9](https://github.com/agronod/mui-components/commit/993b2f9))
* export indicator (#61) ([69e8005](https://github.com/agronod/mui-components/commit/69e8005)), closes [#61](https://github.com/agronod/mui-components/issues/61)



## <small>1.7.6 (2023-09-25)</small>

* 1.7.5 ([9e422ee](https://github.com/agronod/mui-components/commit/9e422ee))
* Feat/pf pf 206 add options to storybook modal (#59) ([7020383](https://github.com/agronod/mui-components/commit/7020383)), closes [#59](https://github.com/agronod/mui-components/issues/59)



## <small>1.7.5 (2023-09-21)</small>

* fix: remove boxShadow from nyckeltal (#58) ([9a6f3e3](https://github.com/agronod/mui-components/commit/9a6f3e3)), closes [#58](https://github.com/agronod/mui-components/issues/58)
* 1.7.4 ([4b360c9](https://github.com/agronod/mui-components/commit/4b360c9))



## <small>1.7.4 (2023-09-11)</small>

* 1.7.3 ([7dd7a40](https://github.com/agronod/mui-components/commit/7dd7a40))
* Feat/pf 381 storybook fix (#57) ([7dba61d](https://github.com/agronod/mui-components/commit/7dba61d)), closes [#57](https://github.com/agronod/mui-components/issues/57)



## <small>1.7.3 (2023-09-05)</small>

* fix: remove fixed height on helperText & remove flex in tooltip (#56) ([71cc4e2](https://github.com/agronod/mui-components/commit/71cc4e2)), closes [#56](https://github.com/agronod/mui-components/issues/56)
* 1.7.2 ([5139113](https://github.com/agronod/mui-components/commit/5139113))



## <small>1.7.2 (2023-08-31)</small>

* 1.7.1 ([5065c12](https://github.com/agronod/mui-components/commit/5065c12))
* value for dynamic windows (#55) ([5d3db02](https://github.com/agronod/mui-components/commit/5d3db02)), closes [#55](https://github.com/agronod/mui-components/issues/55)



## <small>1.7.1 (2023-07-04)</small>

* 1.7.0 ([e78937a](https://github.com/agronod/mui-components/commit/e78937a))
* Add tertiary colors (#54) ([680411a](https://github.com/agronod/mui-components/commit/680411a)), closes [#54](https://github.com/agronod/mui-components/issues/54)



## 1.7.0 (2023-07-03)

* feat: add custom tooltip component, add it to Nyckeltal (#53) ([1460880](https://github.com/agronod/mui-components/commit/1460880)), closes [#53](https://github.com/agronod/mui-components/issues/53)
* 1.6.7 ([ad70554](https://github.com/agronod/mui-components/commit/ad70554))



## <small>1.6.7 (2023-06-30)</small>

* 1.6.6 ([cd124bb](https://github.com/agronod/mui-components/commit/cd124bb))
* declare type for custom palette properties (#52) ([3d8e8dd](https://github.com/agronod/mui-components/commit/3d8e8dd)), closes [#52](https://github.com/agronod/mui-components/issues/52)



## <small>1.6.6 (2023-06-21)</small>

* fix: move several components to agrosphere project, create tsx stories (#51) ([9ba5900](https://github.com/agronod/mui-components/commit/9ba5900)), closes [#51](https://github.com/agronod/mui-components/issues/51)
* 1.6.5 ([cc0ee98](https://github.com/agronod/mui-components/commit/cc0ee98))



## <small>1.6.5 (2023-06-13)</small>

* fix: container responsive (#50) ([c3bea9d](https://github.com/agronod/mui-components/commit/c3bea9d)), closes [#50](https://github.com/agronod/mui-components/issues/50)
* 1.6.4 ([b95aff0](https://github.com/agronod/mui-components/commit/b95aff0))



## <small>1.6.4 (2023-06-12)</small>

* 1.6.3 ([51e18c0](https://github.com/agronod/mui-components/commit/51e18c0))
* fix button on hover (#49) ([41cbaea](https://github.com/agronod/mui-components/commit/41cbaea)), closes [#49](https://github.com/agronod/mui-components/issues/49)



## <small>1.6.3 (2023-06-09)</small>

* fix: responsive changes to nyckeltalgrid (#48) ([90f3f49](https://github.com/agronod/mui-components/commit/90f3f49)), closes [#48](https://github.com/agronod/mui-components/issues/48)
* 1.6.2 ([48ebb0e](https://github.com/agronod/mui-components/commit/48ebb0e))



## <small>1.6.2 (2023-06-08)</small>

* fix: nyckeltal & tooltip props (#47) ([0528785](https://github.com/agronod/mui-components/commit/0528785)), closes [#47](https://github.com/agronod/mui-components/issues/47)
* 1.6.1 ([80ea791](https://github.com/agronod/mui-components/commit/80ea791))



## <small>1.6.1 (2023-06-02)</small>

* 1.6.0 ([64ee2b4](https://github.com/agronod/mui-components/commit/64ee2b4))
* fix modal view to have scroll on max height (#46) ([97f98d1](https://github.com/agronod/mui-components/commit/97f98d1)), closes [#46](https://github.com/agronod/mui-components/issues/46)



## 1.6.0 (2023-06-01)

* feat: chart tooltip (#33) ([b4ce96c](https://github.com/agronod/mui-components/commit/b4ce96c)), closes [#33](https://github.com/agronod/mui-components/issues/33)
* 1.5.10 ([f5fbdab](https://github.com/agronod/mui-components/commit/f5fbdab))



## <small>1.5.10 (2023-05-29)</small>

* 1.5.9 ([8307be1](https://github.com/agronod/mui-components/commit/8307be1))
* fixed styling for switch and outline buttons (#45) ([4a08426](https://github.com/agronod/mui-components/commit/4a08426)), closes [#45](https://github.com/agronod/mui-components/issues/45)



## <small>1.5.9 (2023-05-26)</small>

* fix: clean-up & add correct styles to alert (#44) ([62e338e](https://github.com/agronod/mui-components/commit/62e338e)), closes [#44](https://github.com/agronod/mui-components/issues/44)
* 1.5.8 ([67d0ab5](https://github.com/agronod/mui-components/commit/67d0ab5))



## <small>1.5.8 (2023-05-24)</small>

* 1.5.7 ([56cf6d1](https://github.com/agronod/mui-components/commit/56cf6d1))
* feat/add switch stories and styles in base theme (#43) ([59975cd](https://github.com/agronod/mui-components/commit/59975cd)), closes [#43](https://github.com/agronod/mui-components/issues/43)



## <small>1.5.7 (2023-05-23)</small>

* 1.5.6 ([4e4286b](https://github.com/agronod/mui-components/commit/4e4286b))
* Feat -Add modal component to storybook (#42) ([1c47e6b](https://github.com/agronod/mui-components/commit/1c47e6b)), closes [#42](https://github.com/agronod/mui-components/issues/42)



## <small>1.5.6 (2023-05-12)</small>

* 1.5.5 ([3ca89ac](https://github.com/agronod/mui-components/commit/3ca89ac))
* fix changed colors of input fields and checkboxes (#41) ([cebb39a](https://github.com/agronod/mui-components/commit/cebb39a)), closes [#41](https://github.com/agronod/mui-components/issues/41)



## <small>1.5.5 (2023-05-11)</small>

* fix: default style rules for LoadingCircular (#40) ([a9f79b6](https://github.com/agronod/mui-components/commit/a9f79b6)), closes [#40](https://github.com/agronod/mui-components/issues/40)
* 1.5.4 ([ce70ad7](https://github.com/agronod/mui-components/commit/ce70ad7))



## <small>1.5.4 (2023-05-10)</small>

* 1.5.3 ([95b92d0](https://github.com/agronod/mui-components/commit/95b92d0))
* fix name pallete to palette, button contained hover states (#39) ([24c9edc](https://github.com/agronod/mui-components/commit/24c9edc)), closes [#39](https://github.com/agronod/mui-components/issues/39)



## <small>1.5.3 (2023-05-08)</small>

* 1.5.2 ([ddffc88](https://github.com/agronod/mui-components/commit/ddffc88))
* Fixade färger på knapparna (#38) ([6cb1b40](https://github.com/agronod/mui-components/commit/6cb1b40)), closes [#38](https://github.com/agronod/mui-components/issues/38)



## <small>1.5.2 (2023-05-05)</small>

* 1.5.1 ([5106980](https://github.com/agronod/mui-components/commit/5106980))
* Fix/add custom types (#37) ([8d074e2](https://github.com/agronod/mui-components/commit/8d074e2)), closes [#37](https://github.com/agronod/mui-components/issues/37)



## <small>1.5.1 (2023-05-05)</small>

* 1.5.0 ([bd9ae66](https://github.com/agronod/mui-components/commit/bd9ae66))
* Feat/pf 54 add storybook components needed (#34) ([6653818](https://github.com/agronod/mui-components/commit/6653818)), closes [#34](https://github.com/agronod/mui-components/issues/34)



## 1.5.0 (2023-05-05)

* feat: custom header logo (#36) ([7f5fa9f](https://github.com/agronod/mui-components/commit/7f5fa9f)), closes [#36](https://github.com/agronod/mui-components/issues/36)
* 1.4.4 ([b056652](https://github.com/agronod/mui-components/commit/b056652))



## <small>1.4.4 (2023-05-04)</small>

* fix: add breakpoints for header component (#35) ([187d7ce](https://github.com/agronod/mui-components/commit/187d7ce)), closes [#35](https://github.com/agronod/mui-components/issues/35)
* 1.4.3 ([732fec0](https://github.com/agronod/mui-components/commit/732fec0))



## <small>1.4.3 (2023-04-17)</small>

* 1.3.3 ([96bcd29](https://github.com/agronod/mui-components/commit/96bcd29))



## <small>1.3.3 (2023-04-17)</small>

* 1.3.2 ([df0dc81](https://github.com/agronod/mui-components/commit/df0dc81))



## <small>1.3.2 (2023-04-17)</small>

* add release action ([b10cb1b](https://github.com/agronod/mui-components/commit/b10cb1b))
* Feat/ci publish (#31) ([32e66fb](https://github.com/agronod/mui-components/commit/32e66fb)), closes [#31](https://github.com/agronod/mui-components/issues/31)
* update release action ([67215d8](https://github.com/agronod/mui-components/commit/67215d8))
* fix: small tweaks and publish package (#32) ([6eca61f](https://github.com/agronod/mui-components/commit/6eca61f)), closes [#32](https://github.com/agronod/mui-components/issues/32)
* docs: updating package (#29) ([7e86196](https://github.com/agronod/mui-components/commit/7e86196)), closes [#29](https://github.com/agronod/mui-components/issues/29)



## 1.3.0 (2023-03-28)

* fix: add agronod logo to header & default width on container (#7) ([e567e19](https://github.com/agronod/mui-components/commit/e567e19)), closes [#7](https://github.com/agronod/mui-components/issues/7)
* fix: add vertical option to barchart and improve the story a bit (#28) ([5cb3ab3](https://github.com/agronod/mui-components/commit/5cb3ab3)), closes [#28](https://github.com/agronod/mui-components/issues/28)
* fix: boxShadow props for pdf-view (#19) ([94aac85](https://github.com/agronod/mui-components/commit/94aac85)), closes [#19](https://github.com/agronod/mui-components/issues/19)
* fix: bump minor version (#30) ([0ca66f3](https://github.com/agronod/mui-components/commit/0ca66f3)), closes [#30](https://github.com/agronod/mui-components/issues/30)
* fix: change radio dot size ([fc535bb](https://github.com/agronod/mui-components/commit/fc535bb))
* fix: change to of-type pseudo class ([d738d0a](https://github.com/agronod/mui-components/commit/d738d0a))
* fix: correct type (#12) ([01e5c5a](https://github.com/agronod/mui-components/commit/01e5c5a)), closes [#12](https://github.com/agronod/mui-components/issues/12)
* fix: ErrorBoundary ([51fc37e](https://github.com/agronod/mui-components/commit/51fc37e))
* fix: height on button & updated color on tabs (#5) ([384f50f](https://github.com/agronod/mui-components/commit/384f50f)), closes [#5](https://github.com/agronod/mui-components/issues/5)
* fix: muibutton disabled ([12cd6fd](https://github.com/agronod/mui-components/commit/12cd6fd))
* fix: new changes for nyckeltal, add some media queries (#11) ([18ec61f](https://github.com/agronod/mui-components/commit/18ec61f)), closes [#11](https://github.com/agronod/mui-components/issues/11)
* fix: nyckeltal types should not be optional (#13) ([8d9b4cc](https://github.com/agronod/mui-components/commit/8d9b4cc)), closes [#13](https://github.com/agronod/mui-components/issues/13)
* fix: remove width and height (#21) ([48b5ebe](https://github.com/agronod/mui-components/commit/48b5ebe)), closes [#21](https://github.com/agronod/mui-components/issues/21)
* fix: revert changes for the agronodlogo, will fix later (#9) ([7488252](https://github.com/agronod/mui-components/commit/7488252)), closes [#9](https://github.com/agronod/mui-components/issues/9)
* fix: run in node > 16 ([7d2a0cf](https://github.com/agronod/mui-components/commit/7d2a0cf))
* fix: start script for node<17 (#27) ([28a79ba](https://github.com/agronod/mui-components/commit/28a79ba)), closes [#27](https://github.com/agronod/mui-components/issues/27)
* fix: the actual fix... ([8e1aa36](https://github.com/agronod/mui-components/commit/8e1aa36))
* fix: update readme and tsconfig to work with vite (#1) ([c6f3ee3](https://github.com/agronod/mui-components/commit/c6f3ee3)), closes [#1](https://github.com/agronod/mui-components/issues/1)
* fix: updates to work with react 18 ([fb95451](https://github.com/agronod/mui-components/commit/fb95451))
* fix: vertical stepper active color ([e0db2ed](https://github.com/agronod/mui-components/commit/e0db2ed))
* fix: white border color in vertical stepper ([9143e4c](https://github.com/agronod/mui-components/commit/9143e4c))
* A20BOL-65 input alerts (#22) ([58deffb](https://github.com/agronod/mui-components/commit/58deffb)), closes [#22](https://github.com/agronod/mui-components/issues/22)
* add overline to font story ([d4e6eb1](https://github.com/agronod/mui-components/commit/d4e6eb1))
* bump and publish version 1.1.1 ([879fcc0](https://github.com/agronod/mui-components/commit/879fcc0))
* bump to 1.1.0 ([412fde7](https://github.com/agronod/mui-components/commit/412fde7))
* Bump to React 18 and switch CRA to Vite (#17) ([16f3085](https://github.com/agronod/mui-components/commit/16f3085)), closes [#17](https://github.com/agronod/mui-components/issues/17)
* children on bar charts is optional ([614e3c0](https://github.com/agronod/mui-components/commit/614e3c0))
* docs linting ([16ec3cb](https://github.com/agronod/mui-components/commit/16ec3cb))
* enable vertical stepper title ([00647a1](https://github.com/agronod/mui-components/commit/00647a1))
* expose more components ([bc068e5](https://github.com/agronod/mui-components/commit/bc068e5))
* fix font (#20) ([9b94159](https://github.com/agronod/mui-components/commit/9b94159)), closes [#20](https://github.com/agronod/mui-components/issues/20)
* fix react-router-dom to 6.3.0 ([f382e11](https://github.com/agronod/mui-components/commit/f382e11))
* Fix/npm package fix (#25) ([4c7fa79](https://github.com/agronod/mui-components/commit/4c7fa79)), closes [#25](https://github.com/agronod/mui-components/issues/25)
* include .npmrc ([3f5099e](https://github.com/agronod/mui-components/commit/3f5099e))
* publish 1.1.3 ([78b7eeb](https://github.com/agronod/mui-components/commit/78b7eeb))
* publish 1.2.2 ([02fb533](https://github.com/agronod/mui-components/commit/02fb533))
* publish package 1.0.0 ([5a6cc58](https://github.com/agronod/mui-components/commit/5a6cc58))
* push 1.1.4 ([f3b27af](https://github.com/agronod/mui-components/commit/f3b27af))
* push version 1.1.2 ([b0e05be](https://github.com/agronod/mui-components/commit/b0e05be))
* rebuild package.lock ([a5e25c5](https://github.com/agronod/mui-components/commit/a5e25c5))
* Rebuild with node 16 and push 1.2.1 ([3aee49f](https://github.com/agronod/mui-components/commit/3aee49f))
* Update README.md (#10) ([0cc951b](https://github.com/agronod/mui-components/commit/0cc951b)), closes [#10](https://github.com/agronod/mui-components/issues/10)
* update subtitle 1 and 2 ([8481d80](https://github.com/agronod/mui-components/commit/8481d80))
* Feat: extend and simplify exports ([5ddf2c1](https://github.com/agronod/mui-components/commit/5ddf2c1))
* docs: add .npmrc ([a26b079](https://github.com/agronod/mui-components/commit/a26b079))
* docs: add principles ([86e97ed](https://github.com/agronod/mui-components/commit/86e97ed))
* docs: minor fix ([ea5c6ff](https://github.com/agronod/mui-components/commit/ea5c6ff))
* docs: useTheme limitation ([a620942](https://github.com/agronod/mui-components/commit/a620942))
* feat: add accordion components (#16) ([280791c](https://github.com/agronod/mui-components/commit/280791c)), closes [#16](https://github.com/agronod/mui-components/issues/16)
* feat: add agronodlogo (#15) ([45e34d5](https://github.com/agronod/mui-components/commit/45e34d5)), closes [#15](https://github.com/agronod/mui-components/issues/15)
* feat: add disabled to stepper ([2ce14c0](https://github.com/agronod/mui-components/commit/2ce14c0))
* feat: add grey ([eddab25](https://github.com/agronod/mui-components/commit/eddab25))
* feat: add header component (#3) ([0a8c248](https://github.com/agronod/mui-components/commit/0a8c248)), closes [#3](https://github.com/agronod/mui-components/issues/3)
* feat: add more shared components & clean-up stories (#4) ([4d375c2](https://github.com/agronod/mui-components/commit/4d375c2)), closes [#4](https://github.com/agronod/mui-components/issues/4)
* feat: add secondary text color ([5d3375a](https://github.com/agronod/mui-components/commit/5d3375a))
* feat: adjust chip typography ([a186ef7](https://github.com/agronod/mui-components/commit/a186ef7))
* feat: adjust typography ([dee1b54](https://github.com/agronod/mui-components/commit/dee1b54))
* feat: app bar changes ([54bb2dd](https://github.com/agronod/mui-components/commit/54bb2dd))
* feat: better text format (#24) ([6d56c05](https://github.com/agronod/mui-components/commit/6d56c05)), closes [#24](https://github.com/agronod/mui-components/issues/24)
* feat: button changes ([bfcb352](https://github.com/agronod/mui-components/commit/bfcb352))
* feat: change error main color ([963b089](https://github.com/agronod/mui-components/commit/963b089))
* feat: change menu item background ([11ea5bd](https://github.com/agronod/mui-components/commit/11ea5bd))
* feat: change radio button styling ([273dec1](https://github.com/agronod/mui-components/commit/273dec1))
* feat: change subtitle 1 line height ([5b6cbd7](https://github.com/agronod/mui-components/commit/5b6cbd7))
* feat: ErrorBoundary (#14) ([32af5c8](https://github.com/agronod/mui-components/commit/32af5c8)), closes [#14](https://github.com/agronod/mui-components/issues/14)
* feat: export pxtorem function ([48e28c3](https://github.com/agronod/mui-components/commit/48e28c3))
* feat: export useTheme ([9fa4157](https://github.com/agronod/mui-components/commit/9fa4157))
* feat: make spinner round ([b81f5ff](https://github.com/agronod/mui-components/commit/b81f5ff))
* feat: margin left to h3 ([eab4dd5](https://github.com/agronod/mui-components/commit/eab4dd5))
* feat: stepper and alert (#18) ([05397c7](https://github.com/agronod/mui-components/commit/05397c7)), closes [#18](https://github.com/agronod/mui-components/issues/18)
* feat: tab styles ([e96a532](https://github.com/agronod/mui-components/commit/e96a532))
* feat: update nyckeltal to new design (#6) ([8fc3787](https://github.com/agronod/mui-components/commit/8fc3787)), closes [#6](https://github.com/agronod/mui-components/issues/6)
* feat: Warning on textfield (#23) ([38f5985](https://github.com/agronod/mui-components/commit/38f5985)), closes [#23](https://github.com/agronod/mui-components/issues/23)
* refactor: add margin to large fonts, change to rem, change to relative line height ([d1e068a](https://github.com/agronod/mui-components/commit/d1e068a))



## 0.4.0 (2022-05-16)

* 0.4.0 ([f224866](https://github.com/agronod/mui-components/commit/f224866))
* add assets ([d37b376](https://github.com/agronod/mui-components/commit/d37b376))
* add CheckCircleIcon from design ([61ca4ce](https://github.com/agronod/mui-components/commit/61ca4ce))
* add story for Typography ([4a60e33](https://github.com/agronod/mui-components/commit/4a60e33))
* added error story ([c517505](https://github.com/agronod/mui-components/commit/c517505))
* inital ([79a8da2](https://github.com/agronod/mui-components/commit/79a8da2))
* Initial commit ([835dbb3](https://github.com/agronod/mui-components/commit/835dbb3))
* update button height to 40 ([2847b18](https://github.com/agronod/mui-components/commit/2847b18))
* update readme ([3461e2d](https://github.com/agronod/mui-components/commit/3461e2d))
* update readme with correct link to chromatic storybook ([96bfceb](https://github.com/agronod/mui-components/commit/96bfceb))
* feat: add SquareChip ([4491d9b](https://github.com/agronod/mui-components/commit/4491d9b))
* feat: added medium color ([37af6f9](https://github.com/agronod/mui-components/commit/37af6f9))
* feat: added medium color to story and sorted colors from dark to light ([cc6a79d](https://github.com/agronod/mui-components/commit/cc6a79d))
* feat: align fonts with design ([7907924](https://github.com/agronod/mui-components/commit/7907924))
* feat: contained button hover color ([245be00](https://github.com/agronod/mui-components/commit/245be00))
* feat: Link design ([b399abf](https://github.com/agronod/mui-components/commit/b399abf))
* feat: new TextField component with Error Icon ([0aa040f](https://github.com/agronod/mui-components/commit/0aa040f))
* feat: set MuiInputBase font ([a37835c](https://github.com/agronod/mui-components/commit/a37835c))
* feat: styled button in disabled mode ([f6ce76c](https://github.com/agronod/mui-components/commit/f6ce76c))
* feat: updated textfield to allow for custom endAdornment ([fb8819d](https://github.com/agronod/mui-components/commit/fb8819d))
* fix: add default export to make storybook work ([65727f1](https://github.com/agronod/mui-components/commit/65727f1))
* fix: make textfield with error same size as with no error ([2b1ab66](https://github.com/agronod/mui-components/commit/2b1ab66))
* fix: typings ([778795c](https://github.com/agronod/mui-components/commit/778795c))



