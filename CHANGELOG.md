# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).


## [0.70.1](https://github.com/mattogodoy/nametag/compare/v0.70.0...v0.70.1) (2026-12-30)


### Bug Fixes

* **graph:** stop large graphs shaking and keep groups together ([#538](https://github.com/mattogodoy/nametag/issues/538)) ([7a41627](https://github.com/mattogodoy/nametag/commit/7a41627815cc26711134f2481576fd14ce69c3f9)), closes [#465](https://github.com/mattogodoy/nametag/issues/465) [#261](https://github.com/mattogodoy/nametag/issues/261)
* **map:** retry addresses the geocoder could not find ([#540](https://github.com/mattogodoy/nametag/issues/540)) ([1015408](https://github.com/mattogodoy/nametag/commit/10154089b7140ee8af10c53466863aecd0992f50)), closes [#443](https://github.com/mattogodoy/nametag/issues/443) [#532](https://github.com/mattogodoy/nametag/issues/532) [#444](https://github.com/mattogodoy/nametag/issues/444)

## [0.70.0](https://github.com/mattogodoy/nametag/compare/v0.69.0...v0.70.0) (2026-12-21)


### Features

* **map:** support Photon as a geocoder ([#531](https://github.com/mattogodoy/nametag/issues/531)) ([bd6045e](https://github.com/mattogodoy/nametag/commit/bd6045ecfb2161e04bdef3f34b77575392a782bc))

## [0.69.0](https://github.com/mattogodoy/nametag/compare/v0.68.0...v0.69.0) (2026-12-02)


### Features

* add pt-BR translation ([#470](https://github.com/mattogodoy/nametag/issues/470)) ([0f8c574](https://github.com/mattogodoy/nametag/commit/0f8c574477acb1946489a2b31313f9d32fe51e23))
* **carddav:** let users ignore discovered contacts ([#522](https://github.com/mattogodoy/nametag/issues/522)) ([258362f](https://github.com/mattogodoy/nametag/commit/258362fd4a89f2a3b0dd1e6bcf474f7173a0013a))
* **people:** show "Create and add another" next to Create ([#519](https://github.com/mattogodoy/nametag/issues/519)) ([405a709](https://github.com/mattogodoy/nametag/commit/405a709cdb95d295121398ab9eb96d2fc8b6a593))


### Bug Fixes

* **dashboard:** keep today's dates in upcoming events after the reminder is sent ([#525](https://github.com/mattogodoy/nametag/issues/525)) ([8a47704](https://github.com/mattogodoy/nametag/commit/8a47704a36a134b2ae2d1ab71cec8715469e8dd9))
* **dashboard:** match upcoming dates to the reminder schedule ([#526](https://github.com/mattogodoy/nametag/issues/526)) ([705f11a](https://github.com/mattogodoy/nametag/commit/705f11ae211d36326f8c11ab563d4d77f72399f3))
* **reminders:** match email wording to the kind of date ([#518](https://github.com/mattogodoy/nametag/issues/518)) ([7651c49](https://github.com/mattogodoy/nametag/commit/7651c4978158e072521097e8627e2c7e9eff4ad7))

## [0.68.0](https://github.com/mattogodoy/nametag/compare/v0.67.0...v0.68.0) (2026-11-18)


### Features

* add a calendar tab for important dates ([#508](https://github.com/mattogodoy/nametag/issues/508)) ([9edda57](https://github.com/mattogodoy/nametag/commit/9edda578ced358a54b06595d100cfac304350a0b))


### Bug Fixes

* **calendar:** open on the viewer's month, not the server's ([#511](https://github.com/mattogodoy/nametag/issues/511)) ([6fa54c7](https://github.com/mattogodoy/nametag/commit/6fa54c7559b1acbab667901cdb8ab8394e71c04c))
* **carddav:** fetch contacts by URL when the default query returns none ([#507](https://github.com/mattogodoy/nametag/issues/507)) ([bec7ebb](https://github.com/mattogodoy/nametag/commit/bec7ebb2cc2e7bf39f723d0485bb8645bc863668))
* **carddav:** warn when the by-URL fallback fetch fails ([#509](https://github.com/mattogodoy/nametag/issues/509)) ([b028eaf](https://github.com/mattogodoy/nametag/commit/b028eaff9bc73c2520677fe108b5bf053f4466d5))
* **zimaos:** avoid shell variables in inline scripts ([#502](https://github.com/mattogodoy/nametag/issues/502)) ([a3a31ab](https://github.com/mattogodoy/nametag/commit/a3a31ab7bcac080ecd0b019e06b1171b9eb0d3fe))

## [0.67.0](https://github.com/mattogodoy/nametag/compare/v0.66.0...v0.67.0) (2026-10-28)


### Features

* **photos:** ETag revalidation for photo downloads ([#497](https://github.com/mattogodoy/nametag/issues/497)) ([3736678](https://github.com/mattogodoy/nametag/commit/3736678af5fd31800590a085e1d4d148ae1cb792))


### Bug Fixes

* **docker:** run on Node 24 LTS to patch CVE-2026-111497 ([#501](https://github.com/mattogodoy/nametag/issues/501)) ([be26032](https://github.com/mattogodoy/nametag/commit/be26032993af64275fb58fe443372f91d63a9888))

## [0.66.0](https://github.com/mattogodoy/nametag/compare/v0.65.0...v0.66.0) (2026-10-21)


### Features

* **api:** delta sync for native clients ([#495](https://github.com/mattogodoy/nametag/issues/495)) ([8a9297b](https://github.com/mattogodoy/nametag/commit/8a9297bb194adb536bb6d3687add801836cd0fb5))

## [0.65.0](https://github.com/mattogodoy/nametag/compare/v0.64.1...v0.65.0) (2026-10-20)


### Features

* add Polish (pl-PL) translation ([#492](https://github.com/mattogodoy/nametag/issues/492)) ([4c9aa52](https://github.com/mattogodoy/nametag/commit/4c9aa52a7ac5a2eb64556b785ac74288f2013c12))
* **api:** add server info endpoint for native clients ([#486](https://github.com/mattogodoy/nametag/issues/486)) ([4b53405](https://github.com/mattogodoy/nametag/commit/4b53405c9af06663b6a989c2710636bcab1e5d74))
* **api:** machine-readable error codes on every API error ([#493](https://github.com/mattogodoy/nametag/issues/493)) ([f239b99](https://github.com/mattogodoy/nametag/commit/f239b99d51eaa48728675a2d3d40991f5a0c35e6))
* **auth:** native app sessions and signed-in devices ([#488](https://github.com/mattogodoy/nametag/issues/488)) ([c138307](https://github.com/mattogodoy/nametag/commit/c138307cff8c7d22e649330422bd4fa588893483))
* **auth:** single sign-on for native apps ([#489](https://github.com/mattogodoy/nametag/issues/489)) ([12e93d9](https://github.com/mattogodoy/nametag/commit/12e93d976af844ed8cc7725b4097941486306eea))


### Bug Fixes

* **graph:** translate the "You" label on the user node ([#491](https://github.com/mattogodoy/nametag/issues/491)) ([f61f300](https://github.com/mattogodoy/nametag/commit/f61f3005bad0c0c618188e4d72604f2ae486e0c5))
* **trash:** stop Relationships and Important Dates tabs from crashing ([#490](https://github.com/mattogodoy/nametag/issues/490)) ([9f23cf0](https://github.com/mattogodoy/nametag/commit/9f23cf0de9777712fc015a32261b6d9425780983))

## [0.64.1](https://github.com/mattogodoy/nametag/compare/v0.64.0...v0.64.1) (2026-10-16)


### Bug Fixes

* notification channel and photo lightbox issues from [#482](https://github.com/mattogodoy/nametag/issues/482) ([#483](https://github.com/mattogodoy/nametag/issues/483)) ([efddadf](https://github.com/mattogodoy/nametag/commit/efddadf5aa2c9ceb435f16cd82a97bd91ccd3b4d))

## [0.64.0](https://github.com/mattogodoy/nametag/compare/v0.63.0...v0.64.0) (2026-10-15)


### Features

* **deploy:** add Unraid and CasaOS app store listings ([#478](https://github.com/mattogodoy/nametag/issues/478)) ([9f53b4c](https://github.com/mattogodoy/nametag/commit/9f53b4c953f27e39f2e0271a2b6076b32d2b86ac))
* **seo:** serve robots.txt that keeps the app out of search ([#477](https://github.com/mattogodoy/nametag/issues/477)) ([475426a](https://github.com/mattogodoy/nametag/commit/475426a64eb4af099307fb7bb89d6ef768dfa77f))


### Bug Fixes

* **env:** treat every blank environment variable as unset ([#479](https://github.com/mattogodoy/nametag/issues/479)) ([90f5cd4](https://github.com/mattogodoy/nametag/commit/90f5cd41da76f48cf3682fd2e3dc0b85b7941a3c))
* **i18n:** update formPreviewYour in de-DE, ja-JP and nb-NO ([#471](https://github.com/mattogodoy/nametag/issues/471)) ([c5feaa0](https://github.com/mattogodoy/nametag/commit/c5feaa0ccc76ae9b3f6d6c86cd8acfb2f5748797))

## [0.63.0](https://github.com/mattogodoy/nametag/compare/v0.62.0...v0.63.0) (2026-09-21)


### Features

* **photos:** add lightbox viewer for person avatar ([#469](https://github.com/mattogodoy/nametag/issues/469)) ([ae28a5c](https://github.com/mattogodoy/nametag/commit/ae28a5c87157e13ab57210f366bce0f3aa1e2a63))


### Bug Fixes

* **graph:** make network graph usable on touch devices ([#467](https://github.com/mattogodoy/nametag/issues/467)) ([4b969dd](https://github.com/mattogodoy/nametag/commit/4b969ddd7693ecf71eeaaf698c0c257871e7a093))

## [0.62.0](https://github.com/mattogodoy/nametag/compare/v0.61.0...v0.62.0) (2026-09-01)


### Features

* **notifications:** add ntfy channel and hardened outbound client ([#435](https://github.com/mattogodoy/nametag/issues/435)) ([d5ec6a9](https://github.com/mattogodoy/nametag/commit/d5ec6a9d26c3894d050a80b4b5dd71946c4b868a))
* **notifications:** add signed outgoing webhooks ([#449](https://github.com/mattogodoy/nametag/issues/449)) ([44306f5](https://github.com/mattogodoy/nametag/commit/44306f5a311bcc6f98b244ff41df31046077db2f))
* **notifications:** add web push as a reminder channel ([#434](https://github.com/mattogodoy/nametag/issues/434)) ([ae7bebe](https://github.com/mattogodoy/nametag/commit/ae7bebe92e21e776d002e75f51d2c53f8fab0465))


### Bug Fixes

* **notifications:** harden the notification channels release ([#459](https://github.com/mattogodoy/nametag/issues/459)) ([b616df3](https://github.com/mattogodoy/nametag/commit/b616df33ec9a021489a2090451a95eca850bb671))
* **security:** resolve the client IP from a declared trusted proxy ([#450](https://github.com/mattogodoy/nametag/issues/450)) ([0216668](https://github.com/mattogodoy/nametag/commit/0216668807c84d749dc79f1cd56c9271c9c15eff))
* **security:** scope the shared-bucket widening, and untrack Playwright output ([#461](https://github.com/mattogodoy/nametag/issues/461)) ([aa0f381](https://github.com/mattogodoy/nametag/commit/aa0f381d85252a52d735b04c372a6609ecb7d6f2))
* **security:** stop one caller denying authentication instance-wide (GHSA-qwj2-9jr7-f273) ([#460](https://github.com/mattogodoy/nametag/issues/460)) ([7dc3a7e](https://github.com/mattogodoy/nametag/commit/7dc3a7e2c704d0640b6968aef107f69b761623db))

## [0.61.0](https://github.com/mattogodoy/nametag/compare/v0.60.0...v0.61.0) (2026-08-26)


### Features

* **i18n:** add French (fr-FR) translation ([#428](https://github.com/mattogodoy/nametag/issues/428)) ([5d46e70](https://github.com/mattogodoy/nametag/commit/5d46e7069c3613a84426177aa7755d0d0e255523))


### Bug Fixes

* **i18n:** use 'today' wording for same-day reminder emails ([#432](https://github.com/mattogodoy/nametag/issues/432)) ([f996a35](https://github.com/mattogodoy/nametag/commit/f996a355363ac457908d7ecf08fc448f755563e6))

## [0.60.0](https://github.com/mattogodoy/nametag/compare/v0.59.1...v0.60.0) (2026-08-26)


### Features

* **nav:** give mobile search its own button and fold the user menu into the drawer ([#427](https://github.com/mattogodoy/nametag/issues/427)) ([ae68c4a](https://github.com/mattogodoy/nametag/commit/ae68c4aa9ad97d242cf8c7ec552622bcb802f2e4))


### Bug Fixes

* **nav:** give the merge and duplicates pages their account menu back ([#429](https://github.com/mattogodoy/nametag/issues/429)) ([7394e60](https://github.com/mattogodoy/nametag/commit/7394e60ff0187433c385fa9193e61ea93fcd7868))

## [0.59.1](https://github.com/mattogodoy/nametag/compare/v0.59.0...v0.59.1) (2026-08-25)


### Bug Fixes

* **a11y:** raise settings message contrast to WCAG AA ([#426](https://github.com/mattogodoy/nametag/issues/426)) ([70d609f](https://github.com/mattogodoy/nametag/commit/70d609f250fd13fc09e74fe8b1d141a43b844615)), closes [#411](https://github.com/mattogodoy/nametag/issues/411)
* **i18n:** replace 12 en-dashes in de-DE and nb-NO locale files ([#424](https://github.com/mattogodoy/nametag/issues/424)) ([191f687](https://github.com/mattogodoy/nametag/commit/191f687355a212018a093f009ed1d29fd63e809f)), closes [#410](https://github.com/mattogodoy/nametag/issues/410)
* **people:** redirect to newly created person when known-through is not You ([#419](https://github.com/mattogodoy/nametag/issues/419)) ([bd1ceaf](https://github.com/mattogodoy/nametag/commit/bd1ceaf74229eed8720612988f0e349808792faa))
* **release:** clarify that Docker users don't need to run migrations manually ([#414](https://github.com/mattogodoy/nametag/issues/414)) ([8af385d](https://github.com/mattogodoy/nametag/commit/8af385d19241de5607e70371e76e20af5c9daf9d))
* **reminders:** guard stamp updates to prevent duplicate emails ([#422](https://github.com/mattogodoy/nametag/issues/422)) ([9ad8765](https://github.com/mattogodoy/nametag/commit/9ad876526e48b037b1042c236d28ac6da3159421)), closes [#408](https://github.com/mattogodoy/nametag/issues/408)
* **reminders:** unify next-occurrence logic between dashboard and day-of email ([#421](https://github.com/mattogodoy/nametag/issues/421)) ([1d1e891](https://github.com/mattogodoy/nametag/commit/1d1e89190cb3fd75fb2dce88ffed334dfea74862))
* **ui:** remove descriptions from mobile settings dropdown ([#425](https://github.com/mattogodoy/nametag/issues/425)) ([4742629](https://github.com/mattogodoy/nametag/commit/47426297eb98f805bdd95ca15801b8ae0ab30842))
* **unsubscribe:** disable reminder before burning token ([#423](https://github.com/mattogodoy/nametag/issues/423)) ([a09393e](https://github.com/mattogodoy/nametag/commit/a09393e017651cba972c6a1fd478fc932a96b74b))

## [0.59.0](https://github.com/mattogodoy/nametag/compare/v0.58.5...v0.59.0) (2026-08-13)


### Features

* **reminders:** advance notice for important dates and an opt-in weekly digest ([#406](https://github.com/mattogodoy/nametag/issues/406)) ([c783234](https://github.com/mattogodoy/nametag/commit/c783234061e5b8b18a8687523aa897d629d16f42))


### Bug Fixes

* **api:** stop user preference endpoints returning the password hash ([#412](https://github.com/mattogodoy/nametag/issues/412)) ([f633df4](https://github.com/mattogodoy/nametag/commit/f633df4b3b0aa9f41875ad2de2a59932d9dd7e88))

## [0.58.5](https://github.com/mattogodoy/nametag/compare/v0.58.4...v0.58.5) (2026-08-11)


### Bug Fixes

* **carddav:** stop re-importing contacts when only the ETag moved ([#401](https://github.com/mattogodoy/nametag/issues/401)) ([84b9af9](https://github.com/mattogodoy/nametag/commit/84b9af9bb94d83032f281ee0be81f038686dfad9))
* **dates:** finish the calendar-date sweep across every read site ([#404](https://github.com/mattogodoy/nametag/issues/404)) ([1dda0cd](https://github.com/mattogodoy/nametag/commit/1dda0cd3530fad5a06f07b3a0e81f5188f06cb70))
* **dates:** keep year-unknown dates on the day they were saved ([#402](https://github.com/mattogodoy/nametag/issues/402)) ([15f92ee](https://github.com/mattogodoy/nametag/commit/15f92eefd20f799bcae2c8c77c1c0f4ae603fd2f))

## [0.58.4](https://github.com/mattogodoy/nametag/compare/v0.58.3...v0.58.4) (2026-08-07)


### Bug Fixes

* **people:** show the full name in the people list on narrow screens ([50a1072](https://github.com/mattogodoy/nametag/commit/50a10721a108b1acc798bdc2e3201eeacfc370e6))
* **people:** show the full name in the people list on narrow screens ([47c1c36](https://github.com/mattogodoy/nametag/commit/47c1c36ab08199f3cdd9977e8f2e8503264a6c0e))

## [0.58.3](https://github.com/mattogodoy/nametag/compare/v0.58.2...v0.58.3) (2026-08-06)


### Bug Fixes

* implement SAAS_MODE tests and remove redundant .defaults ([c871f5d](https://github.com/mattogodoy/nametag/commit/c871f5d137e852a1a45b0e3c6dd4e3b62d7738ee))
* remove ESLint auto-fix-on-save from VS Code settings ([20fe4ce](https://github.com/mattogodoy/nametag/commit/20fe4ce096bfd973107739100ef44c78626ef700))
* resolve env booleans from being treated as strings ([0db866b](https://github.com/mattogodoy/nametag/commit/0db866bc1637b12d741504f135215c2a5f793058))
* undo eslint auto fixers and prettier linting ([4f3b918](https://github.com/mattogodoy/nametag/commit/4f3b918d659fa68751ffadb37b98d4afe48d41ae))

## [0.58.2](https://github.com/mattogodoy/nametag/compare/v0.58.1...v0.58.2) (2026-08-01)


### Bug Fixes

* anchor parsed vCard dates to UTC to stop per-sync date drift ([f5c56f4](https://github.com/mattogodoy/nametag/commit/f5c56f454e08a1c2c49afb11328d8040aa9b457f))

## [0.58.1](https://github.com/mattogodoy/nametag/compare/v0.58.0...v0.58.1) (2026-07-30)


### Bug Fixes

* close CSRF gap on 12 routes and harden three open endpoints ([4ad5ea0](https://github.com/mattogodoy/nametag/commit/4ad5ea0ddacee794467cd71c1310152f26d3b3f7))
* make OpenAPI security match the code, and enforce spec coverage ([90f59c7](https://github.com/mattogodoy/nametag/commit/90f59c70468c995fe8c4db6b17aaf34ef2144b41))

## [0.58.0](https://github.com/mattogodoy/nametag/compare/v0.57.1...v0.58.0) (2026-07-30)


### Features

* installable PWA with offline fallback ([b51ae00](https://github.com/mattogodoy/nametag/commit/b51ae00363c667c869da77d8f256237c9dd58cb1))
* **pwa:** add apple web app metadata and sync theme-color ([821dd7d](https://github.com/mattogodoy/nametag/commit/821dd7d607c5034b72df1851dc85fa0623b02195))
* **pwa:** add install prompt and settings section ([c767eba](https://github.com/mattogodoy/nametag/commit/c767eba0e04c3350b87ad983e137b8dbc898ec48))


### Bug Fixes

* add 1024px PWA icons to prevent splash screen upscaling ([a7fe8af](https://github.com/mattogodoy/nametag/commit/a7fe8af54ac46415956889585889294c5cdc3d77))
* add missing CardDAV translations for Italian, Russian and Dutch ([b8a8929](https://github.com/mattogodoy/nametag/commit/b8a89291b025a844d9cc5436ede6c8fc751d5a86)), closes [#380](https://github.com/mattogodoy/nametag/issues/380)
* detect iPadOS and give honest install guidance for unsupported browsers ([dd69183](https://github.com/mattogodoy/nametag/commit/dd6918328526640a7d6e06da78d96e69a50f3369))
* hard-navigate offline instead of hanging on a stalled soft navigation ([09dbacb](https://github.com/mattogodoy/nametag/commit/09dbacb2d3963e11cb4213c47e4d8917d86626b9))
* make offline page retry a link so it works with no JavaScript ([63c8553](https://github.com/mattogodoy/nametag/commit/63c8553f657b3724f41bdce0bd3967912383e491))
* **pwa:** add apple-mobile-web-app-capable meta tag for iOS Safari ([20ee8be](https://github.com/mattogodoy/nametag/commit/20ee8bec4df9126e67a42bc6ddcdfe2ee0c05d28))
* **pwa:** close install-prompt race, storage-throw, and rejection gaps ([b5613a3](https://github.com/mattogodoy/nametag/commit/b5613a3c0b432f0fa35d28a326dccac4dd8addc7))
* **pwa:** guard offline recache against a worker that never becomes ready ([6f0b343](https://github.com/mattogodoy/nametag/commit/6f0b343bbd6d0c42e32e799d62f20b55b932ea17))
* **pwa:** refresh cached offline page after language change ([cabf853](https://github.com/mattogodoy/nametag/commit/cabf853841d12046fd4ff6af78257beab8249f1b))
* **pwa:** seed locale cookie and wait for hydration in e2e tests ([286affd](https://github.com/mattogodoy/nametag/commit/286affd88fd1fb0ac35fa4feebbcf245e25ac699))
* **pwa:** tolerate partial precache failure and revalidate non-hashed assets ([d359467](https://github.com/mattogodoy/nametag/commit/d359467fb717e617c7d5322df562686b3978edf6))
* refresh the precached offline page on every service worker registration ([4e9cc5d](https://github.com/mattogodoy/nametag/commit/4e9cc5dea4bef26126687482e80ca5ef3985d06d))
* show offline page instead of generic error on failed soft navigation ([1cf8ddd](https://github.com/mattogodoy/nametag/commit/1cf8ddd89ed94e583ba8243659638517e45bd670))

## [0.57.1](https://github.com/mattogodoy/nametag/compare/v0.57.0...v0.57.1) (2026-07-29)


### Bug Fixes

* prevent horizontal overflow on mobile ([d4d9bc5](https://github.com/mattogodoy/nametag/commit/d4d9bc534604eaa2e2bfa9d2769a62c87c1053a0))
* prevent horizontal overflow on mobile in inline forms and item rows ([5591f09](https://github.com/mattogodoy/nametag/commit/5591f09675eb101074d696cdedcdbeff3f9e4fbf))
* tooltip whitespace-nowrap extending page scroll width on mobile ([d8b8ff2](https://github.com/mattogodoy/nametag/commit/d8b8ff21a0ceee020f7c6e2957ab23a4896884a1))

## [0.57.0](https://github.com/mattogodoy/nametag/compare/v0.56.1...v0.57.0) (2026-07-28)


### Features

* add messaging app links for mobile phone numbers ([1c6c0f4](https://github.com/mattogodoy/nametag/commit/1c6c0f4d368cff9a09676fb60d7ed31fdffbb786)), closes [#223](https://github.com/mattogodoy/nametag/issues/223) [#181](https://github.com/mattogodoy/nametag/issues/181)

## [0.56.1](https://github.com/mattogodoy/nametag/compare/v0.56.0...v0.56.1) (2026-07-28)


### Bug Fixes

* dedupe important dates on export and stop exporting soft-deleted ones ([09baac9](https://github.com/mattogodoy/nametag/commit/09baac9469c95016345f17b5d470c6151f2d2ae5))
* show "Relationship to you" dropdown in edit mode for all people ([e3f0b81](https://github.com/mattogodoy/nametag/commit/e3f0b8180a265eaaeb1eb80627aaf1b381ad37ae))
* show Relationship to you dropdown in edit mode for all people ([9d2f4d3](https://github.com/mattogodoy/nametag/commit/9d2f4d304e6adabba4ee0a82e26b1c8f0a964e63))
* stop duplicate date entries in CardDAV vCards ([#373](https://github.com/mattogodoy/nametag/issues/373)) ([1428bf3](https://github.com/mattogodoy/nametag/commit/1428bf342ec9e7c40bccd4c7034db846328163b4))

## [0.56.0](https://github.com/mattogodoy/nametag/compare/v0.55.0...v0.56.0) (2026-07-22)


### Features

* **trash:** add permanent delete API endpoints for all entity types ([8474702](https://github.com/mattogodoy/nametag/commit/847470240644f662d96c317c54082abd0cfddc83))
* **trash:** add Trash settings page for viewing, restoring, and deleting trashed items ([e9f9ba1](https://github.com/mattogodoy/nametag/commit/e9f9ba106b154958221fd284d3414dea2759db72))
* **trash:** add Trash settings page with restore and permanent delete UI ([9f9b21f](https://github.com/mattogodoy/nametag/commit/9f9b21f72aeccb90a2c3aa0559debabae43747ec))


### Bug Fixes

* **i18n:** correct nb-NO typo in trash pageDescription ([35c7652](https://github.com/mattogodoy/nametag/commit/35c76528e2d0aa6f8d78831184c0be406a6e713f))
* **photos:** never upscale images smaller than PHOTO_SIZE ([e833559](https://github.com/mattogodoy/nametag/commit/e833559fca0b88767e8b460721cbeaa49cf19bf8)), closes [#320](https://github.com/mattogodoy/nametag/issues/320)
* **test:** add importantDate.findMany mock for soft-delete refactor ([09d1e1b](https://github.com/mattogodoy/nametag/commit/09d1e1b4cde5538ee20dcf808d4d026ec555f43a))
* **test:** use correct mock for important date permanent delete test ([675e24f](https://github.com/mattogodoy/nametag/commit/675e24fd320252aef1f812c50ca6d4bca30bd55c))
* **trash:** soft-delete important dates on person edit, fix UI polish ([4ec1e5e](https://github.com/mattogodoy/nametag/commit/4ec1e5ec287ca74ae46316dcc460ad67f3569eb3))

## [0.55.0](https://github.com/mattogodoy/nametag/compare/v0.54.0...v0.55.0) (2026-07-22)


### Features

* **map:** add colocation utility for grouping markers by coordinates ([0d6fbd6](https://github.com/mattogodoy/nametag/commit/0d6fbd668ba5b828ee87fbec2e8e4b1cb024652d))


### Bug Fixes

* **carddav:** accept null addressBook fields when saving connection ([58d1880](https://github.com/mattogodoy/nametag/commit/58d1880ba8de9181296e236951df0d6e64230154)), closes [#332](https://github.com/mattogodoy/nametag/issues/332)
* **map:** show count circle for co-located markers instead of overlapping ([55139f1](https://github.com/mattogodoy/nametag/commit/55139f1af312c26de918b4d08ae103d08dd97d6f)), closes [#361](https://github.com/mattogodoy/nametag/issues/361)
* **map:** use marker ID lookup for co-located click handler and collapse attribution ([b89b945](https://github.com/mattogodoy/nametag/commit/b89b945069180815c74d2f2aeeaf745f91d711a7))
* set max output tokens to prevent release notes truncation ([2e594fe](https://github.com/mattogodoy/nametag/commit/2e594fefaa11cd031117ed6ee3a27a211fe2e470))
* show count circle for co-located map markers ([2f056d3](https://github.com/mattogodoy/nametag/commit/2f056d355ac65098545d63a257f0780d3029203f))
* show feedback for skipped imports and allow updating existing contacts ([30b126a](https://github.com/mattogodoy/nametag/commit/30b126a7266b01183588a14b5674e9edaacf1e41)), closes [#359](https://github.com/mattogodoy/nametag/issues/359)
* warn before navigating away from person edit form with unsaved changes ([f62ef36](https://github.com/mattogodoy/nametag/commit/f62ef36e3878e6396f7ee318aef24fd36637314d)), closes [#321](https://github.com/mattogodoy/nametag/issues/321)
* warn before navigating away with unsaved changes ([55698a7](https://github.com/mattogodoy/nametag/commit/55698a75157a1124582ba0408fac6bef7cd836cc))

## [0.54.0](https://github.com/mattogodoy/nametag/compare/v0.53.3...v0.54.0) (2026-07-21)


### Features

* accept HEIC/HEIF files in PhotoSourceModal ([448fa9c](https://github.com/mattogodoy/nametag/commit/448fa9c190dff55f47b2ba1b507933031146bebb))
* add client-side HEIC detection and conversion helper ([7f370b3](https://github.com/mattogodoy/nametag/commit/7f370b3b5977b27732acc7d9ffc90c648c021098))
* add HEIC magic byte detection to photo-storage ([4c2858c](https://github.com/mattogodoy/nametag/commit/4c2858c062e9f81eeee101c594f95742dba8582e))
* add HEIC translations and docs ([a60bbd6](https://github.com/mattogodoy/nametag/commit/a60bbd6a083eb92ec22c85f88cc5527e472923e9))
* add HEIC-to-JPEG conversion endpoint ([98ae1d0](https://github.com/mattogodoy/nametag/commit/98ae1d00dea8af7a52b4706ce94df7b50bd59483))
* convert HEIC photos before crop in PersonForm ([b948ea3](https://github.com/mattogodoy/nametag/commit/b948ea385de9468710b4057dae430ed34e43465a))
* convert HEIC photos before crop in ProfileForm ([adc15bc](https://github.com/mattogodoy/nametag/commit/adc15bc7789f93fc020f23f3e0debe647826d7f4))
* HEIC photo support ([d4bbb24](https://github.com/mattogodoy/nametag/commit/d4bbb2447bb29fafb0578581777f5a80fbfcfb1f))
* improve release notes with PR descriptions and adaptive tone ([7412544](https://github.com/mattogodoy/nametag/commit/7412544a17b6fdf778b6b358cbb0829795d4506f))
* render photo thumbnails as map markers ([bf74fee](https://github.com/mattogodoy/nametag/commit/bf74fee2adfa5a46aafeb09e659ab85532371935))


### Bug Fixes

* accept application/octet-stream MIME type for HEIC extension fallback ([1b745aa](https://github.com/mattogodoy/nametag/commit/1b745aaeae9637e8fbbc7fb07d4655cb91ea46a3))
* guard icon registration against disposed map instances ([ca9b103](https://github.com/mattogodoy/nametag/commit/ca9b103eca62af9c475a12b9a4457e060d2e8056))
* handle null PR bodies and bound date range in release notes ([c37aa45](https://github.com/mattogodoy/nametag/commit/c37aa4524d35ac21768385a93b07b3c4de5d2d78))
* harden release notes against prompt injection and EOF collision ([35521e1](https://github.com/mattogodoy/nametag/commit/35521e1ebceb8003e9e86744e11952d8fb5dc237))
* honor name display settings in map marker names ([8d39207](https://github.com/mattogodoy/nametag/commit/8d392074b261d029deb95039aadbf16704314e55))
* pin docs to public npm registry (removes Artifactory dependency) ([c3f0f3a](https://github.com/mattogodoy/nametag/commit/c3f0f3a38db2da94f02fb24ade7034a82780e531))
* pin eslint-plugin-react-hooks to 7.0.1 to avoid new lint rules ([37de370](https://github.com/mattogodoy/nametag/commit/37de370676260a0215b422a887dfc9373c518718))
* pin npm to public registry and purge Spotify Artifactory references ([9ff3b23](https://github.com/mattogodoy/nametag/commit/9ff3b23b396162055afb07f129a0f658308da6b7))
* pin stripe to 20.0.0 to match expected API version ([4314a85](https://github.com/mattogodoy/nametag/commit/4314a850abaa6808cd1321875b92631717fccb5c))
* remove sharp from docs dependencies (causes npm crash on CI) ([2f93a35](https://github.com/mattogodoy/nametag/commit/2f93a35dbe3e8b3d1faf49a7df774827fc748e5e))
* resolve TypeScript errors in conversion endpoint and clean up test ([6b74732](https://github.com/mattogodoy/nametag/commit/6b74732cd0c4f8f5d06e153585cc4731a6657a1f))
* retry geocoding without the second address line ([78cbf0a](https://github.com/mattogodoy/nametag/commit/78cbf0a8284941a4971a1400a0dfda53bcac5e71))
* revoke blob URL on crop confirm/cancel in ProfileForm ([d6894dc](https://github.com/mattogodoy/nametag/commit/d6894dc2d411cc763677df300915321be60e1f6c))
* switch docs workflow to yarn (npm 10.9.8 crashes on CI runners) ([1e9c63e](https://github.com/mattogodoy/nametag/commit/1e9c63e872aff2b399f9bbf62cb270602bbaac5e))
* tighten HEIC detection, add auth test, clean up conversion endpoint ([a992bc3](https://github.com/mattogodoy/nametag/commit/a992bc38010f8e1173bd466cc3050700c4a69f37))
* use --ignore-scripts for docs npm install to avoid CI crash ([55a0923](https://github.com/mattogodoy/nametag/commit/55a0923814c4bad2b892110aa4a8d7eb21780c18))
* use 413 status for oversized files and add structured conversion logging ([82b3776](https://github.com/mattogodoy/nametag/commit/82b377667add2d8059bf97119e3b341995b3293e))
* use heic-convert for HEIC decoding (Sharp lacks HEVC codec) ([c878715](https://github.com/mattogodoy/nametag/commit/c8787158c5848260f24f638c199e0ba96dc937ff))
* use Node.js 22 for docs workflow (required by Astro 5) ([e9e2314](https://github.com/mattogodoy/nametag/commit/e9e231460f7f274fc4ea4e51c0358c948e2271b1))
* use npm install instead of npm ci in docs workflow (npm ci crashes on CI) ([f6b8759](https://github.com/mattogodoy/nametag/commit/f6b8759341eecfca629cc73023fdafcadfbd741d))
* use official withastro/action for docs build (avoids npm crash) ([0640143](https://github.com/mattogodoy/nametag/commit/064014303e7ae754292f8943d49918995765f698))

## [0.53.3](https://github.com/mattogodoy/nametag/compare/v0.53.2...v0.53.3) (2026-07-21)


### Bug Fixes

* add npm ci retry and install verification to docs workflow ([095dc23](https://github.com/mattogodoy/nametag/commit/095dc23d2b006849185627d1bf40a408923deb20))
* exclude docs/ from root TypeScript compilation ([8d6542b](https://github.com/mattogodoy/nametag/commit/8d6542b2069218d2745c90a0b1768ed77ff87062))
* show the address in the map marker popup ([39100ab](https://github.com/mattogodoy/nametag/commit/39100abce06566e6cd92048167b02d37eedf6f91))

## [0.53.2](https://github.com/mattogodoy/nametag/compare/v0.53.1...v0.53.2) (2026-07-20)


### Bug Fixes

* surface unlocated addresses on the map and allow retrying the lookup ([3ecedb3](https://github.com/mattogodoy/nametag/commit/3ecedb38ce506928c6559b9b1ef56ad8b0be5eec))

## [0.53.1](https://github.com/mattogodoy/nametag/compare/v0.53.0...v0.53.1) (2026-07-20)


### Bug Fixes

* respect geocoder rate limits and prevent overlapping cron runs ([620e44f](https://github.com/mattogodoy/nametag/commit/620e44fbcd6fadd19fe00bf0068b28711c3e0749))

## [0.53.0](https://github.com/mattogodoy/nametag/compare/v0.52.0...v0.53.0) (2026-07-20)


### Features

* add state/province filter to the map ([32636ff](https://github.com/mattogodoy/nametag/commit/32636ffa43fcf429413051a1a1901a923d550631))
* auto-zoom when arriving with filters in the URL ([f2570fd](https://github.com/mattogodoy/nametag/commit/f2570fd10163ad75ac8a21c0a047d4edf6d9094f))
* show result count and a no-results notice on the map ([9899843](https://github.com/mattogodoy/nametag/commit/989984318d2fa4c0b6e5ee4fd3dd9dafbc0eadc8))


### Bug Fixes

* align map filters in a grid on small screens ([7761d48](https://github.com/mattogodoy/nametag/commit/7761d4869f50be4b188765fc8e468a35bd90ad51))
* cap map camera animations at a fixed duration ([ea88b61](https://github.com/mattogodoy/nametag/commit/ea88b614c28d7e051e0346e54c7e4a6c31eb4fe8))
* keep the clear filters button visible at tablet widths ([70bfbb5](https://github.com/mattogodoy/nametag/commit/70bfbb5369706212a290a1ebe0f2820f288648f7))
* make city and country filters exclusive and refit on filter clears ([e4f7026](https://github.com/mattogodoy/nametag/commit/e4f7026263275bf87ecb3a8346cea7b1c48c3029))
* retry transient geocoding failures once before deferring to cron ([2899dc2](https://github.com/mattogodoy/nametag/commit/2899dc2ab849c933098bfa4920c1defadbe80583))
* set map camera animation duration to one second ([06e78e9](https://github.com/mattogodoy/nametag/commit/06e78e96d1aa8b148bf7141a40027924a61abcbc))

## [Unreleased]


### Features

* add a Map tab with clustered markers of contacts' addresses and locations, with filters by name, group, city, state/province and country
* add "Show on map" buttons for addresses and locations on the contact page
* add automatic address geocoding with a configurable provider (GEOCODER_URL), a per-user privacy toggle in Settings > Map, and a DISABLE_GEOCODING instance flag

## [0.52.0](https://github.com/mattogodoy/nametag/compare/v0.51.1...v0.52.0) (2026-07-20)


### Features

* make photo compression configurable via env vars ([2d26dfb](https://github.com/mattogodoy/nametag/commit/2d26dfb808d94bc005f84f631f0974e347193b79))
* make photo size and quality configurable via env vars ([cda4982](https://github.com/mattogodoy/nametag/commit/cda49823d29360f1dd0c3ff42bfaf5a66d381f09)), closes [#320](https://github.com/mattogodoy/nametag/issues/320)
* pipe photo config to client, document env vars ([f0cb1e0](https://github.com/mattogodoy/nametag/commit/f0cb1e0f8ef6356c8b8fce2ec2b0b1c35ecee5fe))


### Bug Fixes

* add state parameter to OIDC authorization requests ([c4bd590](https://github.com/mattogodoy/nametag/commit/c4bd590e0b87416317cb2c721e1e168991a48aba)), closes [#337](https://github.com/mattogodoy/nametag/issues/337)
* exclude soft-deleted contacts from group member counts ([176cf54](https://github.com/mattogodoy/nametag/commit/176cf54d18c455ade6884a2f7a368fb172539e93)), closes [#318](https://github.com/mattogodoy/nametag/issues/318)

## [0.51.1](https://github.com/mattogodoy/nametag/compare/v0.51.0...v0.51.1) (2026-07-03)


### Bug Fixes

* prevent CardDAV sync from creating duplicate contacts ([#314](https://github.com/mattogodoy/nametag/issues/314)) ([1354fa1](https://github.com/mattogodoy/nametag/commit/1354fa1d71aca5fef5541a8d9d6580afd96eb59a))
* reminder toggle ignoring clicks for dates with custom titles ([1c7cafa](https://github.com/mattogodoy/nametag/commit/1c7cafa026ef09ee294b470133c28c86103e01c6))

## [0.51.0](https://github.com/mattogodoy/nametag/compare/v0.50.1...v0.51.0) (2026-07-03)


### Features

* add app-wide person display name override ([0f54a2f](https://github.com/mattogodoy/nametag/commit/0f54a2f2877098bb7c19ca1d6bb07ee033bc4a6f))


### Bug Fixes

* accept displayNameOverride in formatCanonicalName signature ([364deae](https://github.com/mattogodoy/nametag/commit/364deae2e9f940f8be569e38d434781999e64093))
* address review findings on display name override ([b511439](https://github.com/mattogodoy/nametag/commit/b511439ee1165405bea5b1d70b37e5fb7a5452a2))

## [0.50.1](https://github.com/mattogodoy/nametag/compare/v0.50.0...v0.50.1) (2026-06-15)


### Bug Fixes

* expand PersonForComparison and add email/phone normalization helpers ([9582b29](https://github.com/mattogodoy/nametag/commit/9582b298d72de4117fe1e0787afdb0eff5c2326f))
* implement multi-signal composite similarity scoring ([275b302](https://github.com/mattogodoy/nametag/commit/275b302487d2a0f71b5410680064eb7c8dd94620))
* update API routes to fetch email/phone/birthday for duplicate detection ([7a48ae3](https://github.com/mattogodoy/nametag/commit/7a48ae32801afe4a67dc8c96e4929d158bf24fe1))
* update findDuplicates and findAllDuplicateGroups to use composite scoring ([9a3c17b](https://github.com/mattogodoy/nametag/commit/9a3c17be41f9993bc811a4a5cd289fa0d4f15b96))
* bypass sparsity cap for near-exact names, remove phone auto-flag ([d7b74e3](https://github.com/mattogodoy/nametag/commit/d7b74e3a684a9ae8e62a79eb749e4cc5951a4417))
* update OpenAPI description and strengthen sparsity cap test ([6a98ca7](https://github.com/mattogodoy/nametag/commit/6a98ca7918848fa202544f6aed2711e18461640b))

## [0.50.0](https://github.com/mattogodoy/nametag/compare/v0.49.1...v0.50.0) (2026-06-15)


### Features

* add generic OIDC integration for self-hosted instances ([76b6766](https://github.com/mattogodoy/nametag/commit/76b67667a39eda50e786b86e32b6692cc6c1061b))
* add generic OIDC provider and extract shared OAuth handler ([3e23427](https://github.com/mattogodoy/nametag/commit/3e2342736e371c977b67ef3f6d6e8c3bdc824250))
* add oidc and passwordLogin feature flags ([9997d36](https://github.com/mattogodoy/nametag/commit/9997d3692fbfdc8bac84a4d4ffbe107cc073b14f))
* add OIDC environment variable schema and validation ([872a4cd](https://github.com/mattogodoy/nametag/commit/872a4cdabb5fc7c040ffd23fb81749c19f0e33ce))
* add OIDC login button to login and register pages ([bf015f4](https://github.com/mattogodoy/nametag/commit/bf015f437de50a7f861902d7b0248d7445a67e4a))
* add OIDC to available-providers endpoint ([a4e154d](https://github.com/mattogodoy/nametag/commit/a4e154d85f75fa8b9dd51845d32632713abe7c3a))
* add OIDC-related translation keys to all locales ([39db2dd](https://github.com/mattogodoy/nametag/commit/39db2dd657f9d4ea322686851c122a216689b4c0))


### Bug Fixes

* harden OIDC security - email verification, provider mismatch, API guards, userinfo claims ([14a47c0](https://github.com/mattogodoy/nametag/commit/14a47c0af477fae8b33c06acbce8ae61d08afaa8))
* resolve TypeScript errors in env test ProcessEnv casts ([b2b37dd](https://github.com/mattogodoy/nametag/commit/b2b37dd330513339234ed84543fd05fb588cce3b))
* set idToken: false on OIDC provider to fetch claims from userinfo ([38d2eeb](https://github.com/mattogodoy/nametag/commit/38d2eeb56d947c73c9844d3910b9c1ea006b4a72))

## [0.49.1](https://github.com/mattogodoy/nametag/compare/v0.49.0...v0.49.1) (2026-06-15)


### Bug Fixes

* **carddav:** heal stuck mappings where photo was never re-exported ([844223a](https://github.com/mattogodoy/nametag/commit/844223a15d0903184080856ba3d40eae70ea15ad)), closes [#278](https://github.com/mattogodoy/nametag/issues/278)
* **carddav:** re-export photo when remote vCard lacks PHOTO field ([2e01049](https://github.com/mattogodoy/nametag/commit/2e010499c240d16445b893b87d2fae6a057c1b33)), closes [#278](https://github.com/mattogodoy/nametag/issues/278)
* display full country name on person detail page ([b486e66](https://github.com/mattogodoy/nametag/commit/b486e666072e0954b6a025e22e659685f9d9b070)), closes [#302](https://github.com/mattogodoy/nametag/issues/302)

## [0.49.0](https://github.com/mattogodoy/nametag/compare/v0.48.1...v0.49.0) (2026-06-14)


### Features

* add minisearch dependency for client-side search ([1dfab4f](https://github.com/mattogodoy/nametag/commit/1dfab4fe19daef0c3c1dd257bdb52809a34d071e))
* add MiniSearch index logic with fuzzy and accent-insensitive search ([f7f1760](https://github.com/mattogodoy/nametag/commit/f7f176046f0956d5d691d9cf5d155851d6753fee))
* add search-index API endpoint with denormalized person data ([3bab042](https://github.com/mattogodoy/nametag/commit/3bab042f17bb28f5df5dba161f88b5fd4f2ff8a2))
* add SearchIndexProvider and wire into app layout ([f043b63](https://github.com/mattogodoy/nametag/commit/f043b639a04f2aad517a6f2850603b635c81e56b))
* add SearchIndexProvider with React context for client-side search ([b8c92fc](https://github.com/mattogodoy/nametag/commit/b8c92fc1f9b03a8908e16f85a81e1f0d4ad354a8))
* full-text search across all person data ([ad31c32](https://github.com/mattogodoy/nametag/commit/ad31c32573bebe5ca2af7f2183656d4fa66e60fe))
* switch NavigationSearch to client-side MiniSearch index ([fda104b](https://github.com/mattogodoy/nametag/commit/fda104be6e1cdf033ab4fe183e06630d4ce55144))
* wire refreshIndex() into all mutation points ([59276df](https://github.com/mattogodoy/nametag/commit/59276df7ed5756650d70a9f78f92a36daa3316d1))


### Bug Fixes

* address review findings for CardDAV group sync ([59f8b92](https://github.com/mattogodoy/nametag/commit/59f8b92a489788183f7a88140a67cfc7f72e2c8a))
* extract fetchAndBuildIndex to satisfy react-hooks/set-state-in-effect lint rule ([762f859](https://github.com/mattogodoy/nametag/commit/762f85912bfc89d416d3e4ea97bbde843d1d05a6))
* import all contact fields from JSON export ([9b71ad1](https://github.com/mattogodoy/nametag/commit/9b71ad1c631ccddb37815fa217ef15d6bc8d3f11)), closes [#298](https://github.com/mattogodoy/nametag/issues/298)
* remove unnecessary RouteContext arg from search-index test ([c315d92](https://github.com/mattogodoy/nametag/commit/c315d922dd563bace30aaaba8757e0b87671adc7))
* sync group changes to CardDAV server ([f67c442](https://github.com/mattogodoy/nametag/commit/f67c4426fe03660de19107752487aa64b340b819)), closes [#287](https://github.com/mattogodoy/nametag/issues/287)
* use accented chars in accent-insensitive test, add AND rationale comment ([f77387e](https://github.com/mattogodoy/nametag/commit/f77387ed2b7ece4d83f7c921c3cf6e49ac418828))

## [0.48.1](https://github.com/mattogodoy/nametag/compare/v0.48.0...v0.48.1) (2026-05-31)


### Bug Fixes

* harden API routes for bearer token compatibility ([b5e570a](https://github.com/mattogodoy/nametag/commit/b5e570adc6cf35f6bbe4b95c97564dd09d49a6e6))
* update groups test to expect random color default ([8b4d4d5](https://github.com/mattogodoy/nametag/commit/8b4d4d53bf9aff12947972e333ad6e18704cc92b))

## [0.48.0](https://github.com/mattogodoy/nametag/compare/v0.47.4...v0.48.0) (2026-05-31)


### Features

* add per-user API token authentication for the REST API ([c2aab92](https://github.com/mattogodoy/nametag/commit/c2aab92acfb7fdbcd6fb9af4c63ba02a48b5a3b7)), closes [#286](https://github.com/mattogodoy/nametag/issues/286)
* **dashboard:** widen graph container to 1920px max ([16e2ee9](https://github.com/mattogodoy/nametag/commit/16e2ee9b6708cc2a591f127692162fa9df568009))
* **graph:** add compact prop and responsive canvas height ([82cdd95](https://github.com/mattogodoy/nametag/commit/82cdd957b8f766314a70710bb31c1143d279996c)), closes [#274](https://github.com/mattogodoy/nametag/issues/274)
* **graph:** add ResizeObserver to recenter simulation on resize ([a67d0cf](https://github.com/mattogodoy/nametag/commit/a67d0cf1b5c5fa04d18f8419b37ddb278f19366c))
* per-user API token authentication for the REST API ([1b04eb4](https://github.com/mattogodoy/nametag/commit/1b04eb4250c777f8a900ba5ac724fe1b305a6728))
* **person:** use compact graph sizing on detail page ([580759a](https://github.com/mattogodoy/nametag/commit/580759a59c84fcdc3d0723aba215fc97de31e9eb))

## [0.47.4](https://github.com/mattogodoy/nametag/compare/v0.47.3...v0.47.4) (2026-05-23)


### Bug Fixes

* **carddav:** prevent duplicate vCard creation when enabling sync ([7f42048](https://github.com/mattogodoy/nametag/commit/7f4204807935bced54779ecbf72329c4e2dbe21f)), closes [#282](https://github.com/mattogodoy/nametag/issues/282)

## [0.47.3](https://github.com/mattogodoy/nametag/compare/v0.47.2...v0.47.3) (2026-05-18)


### Bug Fixes

* **carddav:** preserve local photos when remote vCard has no PHOTO field ([862a415](https://github.com/mattogodoy/nametag/commit/862a415abd3fe6904b3410818d4ccf557cc22eef)), closes [#278](https://github.com/mattogodoy/nametag/issues/278)
* **i18n:** language selection not persisting on self-hosted instances ([bd9cd97](https://github.com/mattogodoy/nametag/commit/bd9cd974fc59866b99eccd90e197b87d9bce4232)), closes [#273](https://github.com/mattogodoy/nametag/issues/273)

## [0.47.2](https://github.com/mattogodoy/nametag/compare/v0.47.1...v0.47.2) (2026-05-15)


### Bug Fixes

* use blob URL instead of data URL for photo crop to prevent browser freeze ([b4ca2cc](https://github.com/mattogodoy/nametag/commit/b4ca2cc3db3f79dac8e4a92823635bf34e542056)), closes [#275](https://github.com/mattogodoy/nametag/issues/275)

## [0.47.1](https://github.com/mattogodoy/nametag/compare/v0.47.0...v0.47.1) (2026-05-12)


### Bug Fixes

* **carddav:** add FIRST_LAST format and drop secondLastName from non-FULL ([9547969](https://github.com/mattogodoy/nametag/commit/95479699e505905dfa0f5f2c9d5e7bb054b53143))
* **carddav:** add FIRST_LAST to CardDavNameFormat enum ([35e12a5](https://github.com/mattogodoy/nametag/commit/35e12a5a10853cb8f2cd7fc1162f679dd7210141))
* **carddav:** add FIRST_LAST to name format UI with updated labels and examples ([af95328](https://github.com/mattogodoy/nametag/commit/af95328f96e380bd531fad3d91fca64613b276c9))
* **carddav:** add FIRST_LAST to validation, drift detection, and OpenAPI ([378c6d0](https://github.com/mattogodoy/nametag/commit/378c6d0cef911df9bd7afc943dec3ee6642dd809))
* **carddav:** CJK-aware spacing for FIRST_LAST and add missing tests ([337d7d7](https://github.com/mattogodoy/nametag/commit/337d7d784d835c3e01430b55aa2c310c9c98be3a))

## [0.47.0](https://github.com/mattogodoy/nametag/compare/v0.46.0...v0.47.0) (2026-05-12)


### Features

* **add-nl:** add keys added in 0.46.0 ([71e21a6](https://github.com/mattogodoy/nametag/commit/71e21a63a42f7cd839e3e517f61caef2b27f4514))
* **carddav:** add warning when non-FULL name format hides phone-side name edits ([981636c](https://github.com/mattogodoy/nametag/commit/981636cb8f30a96b08d24620732e13ed0f644c3a))
* **carddav:** detect name drift and re-export when remote name differs ([80f5313](https://github.com/mattogodoy/nametag/commit/80f53138ef415255301a27c5437301a60784afc9))
* **carddav:** rewrite N field alongside FN for iOS/Android compatibility ([018a783](https://github.com/mattogodoy/nametag/commit/018a783fd902c881f03b134a231f95921d6d3119))
* **carddav:** skip name field imports for non-FULL formats ([8a48558](https://github.com/mattogodoy/nametag/commit/8a485586514f134d62a98b20d54a5e5feb82cbda))


### Bug Fixes

* add cardDavNameFormat to test mocks and narrow syncStatus type ([4d8a4b4](https://github.com/mattogodoy/nametag/commit/4d8a4b4b9d02e108ad204cf11f130023ef8aae1a))
* **carddav:** close three gaps in name-format sync safety ([ad9e7bb](https://github.com/mattogodoy/nametag/commit/ad9e7bb2feadaa1b1835ab9abf5eb504cec89723))
* **dateformatdescription:** formatting ([81f16c2](https://github.com/mattogodoy/nametag/commit/81f16c283aabebfb49583d6a70d6d6e97d901840))
* **dateformatdescription:** formatting ([216a29d](https://github.com/mattogodoy/nametag/commit/216a29dc49703c585d52424697a7f99a25a84431))
* remove duplicate date format setting desciption ([#267](https://github.com/mattogodoy/nametag/issues/267)) ([850f193](https://github.com/mattogodoy/nametag/commit/850f1937f8be79bc4576f8c94d6e451a94f78535))
* remove duplicate dateFormatDescription ([5551ea5](https://github.com/mattogodoy/nametag/commit/5551ea540439a498148964dee42cabbe58077173))
* use const for non-reassigned drift detection variables ([add1852](https://github.com/mattogodoy/nametag/commit/add18527cc87bff4cb1ebaf418f7182af3031d1a))

## [0.46.0](https://github.com/mattogodoy/nametag/compare/v0.45.0...v0.46.0) (2026-05-10)


### Features

* **carddav:** accept cardDavNameFormat in connection API ([c2e5335](https://github.com/mattogodoy/nametag/commit/c2e5335689deabd7baf097f030e9ebf5890c0075))
* **carddav:** add cardDavNameFormat and cardDavDisplayName schema fields ([8f749c0](https://github.com/mattogodoy/nametag/commit/8f749c08b43f7ce7c3940f468d97f7b3ac787f93))
* **carddav:** add name format dropdown to sync settings modal ([b19d824](https://github.com/mattogodoy/nametag/commit/b19d8243c45b65fb39bde3f0a2fb3e95f9fc0b3f))
* **carddav:** add per-contact cardDavDisplayName field to person form ([9419171](https://github.com/mattogodoy/nametag/commit/94191711f26bcae4eab4778716a464a325d17238))
* **carddav:** add validation schemas for cardDavNameFormat and cardDavDisplayName ([b207a3f](https://github.com/mattogodoy/nametag/commit/b207a3ff81096700869d7ef244c5f6f2f4c80ac7))
* **carddav:** apply cardDavNameFormat and cardDavDisplayName to vCard FN field ([ca73bdb](https://github.com/mattogodoy/nametag/commit/ca73bdbbf59d9409220654a9795abba07546d0ab))
* **carddav:** improve name format selector with radio options and dynamic example ([9270f3a](https://github.com/mattogodoy/nametag/commit/9270f3af09b081e3ee154ad1b09e93582c3e63c3))
* **carddav:** pass cardDavDisplayName through person service ([b608397](https://github.com/mattogodoy/nametag/commit/b608397176cfa02476fef662465d14adf495584c))
* **carddav:** show pending uploads count on settings page ([e64f9fc](https://github.com/mattogodoy/nametag/commit/e64f9fc2c1e4fd1263f351fa6194d4b3acb17f47))
* **carddav:** thread cardDavNameFormat through sync, auto-export, and bulk export ([1fabf51](https://github.com/mattogodoy/nametag/commit/1fabf515c303bc75c0ffd099b85005736cdc0aa6))
* **i18n:** add translations for CardDAV name format settings ([1698c78](https://github.com/mattogodoy/nametag/commit/1698c78b9a7c4372df96ed7e15274eee7879c242))


### Bug Fixes

* address code review findings ([38c7b7f](https://github.com/mattogodoy/nametag/commit/38c7b7f6f469ef13bc703f0b88996243b0612fdf))
* **carddav:** include pending mappings in synced contacts count ([5508fae](https://github.com/mattogodoy/nametag/commit/5508fae2cac6f4aa99c032d997b04210c4a35dad))
* **carddav:** mark mappings as pending when name format changes ([2317b64](https://github.com/mattogodoy/nametag/commit/2317b64fb2587da9aee3e21609438766840a9b7c))

## [0.45.0](https://github.com/mattogodoy/nametag/compare/v0.44.7...v0.45.0) (2026-05-08)


### Features

* custom fields ([6b54a84](https://github.com/mattogodoy/nametag/commit/6b54a84644189ac82b06afc5d2895826cc0bd7d2))
* **custom-fields:** case-insensitive people-list filter on custom field values ([ac045ad](https://github.com/mattogodoy/nametag/commit/ac045ad0975f2d6b9f13abcf621fb7494a8b04ad))
* **custom-fields:** round-trip in JSON export/import, transfer on merge, strict reorder ([1f0ca95](https://github.com/mattogodoy/nametag/commit/1f0ca95af52b4a43ea6defd690e4b4004a446620))
* **custom-fields:** show template values in merge summary ([e2ec22a](https://github.com/mattogodoy/nametag/commit/e2ec22ac57bfb45c763315c37b00dedbdcae9c60))
* **journal:** accept hasTime in create/update validation ([f857e71](https://github.com/mattogodoy/nametag/commit/f857e71890a7dbe73a32cd9cf542aacfb7d62308))
* **journal:** add hasTime column to journal entries ([5b0da6e](https://github.com/mattogodoy/nametag/commit/5b0da6e74ec10053904daf2f86914290e48fb4aa))
* **journal:** add i18n strings for time toggle ([4d74dfb](https://github.com/mattogodoy/nametag/commit/4d74dfb948e49ab2dd187d8a123f086ede5bd3bb))
* **journal:** add time toggle to entry form ([91b9365](https://github.com/mattogodoy/nametag/commit/91b9365c25db024dc575c6eff02e8ca836ff2cea))
* **journal:** document hasTime in OpenAPI response schema ([7dbafb2](https://github.com/mattogodoy/nametag/commit/7dbafb2b74d365a0dccd8e893c14a65e72e85241))
* **journal:** optional time stamp on entries ([4a87f70](https://github.com/mattogodoy/nametag/commit/4a87f70ee50989cf9ab80687224b2e3ee567ada4))
* **journal:** persist hasTime on create ([8943f55](https://github.com/mattogodoy/nametag/commit/8943f55458b360f9661345121bc2d30be0456f5c))
* **journal:** persist hasTime on update ([10f9d4b](https://github.com/mattogodoy/nametag/commit/10f9d4bb9bdf1a2f9a1a6b683f2b761fcb1dd980))
* **journal:** show optional time on entry detail ([28db6a6](https://github.com/mattogodoy/nametag/commit/28db6a6eecab64bcffdac0b1fc61b62195eb3e29))
* **journal:** show optional time on timeline ([4b4c689](https://github.com/mattogodoy/nametag/commit/4b4c68968c6d20baffa87124b887ec01a9e7be1a))
* **journal:** wire form to hasTime and time state ([4687c98](https://github.com/mattogodoy/nametag/commit/4687c98880b20a21a7e4946861d71a5a6d8b9d80))


### Bug Fixes

* **custom-fields:** allow recreating template after soft-delete; translate 409 ([67c3732](https://github.com/mattogodoy/nametag/commit/67c3732085021647db15e289f88b3fcb2e5ba555))
* **custom-fields:** enforce tier limit on import, bump export version, cache template lookups ([a3e1021](https://github.com/mattogodoy/nametag/commit/a3e1021dcfa69ce7a2e333d115a27d3dcd3acfc9))
* **custom-fields:** sync template list with server refresh ([ab609a8](https://github.com/mattogodoy/nametag/commit/ab609a85854ba4088421a5b098212666db6e1e8e))
* **journal:** render entry date in user timezone on detail page ([77c464a](https://github.com/mattogodoy/nametag/commit/77c464ac7ea2028fd4db90bd3f5bf451c44cfdb6))

## [0.44.7](https://github.com/mattogodoy/nametag/compare/v0.44.6...v0.44.7) (2026-05-05)


### Bug Fixes

* deleted groups still shown on people list ([#255](https://github.com/mattogodoy/nametag/issues/255)) ([c78c6ec](https://github.com/mattogodoy/nametag/commit/c78c6ec76c32e9931e142bdbcc8e4f4a58d04184))
* filter soft-deleted groups from nested person.groups includes ([f4b61df](https://github.com/mattogodoy/nametag/commit/f4b61df7cf866f8a93893f937f966ce16a8ec95a))

## [0.44.6](https://github.com/mattogodoy/nametag/compare/v0.44.5...v0.44.6) (2026-05-04)


### Bug Fixes

* clear lint warnings and edge runtime instrumentation error ([b6022fe](https://github.com/mattogodoy/nametag/commit/b6022fe6c91f335eff8656b05ad38e7f0b715890))
* clear lint warnings and edge-runtime instrumentation error ([0d1791d](https://github.com/mattogodoy/nametag/commit/0d1791deba3579681c3191dc233fd2595d5f68ef))
* **mobile:** add page overflow guard and iOS focus-zoom fix ([548a9a8](https://github.com/mattogodoy/nametag/commit/548a9a88b73dc4fda3c6bac88ebd2dea16a3a1f2))
* **mobile:** bound overflow-x-auto wrappers so scroll stays inside cards ([d0f6d2b](https://github.com/mattogodoy/nametag/commit/d0f6d2b8c636e902da290c8c82d10815de109247))
* **mobile:** enable viewport-fit=cover so safe-area insets apply on iOS ([a1ae7ea](https://github.com/mattogodoy/nametag/commit/a1ae7ea01bf6d412d3992a7e72cf2e86ac726ca7))
* **mobile:** enlarge modal close button and add bottom safe-area padding ([190e7ae](https://github.com/mattogodoy/nametag/commit/190e7aed6077f887176c9dcb9d083881f039204c))
* **mobile:** ensure icon-only controls have 44px touch targets ([5b8f392](https://github.com/mattogodoy/nametag/commit/5b8f392b2546a18ecdfe82fa2a554ed16bf5ef6e))
* **mobile:** form controls render at 16px on phones, text-sm on desktop ([aee7fea](https://github.com/mattogodoy/nametag/commit/aee7fea641f950228b4e80115c8f56b831d13c5b))
* **mobile:** match disabled-state and Cancel button heights to migrated Buttons ([ba63573](https://github.com/mattogodoy/nametag/commit/ba63573265fe7b43d207dbd171b38baee802af45))
* **mobile:** nav and drawer respect safe-area insets ([4269d0c](https://github.com/mattogodoy/nametag/commit/4269d0c83f2e0855f71de1572c573926a99b56bf))
* **mobile:** people-list filters split 50/50 and header buttons fill row on mobile ([5db8105](https://github.com/mattogodoy/nametag/commit/5db810575a26b6d2ad51bef7c520bc7f4628fca9))
* **mobile:** photo modals respect bottom safe-area inset ([a3b0c13](https://github.com/mattogodoy/nametag/commit/a3b0c13bcf182fa603cef5e1e078d856fda3a7ca))
* **mobile:** stack page headers and wrap filter/date rows on narrow viewports ([79e2d8c](https://github.com/mattogodoy/nametag/commit/79e2d8ccc336297520a064041e0fc3bac914d84f))
* **mobile:** tactical bug bash for mobile experience ([08ce133](https://github.com/mattogodoy/nametag/commit/08ce1339ef81d913d835e8beb4fc3f208ba20e21))
* **mobile:** unify primary buttons via Button component, restack people-list filters ([8f96c12](https://github.com/mattogodoy/nametag/commit/8f96c120622557638d688a1ac2905418210ae863))

## [0.44.5](https://github.com/mattogodoy/nametag/compare/v0.44.4...v0.44.5) (2026-05-03)


### Bug Fixes

* **people-merge:** preserve journal entry references when merging contacts ([f514632](https://github.com/mattogodoy/nametag/commit/f514632a1b8130c45a875f79d55452411af8bd74))

## [0.44.4](https://github.com/mattogodoy/nametag/compare/v0.44.3...v0.44.4) (2026-04-30)


### Bug Fixes

* **dates:** preserve calendar date across timezones (closes [#218](https://github.com/mattogodoy/nametag/issues/218)) ([b1a6106](https://github.com/mattogodoy/nametag/commit/b1a6106cf04201bfd17580148a0f92edb3445162))
* **dates:** preserve calendar date across timezones for last contact, anniversary, and vCard export ([68acf63](https://github.com/mattogodoy/nametag/commit/68acf632a28503693ea36f5bb15d16c7f2f7f739))
* **important-dates:** show reminder limit message and rename Memorial to Date of Death ([25c734b](https://github.com/mattogodoy/nametag/commit/25c734b44d5af648023889b8e077b59b8a5618a5)), closes [#203](https://github.com/mattogodoy/nametag/issues/203)

## [0.44.3](https://github.com/mattogodoy/nametag/compare/v0.44.2...v0.44.3) (2026-04-29)


### Bug Fixes

* **photos:** downsize crops client-side and lift 10MB upload ceiling ([55ce430](https://github.com/mattogodoy/nametag/commit/55ce430d5dda75feae03e01cbe5d311e100210a9))

## [0.44.2](https://github.com/mattogodoy/nametag/compare/v0.44.1...v0.44.2) (2026-04-29)


### Bug Fixes

* **graph:** clone edges per recompose so forceLink sees fresh string ids ([ecf46a3](https://github.com/mattogodoy/nametag/commit/ecf46a3061623e45c6d5f95353d935d100961cbb))

## [0.44.1](https://github.com/mattogodoy/nametag/compare/v0.44.0...v0.44.1) (2026-04-28)


### Bug Fixes

* **graph:** photos render at default zoom, no more black-circle stub ([0bf19f1](https://github.com/mattogodoy/nametag/commit/0bf19f108cee36bb876dc95214a725858fdb46ea))

## [0.44.0](https://github.com/mattogodoy/nametag/compare/v0.43.3...v0.44.0) (2026-04-28)


### Features

* **graph:** canvas renderer + group-bubble clustering ([671ea9f](https://github.com/mattogodoy/nametag/commit/671ea9f96ed437186fe8f4c241989d03bd35b11b))

## [0.43.3](https://github.com/mattogodoy/nametag/compare/v0.43.2...v0.43.3) (2026-04-26)


### Bug Fixes

* **carddav:** recover from server-deleted contacts instead of looping forever ([c3784d8](https://github.com/mattogodoy/nametag/commit/c3784d8bc4bb8569d222381c998ecd628e9d7a78))
* **carddav:** use item grouping for non-standard EMAIL/TEL/ADR labels ([bd71618](https://github.com/mattogodoy/nametag/commit/bd716188ea1d6c687401ec44d18d196dcfc6fa26))

## [0.43.2](https://github.com/mattogodoy/nametag/compare/v0.43.1...v0.43.2) (2026-04-22)


### Bug Fixes

* **carddav:** drop REV/PRODID round-trip and fix backslash unescape ([8b01d79](https://github.com/mattogodoy/nametag/commit/8b01d7972e5cfbe66656454d9e7a4dc18367ab6c))

## [0.43.1](https://github.com/mattogodoy/nametag/compare/v0.43.0...v0.43.1) (2026-04-22)


### Features

* **carddav:** log outgoing vCard on push failure ([c8aedab](https://github.com/mattogodoy/nametag/commit/c8aedabd38a0c93952a048cab71a9861f235eff8))


### Bug Fixes

* **docker:** install tzdata so TZ env var can resolve non-UTC zones ([39998e8](https://github.com/mattogodoy/nametag/commit/39998e8038b2347b1e18bc1b58aff5e6e718f968))


### Miscellaneous

* release 0.43.1 ([8978e43](https://github.com/mattogodoy/nametag/commit/8978e438bc567df4c24804b54be1e19c257c476e))

## [0.43.0](https://github.com/mattogodoy/nametag/compare/v0.42.2...v0.43.0) (2026-04-22)


### Features

* add API endpoint for name display format preference ([7664808](https://github.com/mattogodoy/nametag/commit/766480825d946e5b35fb2cdd6585772971fd5527))
* add group filtering in network graph ([8df671a](https://github.com/mattogodoy/nametag/commit/8df671ab910e6fa005eaa9aa002b6b701de0a151))
* add i18n translations for name display format setting ([1627fd3](https://github.com/mattogodoy/nametag/commit/1627fd3d1de13d5d329863bdb1b997f12cebe3b1))
* add missing locale strings for pending languages ([87a1117](https://github.com/mattogodoy/nametag/commit/87a1117230aeb581757fa37ef1acbc5df5abdc99))
* add Name Display Format selector to appearance settings ([cbd6dd1](https://github.com/mattogodoy/nametag/commit/cbd6dd1120861f5354820c0f80d1b74192246788))
* add NameDisplayFormat enum and user preference field ([00266c0](https://github.com/mattogodoy/nametag/commit/00266c02f4d5067e94d3b9622e58a3354f716fb8))
* add nameDisplayFormat parameter to name formatting functions ([0f2bd3d](https://github.com/mattogodoy/nametag/commit/0f2bd3dc4a92f47b36afc99d9d370c02d267da4d))
* add random color generation ([04f551a](https://github.com/mattogodoy/nametag/commit/04f551a51e83d6b8b5526a83f06135221abe3f90))
* apply nameDisplayFormat to upcoming events and reminder emails ([43b44fa](https://github.com/mattogodoy/nametag/commit/43b44fadbc05c4dae1f607c75c7ff69a0bb846cb))
* **auth:** emit auth.login.succeeded and auth.login.failed domain events ([e4e8646](https://github.com/mattogodoy/nametag/commit/e4e86466f556697315c3add59ad1ef37c60570df))
* **carddav:** emit autoExport.failed and autoUpdate.failed domain events ([a46d816](https://github.com/mattogodoy/nametag/commit/a46d8161d024b1729c8f45a18d617e4499975d87))
* **carddav:** emit sync.finished, push.failed, conflict.created domain events ([0b5926f](https://github.com/mattogodoy/nametag/commit/0b5926f7c7d4de30ec0442f4f4de08e84b5622b7))
* configurable name display format ([4da4306](https://github.com/mattogodoy/nametag/commit/4da43068b739e74a2744d99ce2c67483f96bb612))
* **cron:** open jobId scope and emit cron.carddav.* events ([5c1960a](https://github.com/mattogodoy/nametag/commit/5c1960afffaa0e3d32fe22eb6b6735534a192375))
* **errors:** add AppError and ExternalServiceError base classes ([d25ef48](https://github.com/mattogodoy/nametag/commit/d25ef48cc97efddf44e4e7361ea933c1d1ec78da))
* **http:** open ALS scope in withLogging, add userId in withAuth ([d128269](https://github.com/mattogodoy/nametag/commit/d1282698cf6ede1c6b756043ec73644b541273b2))
* integrate GraphFilterHelpModal and refactor filter pill rendering in UnifiedNetworkGraph ([a3172be](https://github.com/mattogodoy/nametag/commit/a3172be80c28a22f53eafc176bbaa2e1b175b953))
* **logger:** add ALS mixin and AppError-aware err serializer ([98f2d89](https://github.com/mattogodoy/nametag/commit/98f2d894b8dabaa5515c14171c92e11a809081ea))
* **logging:** add AsyncLocalStorage-backed request context ([a001f9c](https://github.com/mattogodoy/nametag/commit/a001f9c7ac0eb32e1107ed504c0b51f4e0560617))
* **logging:** add readBodySafely for capturing truncated HTTP error bodies ([b2f49e9](https://github.com/mattogodoy/nametag/commit/b2f49e9bfc50d0e8bbe8907ab26e0177bee6016e))
* pass nameDisplayFormat through graph routes ([905b69b](https://github.com/mattogodoy/nametag/commit/905b69b27c8c7ccb912301dfbd70191a78c227d5))
* propagate nameDisplayFormat to all name display call sites ([0a22b9f](https://github.com/mattogodoy/nametag/commit/0a22b9f8f2e6e949527360b585bce89ff130e332))


### Bug Fixes

* add missing translation for generate random color button ([aad0f00](https://github.com/mattogodoy/nametag/commit/aad0f00c32ac040104e91e1194a0212ca234526e))
* add nameDisplayFormat to mock user objects in locale test ([e7f4dce](https://github.com/mattogodoy/nametag/commit/e7f4dce736674ebc2f07fe0bf0204ca7423901ae))
* add nameDisplayFormat to profile endpoint and OpenAPI spec ([0b515e7](https://github.com/mattogodoy/nametag/commit/0b515e7316c6e39bd3ef8bc4c4a7f7e31694cf27))
* apply nameDisplayFormat to pills and timeline, keep dropdowns showing full names ([314e9f4](https://github.com/mattogodoy/nametag/commit/314e9f48fa3806e5f8073c48031d9261d03e6f69))
* **carddav:** capture response body and throw ExternalServiceError on HTTP failures ([309de9d](https://github.com/mattogodoy/nametag/commit/309de9da394d423f69ff8856bc8a28356302d44e))
* change modal backdrop to use new opacity syntax ([79ca8b9](https://github.com/mattogodoy/nametag/commit/79ca8b901a068965c5bc001fcaaf83993093e11e))
* graph group pill and aria labels ([d119c60](https://github.com/mattogodoy/nametag/commit/d119c606b00492ffc5ba45fbeacd306e90d2688e))
* improve visual design of graph filter help button ([5ee98c2](https://github.com/mattogodoy/nametag/commit/5ee98c2f4ada4ec674948d9653b9f99bded0ea89))
* **logger:** bindings and record fields win over ALS mixin; context spread can't overwrite err fields ([86eabd3](https://github.com/mattogodoy/nametag/commit/86eabd3af9b48c131e2e6dce6bb993769f09b1c2))
* modal focus trap logic ([3576fa3](https://github.com/mattogodoy/nametag/commit/3576fa395e6e0aada61eac822e06094b70c16cf2))
* pass nameDisplayFormat from all server pages to client components ([dc9a3f4](https://github.com/mattogodoy/nametag/commit/dc9a3f4df343a4db566a73d9d595dbab18879e43))
* remove unused formatFullName import from RelationshipManager ([9ad4b71](https://github.com/mattogodoy/nametag/commit/9ad4b7181cdb784b301a27032a42249e9e69132a))
* resolve typecheck errors in new test files and normalize personId context in syncToServer ([3ba3c94](https://github.com/mattogodoy/nametag/commit/3ba3c94203d5fcf334f78c8983c7fde1c4c2f4ae))
* specify locale in formatDateWithoutYear function to ensure correct month names regardless of system locale settings ([1d0f8e4](https://github.com/mattogodoy/nametag/commit/1d0f8e4cfa43c5415b63462e579ad6d67c447b0a))
* update OpenAPI spec to reflect new group filtering options for dashboard graph endpoint ([256b50a](https://github.com/mattogodoy/nametag/commit/256b50afc465b0909b95d6054c2d1e8e33e80eac))
* update test to match new button label for generating random color ([7726a0f](https://github.com/mattogodoy/nametag/commit/7726a0f6ac787f9f770077e6eaa8828cfb086ac6))
* use formatGraphName for display-name contexts so nickname-preferred works ([fa16567](https://github.com/mattogodoy/nametag/commit/fa1656756f86cc43e4a7335fa29435c7f1f3d55f))
* use formatGraphName in all display-name contexts so nickname-preferred works everywhere ([2e1fefe](https://github.com/mattogodoy/nametag/commit/2e1fefeafc67a61bb8d1189113f5d334a538d614))
* use new icon in relationship type form ([f9e509f](https://github.com/mattogodoy/nametag/commit/f9e509fb943bba9c75cd6e10d32de907745f016e))

## [0.42.2](https://github.com/mattogodoy/nametag/compare/v0.42.1...v0.42.2) (2026-04-09)


### Bug Fixes

* use native ARM64 runner instead of QEMU emulation ([fb1e053](https://github.com/mattogodoy/nametag/commit/fb1e05300ba1128bf875631f11c6c92a7d17b7dd))

## [0.42.1](https://github.com/mattogodoy/nametag/compare/v0.42.0...v0.42.1) (2026-04-09)


### Bug Fixes

* add z-index for navbar to fix search stacking issue ([3db785d](https://github.com/mattogodoy/nametag/commit/3db785d2d950def517fa15f8d5cdeedbb92109c4))
* make orphan warning tooltip readable in light mode ([b48876f](https://github.com/mattogodoy/nametag/commit/b48876f2e5a5450d1d8d5cd347e1bd44f182612b)), closes [#209](https://github.com/mattogodoy/nametag/issues/209)

## [0.42.0](https://github.com/mattogodoy/nametag/compare/v0.41.0...v0.42.0) (2026-03-31)


### Features

* redesign release notes to be warmer and less technical ([869b9e6](https://github.com/mattogodoy/nametag/commit/869b9e62b815dcd93cdd885f1803ff0d7c523fcd))


### Bug Fixes

* prevent UniqueConstraintViolation on personId during CardDAV import ([f1841de](https://github.com/mattogodoy/nametag/commit/f1841de340acaa6825d2d24ea1acd44a27c1d307)), closes [#197](https://github.com/mattogodoy/nametag/issues/197)
* suppress already-mapped contacts from CardDAV import UI ([ef05544](https://github.com/mattogodoy/nametag/commit/ef05544612279124c5ce1998f672de2d58e465d7))

## [0.41.0](https://github.com/mattogodoy/nametag/compare/v0.40.0...v0.41.0) (2026-03-29)


### Features

* add delete button with confirmation dialog to journal entry detail ([0548d47](https://github.com/mattogodoy/nametag/commit/0548d47eed373c5166b92f8ff86d6253dd9d84f4))
* add GET and POST /api/journal endpoints ([c0df406](https://github.com/mattogodoy/nametag/commit/c0df406269ec94926f9e82c696dbe1f86b658f09))
* add GET/PUT/DELETE /api/journal/[id] endpoints ([1dc2e37](https://github.com/mattogodoy/nametag/commit/1dc2e37a54db77a8e7fdf6de451900be61c5a6d2))
* add journal endpoints to OpenAPI spec ([a7cf5e5](https://github.com/mattogodoy/nametag/commit/a7cf5e5455361d0a056cd3eb7fdf60f896544e74))
* add journal pages — timeline, new, detail, edit ([3bad3f5](https://github.com/mattogodoy/nametag/commit/3bad3f5521b362922c273868212a37de0d675206))
* add journal section to person detail page ([92bd26d](https://github.com/mattogodoy/nametag/commit/92bd26d6c1add2071d26d9d96a07b1320a774619))
* add Journal to navigation bar ([0b5d310](https://github.com/mattogodoy/nametag/commit/0b5d310113d426cc47aba020b3d88c079d414243))
* add journal translations for all 6 locales ([1e8896d](https://github.com/mattogodoy/nametag/commit/1e8896d51ad52e049d75ddb116412dac8718137b))
* add journal Zod validation schemas ([7542120](https://github.com/mattogodoy/nametag/commit/754212027127ce7b7ff1fc54cbcb466a8dc25cd7))
* add JournalEntry and JournalEntryPerson models ([ae9c382](https://github.com/mattogodoy/nametag/commit/ae9c382f975d193541460cf4c88f3720222ae926))
* add JournalEntryForm client component ([181517f](https://github.com/mattogodoy/nametag/commit/181517f3c107ec585cfb483a616f9f7c3027446e))
* add JournalTimeline component with month grouping ([ed81335](https://github.com/mattogodoy/nametag/commit/ed813359b5a94f8caa0736a5b5c5f60b43ba9375))
* add success toast on journal entry save ([1e2e239](https://github.com/mattogodoy/nametag/commit/1e2e239d36254a25259289b5806f923251935275))
* center and widen search bar, rename Relationship Types to Relationships in nav ([320a1d3](https://github.com/mattogodoy/nametag/commit/320a1d3bb118c2c803ab369aa0aab403147da671))
* include journal entries in JSON import/export ([db30c0d](https://github.com/mattogodoy/nametag/commit/db30c0dd01012581962ed57671e5786bdaf2e213))
* increase entry preview to text-sm with 3-line clamp and more padding ([27c5ca0](https://github.com/mattogodoy/nametag/commit/27c5ca00a20bc4594c80cf49732e831b92c64743))
* Journal — encounters timeline with person integration ([4ba7c48](https://github.com/mattogodoy/nametag/commit/4ba7c48a9b7022347bbce788313ffa872a5f4bf2))
* remove create buttons from desktop nav tab bar ([b9a4c4c](https://github.com/mattogodoy/nametag/commit/b9a4c4cf16c007745c5cd548ea986d558c50f010))
* restyle nav items as tab bar with underline active indicator ([574af14](https://github.com/mattogodoy/nametag/commit/574af14cffe7bbf1dfc6aeeb76a8511d3a03612b))
* strengthen entry card hover with 60% border opacity and shadow ([09c9848](https://github.com/mattogodoy/nametag/commit/09c98481af98b49269bc8aafd2d6fdfbd8cf3947))
* style Write one as pill button matching Update to today ([bf8259f](https://github.com/mattogodoy/nametag/commit/bf8259fad31e5e9c2161b43ff753dd640aa72b89))
* truly center search bar using absolute positioning ([001cd47](https://github.com/mattogodoy/nametag/commit/001cd47e444081e9bfd62e93a41ceb2923e57447))
* two-row navbar — logo/search/user on top, nav items centered below ([b14f945](https://github.com/mattogodoy/nametag/commit/b14f9454da6077e87a3137a1bfad5341a7f78747))
* use PillSelector for multi-person filtering on journal page ([c428baf](https://github.com/mattogodoy/nametag/commit/c428baf9ff9f8f1d38057ac2902d27e7d38ed3f0))
* use warm accent color for timeline dots and month headers ([d606f55](https://github.com/mattogodoy/nametag/commit/d606f5579d53826051e5c365fbfdcc07e80c6a45))
* warmer empty state copy for first-time journal experience ([6fb786a](https://github.com/mattogodoy/nametag/commit/6fb786aa8e8f48ca14d43ea0d34041c9c2743de1))
* warn on unsaved changes when navigating away from journal form ([00d44af](https://github.com/mattogodoy/nametag/commit/00d44afc751ff51778b04b0d01b2f5d3344fa2d9))


### Bug Fixes

* **a11y:** add aria-current to nav, label to search, fix tooltip aria-describedby ([da9ced7](https://github.com/mattogodoy/nametag/commit/da9ced7392fb9da266db25eee6b4312dc255d627))
* **a11y:** add aria-live to error, aria-busy to submit, article wrapper for body ([09ba183](https://github.com/mattogodoy/nametag/commit/09ba18363d1bca47e2ff70109859321c839ec6b4))
* **a11y:** add dialog role and aria-modal to mobile menu ([3fe1ed5](https://github.com/mattogodoy/nametag/commit/3fe1ed5dbba550480376bcc4e62bd782f2c626f4))
* **a11y:** expand checkbox touch target to 44px with label wrapping ([1a21753](https://github.com/mattogodoy/nametag/commit/1a21753cb77547ca1605f115b55e2cbdf3dd33c5))
* add journalEntry mock to export tests ([1f7c575](https://github.com/mattogodoy/nametag/commit/1f7c575b3d0ab30495a77a4c00e7f297ce79fee7))
* align search bar with nav items by removing mx-auto ([b40f0bd](https://github.com/mattogodoy/nametag/commit/b40f0bdf4e6f48c6f507f62c95ab9af9c815b510))
* bump nav breakpoint to xl to prevent overlap with 5 items ([7637a96](https://github.com/mattogodoy/nametag/commit/7637a96773941f75135c98c26932f9a9ff686d58))
* derive filter state from URL props so nav resets filters ([9a07fc2](https://github.com/mattogodoy/nametag/commit/9a07fc2f60a64ab022a2a8b4d492734dd19854f5))
* destructure locale prop in JournalSection ([f3a860f](https://github.com/mattogodoy/nametag/commit/f3a860f266ab15346dcb29eca1c32d94a804ecf6))
* extract journal filters into client component for interactivity ([35ded7c](https://github.com/mattogodoy/nametag/commit/35ded7c23a9de56f2ce9c474c1e1850dc139a8a9))
* handle ISO date strings in JournalTimeline date parsing ([18b6b1f](https://github.com/mattogodoy/nametag/commit/18b6b1fda191383d38c80831ce9357084baa8cbd))
* make search and person filter interactive on journal page ([8167fc5](https://github.com/mattogodoy/nametag/commit/8167fc55f3ca6678f1e3669149b0368b7a03a7fa))
* narrow nameOrder type in JournalFilters to fix build ([e04a915](https://github.com/mattogodoy/nametag/commit/e04a91565bdb43baa8c116fa0a42aa9d83a6d682))
* normalize person pill sizing between timeline and detail page ([2c72f0e](https://github.com/mattogodoy/nametag/commit/2c72f0eed73c24b685c14438c088ff11769d277c))
* pass locale to JournalSection to prevent hydration mismatch ([2ed98cf](https://github.com/mattogodoy/nametag/commit/2ed98cf4642911f34f1d6aaa3064f31970a133a7))
* **polish:** enlarge tooltip button to 20px, remove redundant title attr ([fd6fb58](https://github.com/mattogodoy/nametag/commit/fd6fb58684eafb57c1a01152d2d9eea38c49ac62))
* **polish:** use Button component, fix 11px badge text to 12px ([ff85d7d](https://github.com/mattogodoy/nametag/commit/ff85d7d174d93558525dd47bd512e851cb4262d8))
* prevent duplicate person pill from React strict mode double-effect ([4c1fa7a](https://github.com/mattogodoy/nametag/commit/4c1fa7a54e325489b68fa6e6db7252dc27749715))
* read entry.id from API response correctly in journal form ([6d50031](https://github.com/mattogodoy/nametag/commit/6d50031e193361904068c5f86a90de819cf96299))
* remove misleading trash recovery message from delete confirmation ([044f870](https://github.com/mattogodoy/nametag/commit/044f8704e1be2de19ebc425102c10ccb34fd3ece))
* remove redundant Filter by person label from journal filters ([dd86a71](https://github.com/mattogodoy/nametag/commit/dd86a71d74c7c436a43a73aa934a5ecb9e6894cb))
* require children for ConfirmationModal, update delete description ([6626e56](https://github.com/mattogodoy/nametag/commit/6626e56d3bcc4b231daea6b41600f03dd467a904))
* resolve lint errors — unused import, const, hook order, unused var ([a754875](https://github.com/mattogodoy/nametag/commit/a75487533424c0d90fa1c6fc39b599ac33c908a4))
* **responsive:** responsive date column, tooltip overflow, nav search padding ([7f2b7a9](https://github.com/mattogodoy/nametag/commit/7f2b7a96616901f46e034cabb3edfd970471515c))
* security/data integrity fixes from PR review ([b94dce2](https://github.com/mattogodoy/nametag/commit/b94dce28507976f422ae8718268c4fb554879664))
* sort journal entries by date desc then createdAt desc ([f4012a6](https://github.com/mattogodoy/nametag/commit/f4012a67643540cef101909cfde99c64d1425553))
* sort journal entry on person detail by date then createdAt desc ([00a98a3](https://github.com/mattogodoy/nametag/commit/00a98a32eed7f3bdbc431e3141e16f93161ca6fe))
* use book icon instead of plus in Write one button ([23eacff](https://github.com/mattogodoy/nametag/commit/23eacff91ea1e8567d6dc91e6c217f4a16601f09))
* use EASTERN enum value for name order in JournalSection ([bfe014e](https://github.com/mattogodoy/nametag/commit/bfe014e1c8c9586e4e426d9f5877595b64fe5b1a))


### Performance

* move navIcons/navItems to module scope, memoize groupByMonth ([ce1cc78](https://github.com/mattogodoy/nametag/commit/ce1cc78b125da5989019a2018d1c4e10b0c85292))

## [0.40.0](https://github.com/mattogodoy/nametag/compare/v0.39.2...v0.40.0) (2026-03-26)


### Features

* UI overhaul — warm palette, accessibility, design tokens, performance ([1374679](https://github.com/mattogodoy/nametag/commit/137467965cf89beae83eec21897f742dc2a00e5f))

## [0.39.2](https://github.com/mattogodoy/nametag/compare/v0.39.1...v0.39.2) (2026-03-23)


### Bug Fixes

* resolve CSRF origin rejection and legacy date validation on self-hosted setups ([ac3a8ad](https://github.com/mattogodoy/nametag/commit/ac3a8adbc3cbf799878a9d4c8bb9526fe633401c)), closes [#180](https://github.com/mattogodoy/nametag/issues/180)

## [0.39.1](https://github.com/mattogodoy/nametag/compare/v0.39.0...v0.39.1) (2026-03-18)


### Bug Fixes

* downgrade JWTSessionError logging from error to debug level ([8d3abf1](https://github.com/mattogodoy/nametag/commit/8d3abf1f484b99f9cd0889a14e44461f0378d471))
* resolve TS2698 spread error in auth logger debug callback ([f41a18d](https://github.com/mattogodoy/nametag/commit/f41a18dcd12ca5f2ae1f27ec303964ed459e9440))

## [0.39.0](https://github.com/mattogodoy/nametag/compare/v0.38.2...v0.39.0) (2026-03-17)


### Features

* add predefined important date type constants and display helper ([1b160b3](https://github.com/mattogodoy/nametag/commit/1b160b31c2abaf88c4c178f2c6bdae394c871d3e))
* add predefined important date type translations for all 6 locales ([e76f694](https://github.com/mattogodoy/nametag/commit/e76f6940a2b378b15a4575e8d365dd1ff6cfc5bf))
* add reusable ComboboxInput component for editable dropdowns ([64533ed](https://github.com/mattogodoy/nametag/commit/64533edaf44d27cb342f659810ef0c09afb6ece1))
* add type field to important date validation schemas ([ce715dd](https://github.com/mattogodoy/nametag/commit/ce715dd742f06ad393c8fd01a3cc5acce05dfd31))
* add type field to ImportantDate with migration backfill ([95e6eba](https://github.com/mattogodoy/nametag/commit/95e6eba46101ebfddae7d7ebedecd1dca15c05d7))
* add type field to ImportantDateItem interface and PersonForm props ([ba2043d](https://github.com/mattogodoy/nametag/commit/ba2043d9a11c2afd4ee4160fd8bd028a2849f688))
* pass type field through service layer, API routes, and restore endpoint ([36fe3ff](https://github.com/mattogodoy/nametag/commit/36fe3ff6ae7896362847636485a019a42339c2e5))
* predefined important date types with combobox UI ([77bc79b](https://github.com/mattogodoy/nametag/commit/77bc79b33572a125c72f265a7ac0e9040eef8e79))
* replace title text input with combobox in ImportantDatesManager ([30b40f7](https://github.com/mattogodoy/nametag/commit/30b40f74485ccccac1bab0e9b646da60b8a81264))


### Bug Fixes

* CardDAV import sets type field for BDAY/ANNIVERSARY roundtrip ([3ce7bd3](https://github.com/mattogodoy/nametag/commit/3ce7bd3b8c4a0e131e6fdfaea5cf00491f133a08))
* remove partial unique index to avoid Prisma drift, enforce uniqueness in app layer ([f3a1d3c](https://github.com/mattogodoy/nametag/commit/f3a1d3cd0a91d01fc0cbb46175a5451c5d9ead58))
* resolve lint errors in ComboboxInput (effect setState, ARIA attributes) ([5820c31](https://github.com/mattogodoy/nametag/commit/5820c318dbf9f8fed1a292ba145a6a1b04825676))
* use getDateDisplayTitle for localized date title display across all sites ([0ba0bef](https://github.com/mattogodoy/nametag/commit/0ba0bef32ccd6c21ca018314183d99af30405c68))
* use type field for CardDAV BDAY/ANNIVERSARY export (language-proof) ([b494cfa](https://github.com/mattogodoy/nametag/commit/b494cfafb08babed69d5face2d14bd5e6170f3a9))
* widen formatDateForEmail locale type to support all locales ([c5148cb](https://github.com/mattogodoy/nametag/commit/c5148cb30fb8335c0525bc1487b88cdff418a1ff))

## [0.38.2](https://github.com/mattogodoy/nametag/compare/v0.38.1...v0.38.2) (2026-03-15)


### Bug Fixes

* remove duplicate auth key in locale files causing missing translations ([e1a858f](https://github.com/mattogodoy/nametag/commit/e1a858fe28e9c5320bcd5bd256ee1cdd9ed9899f))

## [0.38.1](https://github.com/mattogodoy/nametag/compare/v0.38.0...v0.38.1) (2026-03-15)


### Bug Fixes

* copy locales directory to production Docker image ([c1356a3](https://github.com/mattogodoy/nametag/commit/c1356a35cd4caf053de0bcff31867bf802efc1c8))

## [0.38.0](https://github.com/mattogodoy/nametag/compare/v0.37.1...v0.38.0) (2026-03-15)


### Features

* add account lockout after 10 failed login attempts ([0a765f1](https://github.com/mattogodoy/nametag/commit/0a765f125d62e3c91f2ec4a640e902e7771b908d))
* add account lockout fields to User model ([975669c](https://github.com/mattogodoy/nametag/commit/975669c6f11601d49b30d3d1b7dee8f6488e652b))
* add StripeEvent model for webhook idempotency ([670d7a8](https://github.com/mattogodoy/nametag/commit/670d7a82df9914a8a7cc3239326daf4fc406f5eb))
* send email notification on account lockout with i18n ([16ef3e0](https://github.com/mattogodoy/nametag/commit/16ef3e01532a160263aa065456205db5211f774f))


### Bug Fixes

* add 5-second DNS resolution timeout to SSRF checks ([0a965de](https://github.com/mattogodoy/nametag/commit/0a965de0dfdee2d0c3831cc94105095f11205eb9))
* add CSRF origin validation to state-changing API endpoints ([eab27a9](https://github.com/mattogodoy/nametag/commit/eab27a90f9838c5b0eaa7bd18758803208c2e64a))
* add CSRF validation to unauthenticated auth endpoints ([93bfcdb](https://github.com/mattogodoy/nametag/commit/93bfcdbb08dd98de9ef4346f429ce9381e06c68c))
* add idempotency to Stripe webhook handler using unique constraint ([77329de](https://github.com/mattogodoy/nametag/commit/77329dee4990a1f82d78c59ba5349e472242ac05))
* add missing lockout fields to locale test mock objects ([91b1a23](https://github.com/mattogodoy/nametag/commit/91b1a236c70f9ec67fc36bdf9d86b8c1ebb69ea6))
* add rate limiting to email verification endpoint ([1c92410](https://github.com/mattogodoy/nametag/commit/1c9241013391b127578836f858854b6bc25792f2))
* add SSRF protection to photo URL downloads ([41b2645](https://github.com/mattogodoy/nametag/commit/41b26452a040b06eb424a45033360757ca9e19f8))
* expand Permissions-Policy header to restrict additional browser features ([377ddcc](https://github.com/mattogodoy/nametag/commit/377ddcc252c0111f81fe376eff81a8cfbf403a3c))
* hash email verification tokens before storing in database ([5e5ce3b](https://github.com/mattogodoy/nametag/commit/5e5ce3b4b3646d6ea57e6b94c1167d0637acafa5))
* hash password reset tokens before storing in database ([f115463](https://github.com/mattogodoy/nametag/commit/f1154636ac22febb0cf44dc41e3cd60aff44a450))
* make CSP environment-aware — unsafe-eval only in development ([d237a72](https://github.com/mattogodoy/nametag/commit/d237a720c7c4382eccf4f1a58a30a4d8f3ae3b66))
* remove unsafe-eval from CSP script-src directive ([54c8e3a](https://github.com/mattogodoy/nametag/commit/54c8e3ad8936953d0cb67de999a2678e5217779f))
* remove unsafe-inline from CSP script-src directive ([3c2fd16](https://github.com/mattogodoy/nametag/commit/3c2fd164f3bb297a7f2e8faf384180e09802a293))
* require STRIPE_WEBHOOK_SECRET in SaaS mode env validation ([fb10653](https://github.com/mattogodoy/nametag/commit/fb1065362bc260325abea78f7d1231b66ac1fc7b))
* resolve TypeScript error in csrf.ts missing return statement ([938f6aa](https://github.com/mattogodoy/nametag/commit/938f6aa5ef3ab75f0e0f4b460ae23eb90281fa11))
* restore unsafe-inline in CSP — required for Next.js hydration ([e22d046](https://github.com/mattogodoy/nametag/commit/e22d0463bedd3f8af3483be9b0a8b256fd6a6ee5))
* update lockout email test to use objectContaining for flexibility ([015f9c4](https://github.com/mattogodoy/nametag/commit/015f9c45de366a3c12341e4ec50b8f765fbe04e0))
* validate locale in lockout email, surface account-locked error to user ([68cd6d8](https://github.com/mattogodoy/nametag/commit/68cd6d8c999f0499e28d8ddf1a0edbf215dfd137))
* validate PHOTO_STORAGE_PATH and prevent path traversal ([e2280da](https://github.com/mattogodoy/nametag/commit/e2280da508e1484a1c49f11296886c2335d48090))

## [0.37.1](https://github.com/mattogodoy/nametag/compare/v0.37.0...v0.37.1) (2026-03-13)


### Bug Fixes

* avoid server-only imports in ImportContactsList client component ([7143271](https://github.com/mattogodoy/nametag/commit/714327111d4945abf92f52e5456e44de6e05c5c5))
* resolve 28 TypeScript errors failing CI type check ([0180a85](https://github.com/mattogodoy/nametag/commit/0180a85be8bbe2b9e402d5a752136353cc6790fa))
* resolve eslint warnings for unused imports and console statement ([40bbf2b](https://github.com/mattogodoy/nametag/commit/40bbf2bedc1f6a07eaaa2fba1c0e2278551db52a))
* use CardDavConnection type in merge route deleteSecondaryVCard ([2561d65](https://github.com/mattogodoy/nametag/commit/2561d6578d3bfd9f1402ab8e0b6b63a61ec461fc))

## [0.37.0](https://github.com/mattogodoy/nametag/compare/v0.36.0...v0.37.0) (2026-03-13)


### Features

* add eastern name order support to formatting functions ([1b1c452](https://github.com/mattogodoy/nametag/commit/1b1c4527f1234134a0b6ad8985874883009e006d))
* add name order i18n translations for all 6 locales ([570b674](https://github.com/mattogodoy/nametag/commit/570b6745457a313d8003c6840328e0adffedc841))
* add name order selector to appearance settings ([3d42f64](https://github.com/mattogodoy/nametag/commit/3d42f6404c17ef4b50127350d9082c4fb7713e73))
* add name-order API route and validation schema ([349cad3](https://github.com/mattogodoy/nametag/commit/349cad390344ac721b8067e439259fd0298c9820))
* add NameOrder enum and nameOrder field to User model ([42aef63](https://github.com/mattogodoy/nametag/commit/42aef63230c90eab0cafc59474857182d4f2a010))
* auto-detect CJK characters to omit spaces in eastern name order ([b97aa17](https://github.com/mattogodoy/nametag/commit/b97aa170155112d70161d5ea7c82be338dada62a))
* Eastern name order support ([a48b89a](https://github.com/mattogodoy/nametag/commit/a48b89a5adc8bddfd28d48714ef5a4edd4d46dc2))
* thread nameOrder through all client-side call sites ([4ecc303](https://github.com/mattogodoy/nametag/commit/4ecc3036345d17ffb516ffc2fa62438341e4fac4))
* thread nameOrder through server-side call sites ([a5c791e](https://github.com/mattogodoy/nametag/commit/a5c791e45ee4b008aba17dd88602e71c3d06a19d))
* update test reminder script with nameOrder param ([bd27be2](https://github.com/mattogodoy/nametag/commit/bd27be2fcf5edeb397c3dd818d01051706bacb61))


### Bug Fixes

* use formatFullName for title and full name on person details page ([ef575f3](https://github.com/mattogodoy/nametag/commit/ef575f3138ee02363e595b18dc890f64d9d2ae00))

## [0.36.0](https://github.com/mattogodoy/nametag/compare/v0.35.0...v0.36.0) (2026-03-11)


### Features

* add "Merge with..." option to person actions menu ([61c06c4](https://github.com/mattogodoy/nametag/commit/61c06c48d7684459d8491a4d0fba0e15db419acf))
* add ability to dismiss false positive duplicate pairs ([10aea62](https://github.com/mattogodoy/nametag/commit/10aea625abfe9cbcf1b6b35ab3b993f31fd2a67e))
* contact merge improvements ([6d46987](https://github.com/mattogodoy/nametag/commit/6d46987d92dda324ce6a8f8097021893900289db))


### Bug Fixes

* add navigation bar and back buttons to duplicates and merge pages ([6be4533](https://github.com/mattogodoy/nametag/commit/6be453330f67581a0da5073c4856b46c56122480))
* improve duplicate detection by comparing name and surname separately ([597ab69](https://github.com/mattogodoy/nametag/commit/597ab69eec1dffacd86d6186369c3bd11340837f))
* prevent merge modal from clipping autocomplete dropdown ([2423bbe](https://github.com/mattogodoy/nametag/commit/2423bbefb84c69684e4e09181a87581cbfc9de49))

## [0.35.0](https://github.com/mattogodoy/nametag/compare/v0.34.0...v0.35.0) (2026-03-11)


### Features

* add group filter to people list page ([6d2b823](https://github.com/mattogodoy/nametag/commit/6d2b823b70e658ad94db0f195c0569649946182b))
* add relationship filter to people list page ([1b0c54b](https://github.com/mattogodoy/nametag/commit/1b0c54bff3b3cd6268da8bdea864c1bec5d97dad))


### Bug Fixes

* allow zooming out further in network graphs ([178c5a7](https://github.com/mattogodoy/nametag/commit/178c5a7b7da97766cec66b28261f40b3e1e7d653))
* back-to-people link preserves pagination without history.back ([d1f0e38](https://github.com/mattogodoy/nametag/commit/d1f0e3893f7fc402873d3d0deb5fad4a79d0a541))
* count custom relationship types in JSON import preview ([8a85181](https://github.com/mattogodoy/nametag/commit/8a85181c960125a838eb01e1e0aff74d9b2519b8))
* move select-all-pages prompt into the floating action bar ([a8e3d08](https://github.com/mattogodoy/nametag/commit/a8e3d08c06910c86a5c664ad0b0dc0c426ca71b9))
* scroll search results to keep highlighted item visible ([cf2f0ab](https://github.com/mattogodoy/nametag/commit/cf2f0abd8bdec6377f11ede7d442c0b9ffb80eb8))
* show 0-0 instead of 1-0 when filters return no results ([daa4c98](https://github.com/mattogodoy/nametag/commit/daa4c98b70fa16d88096b95d2a9020f808a8aa23))
* show empty table instead of empty state when filters yield no results ([ace787b](https://github.com/mattogodoy/nametag/commit/ace787be7a1957155cf83c446fdf7008e3820fc4))
* use useSyncExternalStore for BackLink sessionStorage read ([e5e9c3a](https://github.com/mattogodoy/nametag/commit/e5e9c3a2c3f721f816adc9b21b046c1f36145e1b))

## [0.34.0](https://github.com/mattogodoy/nametag/compare/v0.33.0...v0.34.0) (2026-03-10)


### Features

* accent-insensitive search and multi-word query support ([6ad5794](https://github.com/mattogodoy/nametag/commit/6ad57948855f686f22a487e29ba964eefcf6ddf5))
* add accent-insensitive search utility ([31eefb5](https://github.com/mattogodoy/nametag/commit/31eefb5aa01f9bbc1effa622d5ee23ed5f8277d1))
* normalize accents in duplicate detection ([3bedc48](https://github.com/mattogodoy/nametag/commit/3bedc481cf3bbc3d0e3657c9c4c0213933849230))
* use accent-insensitive search in people search API ([929cfb9](https://github.com/mattogodoy/nametag/commit/929cfb93699308d8d111ec15e9865fa9935300ce))
* use accent-insensitive search in PersonAutocomplete ([77cbf53](https://github.com/mattogodoy/nametag/commit/77cbf53dc1959513d2c6986a34dbea11f700b3d3))
* use accent-insensitive search in PillSelector ([46a3796](https://github.com/mattogodoy/nametag/commit/46a37967e93b5f9ecc52e585d8c313640b59c125))
* use accent-insensitive search in RelationshipTypeAutocomplete ([e8114cc](https://github.com/mattogodoy/nametag/commit/e8114ccda12b37906139e6c96ec03e00e9624e6a))


### Bug Fixes

* resolve TypeScript errors in filterPeople generic constraint ([87db2a8](https://github.com/mattogodoy/nametag/commit/87db2a88c34be46a4aa4766b4824cebe865ccef3))
* sort people list by full name (name + surname) for name and surname columns ([0190ed9](https://github.com/mattogodoy/nametag/commit/0190ed93a24b8f198382dd7fbd63a0f8404c85a9))
* sort people list by full name for name and surname columns ([244d7c2](https://github.com/mattogodoy/nametag/commit/244d7c22ca2283811a62f26f50712374cc9b0f29))
* support multi-word search queries spanning name fields ([4c306b3](https://github.com/mattogodoy/nametag/commit/4c306b36c315dbfb1207dfe6f0aa8599b20f79a2))

## [0.33.0](https://github.com/mattogodoy/nametag/compare/v0.32.1...v0.33.0) (2026-03-10)


### Features

* add i18n keys for PhotoSourceModal component ([29122a7](https://github.com/mattogodoy/nametag/commit/29122a7378908f596b19f5f4c643355fff91afb0))
* add option to remove last contact date from person form ([c6461fe](https://github.com/mattogodoy/nametag/commit/c6461fe85e5aa0ba9eff2395b7e8077a4d81d748))
* add PhotoSourceModal component with file/drag/paste support ([02bce8b](https://github.com/mattogodoy/nametag/commit/02bce8bfe6711a0c65be3d84d8a4a74d7b1228aa))
* integrate PhotoSourceModal into PersonForm ([4cd45be](https://github.com/mattogodoy/nametag/commit/4cd45bebc5ecdf55257e3cd07482242ddf001493))


### Bug Fixes

* disable CardDAV sync by default when creating a new person ([20dcbe3](https://github.com/mattogodoy/nametag/commit/20dcbe359153f15accbef70a01a075d70ed7ac24))
* remove unused variables and imports flagged by linter ([57a222e](https://github.com/mattogodoy/nametag/commit/57a222e6dbeab24057cec364febbc4e456754e7b))
* remove unused waitFor import from PhotoSourceModal tests ([99d56e9](https://github.com/mattogodoy/nametag/commit/99d56e937cd89145e46ae7080948636ac121c2e1))

## [0.32.1](https://github.com/mattogodoy/nametag/compare/v0.32.0...v0.32.1) (2026-03-10)


### Bug Fixes

* **photos:** avoid EXDEV error when saving photos with Docker bind-mounts ([0edac50](https://github.com/mattogodoy/nametag/commit/0edac50354697c7b3112415c0bf9fe8ab0561d17)), closes [#139](https://github.com/mattogodoy/nametag/issues/139)
* **photos:** avoid EXDEV error with Docker bind-mounts ([5cca9ad](https://github.com/mattogodoy/nametag/commit/5cca9adad10a63ec33fe88e5c754292a408618b0))

## [0.32.0](https://github.com/mattogodoy/nametag/compare/v0.31.1...v0.32.0) (2026-03-07)


### Features

* **carddav:** accept addressBookUrl and addressBookName when creating connection ([6f6c9d9](https://github.com/mattogodoy/nametag/commit/6f6c9d92b6d0501d0cc806572fd6582888efa1fa))
* **carddav:** add address book selection wizard step component ([f47e789](https://github.com/mattogodoy/nametag/commit/f47e78910e436a574501ae9f73bb3686f5f6857d))
* **carddav:** add addressBookUrl and addressBookName to CardDavConnection ([d0d4cf9](https://github.com/mattogodoy/nametag/commit/d0d4cf9956f5055c807bc451da817421bca6b98c))
* **carddav:** add i18n keys for address book selection wizard step ([5b94f71](https://github.com/mattogodoy/nametag/commit/5b94f71477adccc9ceda268e7a493553b1dd69a0))
* **carddav:** add shared getAddressBook helper for collection selection ([381092e](https://github.com/mattogodoy/nametag/commit/381092e1214a4d0a542f3ddc303c9bd970a3947d))
* **carddav:** address book collection selection ([68adc7e](https://github.com/mattogodoy/nametag/commit/68adc7ead6e12312c038f1d7ab10589116f2cf35))
* **carddav:** integrate address book selection into connection wizard ([47bf064](https://github.com/mattogodoy/nametag/commit/47bf064b55f91d38c26a5ab293c33fae05021a48))
* **carddav:** return address book list from test connection endpoint ([714c6f3](https://github.com/mattogodoy/nametag/commit/714c6f347ca464b2bae20b987e470d4c52d34691))
* **carddav:** show contact count per address book in wizard ([4b81169](https://github.com/mattogodoy/nametag/commit/4b81169c6e4ba211f106d8abc50b8d3183287033))


### Bug Fixes

* **carddav:** fix step indicator alignment and fetch address book descriptions ([bb180df](https://github.com/mattogodoy/nametag/commit/bb180df6cba7cd1fd9177e1a2573c9e93c74683c))
* **carddav:** move auto-select to useEffect to avoid state update during render ([0079c2c](https://github.com/mattogodoy/nametag/commit/0079c2c6399fa9aa7c4ef5f918718b87a474a223))
* **carddav:** read address book description from raw PROPFIND response ([41b058f](https://github.com/mattogodoy/nametag/commit/41b058f5b1f2cb99284bfe7329d9c32a382bc14c))

## [0.31.1](https://github.com/mattogodoy/nametag/compare/v0.31.0...v0.31.1) (2026-03-05)


### Bug Fixes

* normalize unknown-year dates for non-YEARS reminder intervals ([0653f3c](https://github.com/mattogodoy/nametag/commit/0653f3cba570b2f9f0b706912edffe02d79ab7f8))

## [0.31.0](https://github.com/mattogodoy/nametag/compare/v0.30.0...v0.31.0) (2026-03-05)


### Features

* add person photo upload, crop, and display ([0488109](https://github.com/mattogodoy/nametag/commit/0488109e9060fd383e1dab41b381ccc7e4a90380))
* add photo feature translations for all locales ([370beb7](https://github.com/mattogodoy/nametag/commit/370beb77f94f4c69ebebc4332c78893c80e8aa4e))
* add photo upload and delete API endpoints ([8578d6c](https://github.com/mattogodoy/nametag/commit/8578d6cb1ab6fd7ca806e4129ae9d2529c7fa3f0))
* add PhotoCropModal with react-easy-crop integration ([8b90edf](https://github.com/mattogodoy/nametag/commit/8b90edf55ee8b1f95a1dfa9dd4595af081681c53))
* add processPhoto utility with sharp resize/JPEG/EXIF-strip ([ec3bc8f](https://github.com/mattogodoy/nametag/commit/ec3bc8f3c2eacb74d608b5c49f0ee330bf44bdbc))
* add sharp and react-easy-crop dependencies for photo upload ([d6e92ce](https://github.com/mattogodoy/nametag/commit/d6e92cebbfcbbc664b7fcd0bbee232ee5b86e2ce))
* add user photo support (upload, navbar, graph, relationships) ([341b292](https://github.com/mattogodoy/nametag/commit/341b292633be86ad6b9b8c695cdaadbaf7af7776))
* embed person photos in reminder emails as inline CID attachments ([7b5d825](https://github.com/mattogodoy/nametag/commit/7b5d825a7bdd0ecea57795b3f9a5269ba4322c3a))
* increase max crop zoom from 3x to 5x ([6585fb9](https://github.com/mattogodoy/nametag/commit/6585fb91a3fc47344ff37f75cb890b3fd75a92ee))
* integrate photo upload and crop into PersonForm ([f9be2fe](https://github.com/mattogodoy/nametag/commit/f9be2fe5f643d2316be50c717e4a43fa8b2fedd5))
* replace PersonPhoto with flexible PersonAvatar component ([7dfa914](https://github.com/mattogodoy/nametag/commit/7dfa914206bc97584e20f4d159d0320a9bf117fd))
* show person photos in dashboard upcoming events ([1cb9f81](https://github.com/mattogodoy/nametag/commit/1cb9f81132adab2eed62b460470bc0cdb9103002))
* show person photos in group member pills ([11baa8b](https://github.com/mattogodoy/nametag/commit/11baa8b8849294e5296cba6cbc815865269b2f66))
* show person photos in navbar search results ([0bebd71](https://github.com/mattogodoy/nametag/commit/0bebd71122221a0c45a3ef147c0a479a83df4f4f))
* show person photos in network graph nodes with group-colored borders ([80dc1e2](https://github.com/mattogodoy/nametag/commit/80dc1e267e59a76153c79a1d2b748a3356a2a739))
* show person photos in people list table ([7205680](https://github.com/mattogodoy/nametag/commit/7205680145c12ad7999feabc9daa2c61ae6cf24b))
* show person photos in relationship list ([c41d36c](https://github.com/mattogodoy/nametag/commit/c41d36cf48bc7afd216ce43814fa6615f456aaa2))


### Bug Fixes

* add blob: to CSP img-src for photo crop preview ([9922210](https://github.com/mattogodoy/nametag/commit/992221006aea549788721ab33d138da90f8ef989))
* defer photo upload/delete to form save instead of immediate execution ([9a9f81b](https://github.com/mattogodoy/nametag/commit/9a9f81baf3e012724a52ed98731a35248b242eea))
* remove inline photo attachments from reminder emails ([5a8bbd0](https://github.com/mattogodoy/nametag/commit/5a8bbd098968c1f35ee3f8be4e2a4a73d3c988a2))
* set maxZoom=5 on Cropper component to match slider range ([0be7969](https://github.com/mattogodoy/nametag/commit/0be7969b48624eca01984be84678fe1e93dbfcdb))
* strip quoted nicknames from initials in PersonAvatar ([9e32f67](https://github.com/mattogodoy/nametag/commit/9e32f67143a9742fc3eb5aa1d8ef526ec6de7d58))
* update UI immediately when removing a photo via X button ([9f6c2ee](https://github.com/mattogodoy/nametag/commit/9f6c2ee0f84dd442411c7476a6b78a17f9fdf584))
* use 80px avatar on person detail page per design spec ([8600af9](https://github.com/mattogodoy/nametag/commit/8600af96342fbd63687ceac9c27669c30541ced7))
* use ETag + no-cache for photo serving to prevent stale cache on photo change ([39829d3](https://github.com/mattogodoy/nametag/commit/39829d36d7891e8349f410b49f1315cfcbf1776c))
* use no-store for photo serving to guarantee fresh photos after change ([a6a42d3](https://github.com/mattogodoy/nametag/commit/a6a42d36b3d622b9ddd08f320027e12eab188699))

## [0.30.0](https://github.com/mattogodoy/nametag/compare/v0.29.0...v0.30.0) (2026-03-04)


### Features

* add fetchVCard method for single vCard retrieval ([d79e293](https://github.com/mattogodoy/nametag/commit/d79e293146ed9c6da87d5907c7dab0f0c4b86083))
* add preservedProperties field to CardDavMapping ([43202b5](https://github.com/mattogodoy/nametag/commit/43202b5056dc74359fcb7a61cc695095fb1a3c72))
* include preserved properties in sync push ([c6548ff](https://github.com/mattogodoy/nametag/commit/c6548ff6c0442756fb3070d7f331f55ccffb987c))
* store preserved vCard properties during import ([47e71b6](https://github.com/mattogodoy/nametag/commit/47e71b635ccf01cf12bd843f95c36a94046bc616))
* store preserved vCard properties during sync pull ([097c310](https://github.com/mattogodoy/nametag/commit/097c3104e4140dd680fa918d55c70b1a5e8e5952))
* support preserved properties in vCard export ([b48c472](https://github.com/mattogodoy/nametag/commit/b48c472c46e49cc76c6d24dbc3d042232531df9b))


### Bug Fixes

* clean up legacy unknown vCard properties from notes during sync ([5a5dd2f](https://github.com/mattogodoy/nametag/commit/5a5dd2f53caa1f3f7d5820b6cd2ba6d74ecdb658))
* handle 412 on vCard CREATE by adopting existing server vCard ([ca54d99](https://github.com/mattogodoy/nametag/commit/ca54d99cbaa5820929114c75de5937cfb86c4896))
* mark primary contact mapping as pending after merge ([b9088a5](https://github.com/mattogodoy/nametag/commit/b9088a5d298a213a88277e218e31dbee5fd03621))
* recover from 412 Precondition Failed by refreshing ETag ([d01ceb7](https://github.com/mattogodoy/nametag/commit/d01ceb7771f7f801403127aea94890f290d26c68))
* stop appending unknown vCard properties to notes ([c82653e](https://github.com/mattogodoy/nametag/commit/c82653ee2129978050384c552d985b05fbdfd4ab))
* use undefined instead of null for Prisma Json? field ([b722904](https://github.com/mattogodoy/nametag/commit/b722904e95b8bd9e83fab8a2c335c63cfe7a10ba))


### Performance

* defer parseVCard to remoteChanged branch to avoid double-parsing ([bb9aab3](https://github.com/mattogodoy/nametag/commit/bb9aab3c088457902c01c11ee9e09049946a780e))

## [0.29.0](https://github.com/mattogodoy/nametag/compare/v0.28.1...v0.29.0) (2026-03-04)


### Features

* add LastContactQuickUpdate component ([#62](https://github.com/mattogodoy/nametag/issues/62)) ([dde09f8](https://github.com/mattogodoy/nametag/commit/dde09f8d5f0260a68b812188c6a559b104c32cd9))
* add missing translations for de-DE, ja-JP, nb-NO ([#62](https://github.com/mattogodoy/nametag/issues/62)) ([496e693](https://github.com/mattogodoy/nametag/commit/496e6935c22fe7fe837a93f84249998b58ea2f8c))
* add translation keys for quick last contact update ([#62](https://github.com/mattogodoy/nametag/issues/62)) ([6290b08](https://github.com/mattogodoy/nametag/commit/6290b082c54cc466e6b2e95f83b0e30085f70851))
* improve contacted today button with text label and calendar icon ([#62](https://github.com/mattogodoy/nametag/issues/62)) ([dc46a13](https://github.com/mattogodoy/nametag/commit/dc46a13b79876c086ec887efa8bb3509b87a9065))
* integrate LastContactQuickUpdate into person detail page ([#62](https://github.com/mattogodoy/nametag/issues/62)) ([2e12609](https://github.com/mattogodoy/nametag/commit/2e126096ca73e10701124a058f82c98d501492e8))
* refine quick contact button UX ([#62](https://github.com/mattogodoy/nametag/issues/62)) ([ab5e80d](https://github.com/mattogodoy/nametag/commit/ab5e80d67cc0419d55f6d7ea7decb5598ce9eea7))


### Bug Fixes

* use calendar-based month calculation in relative time ([#62](https://github.com/mattogodoy/nametag/issues/62)) ([678e2eb](https://github.com/mattogodoy/nametag/commit/678e2ebbbcb6037803882d3d5bff4f54933c96be))

## [0.28.1](https://github.com/mattogodoy/nametag/compare/v0.28.0...v0.28.1) (2026-03-03)


### Bug Fixes

* address remaining soft-delete filter gaps ([28cf352](https://github.com/mattogodoy/nametag/commit/28cf3526e20f9719adf4b3dc165a5bb82c76285f))
* exclude soft-deleted records from all page server components ([b203909](https://github.com/mattogodoy/nametag/commit/b203909f4d0ab13a2e2b07308858ca4df935bf33))
* exclude soft-deleted records from CardDAV sync and auto-export ([c71b45c](https://github.com/mattogodoy/nametag/commit/c71b45cd77ae45098184c604f88100f4820fa75b))
* exclude soft-deleted records from export and import routes ([ec8658f](https://github.com/mattogodoy/nametag/commit/ec8658ff5a7458a92bd90b22a29ec32458f9024d))
* exclude soft-deleted records from groups API routes ([c97fb4b](https://github.com/mattogodoy/nametag/commit/c97fb4b239ae6aebabbb2a166a92cacdea6ce405))
* exclude soft-deleted records from important dates API routes ([509dc19](https://github.com/mattogodoy/nametag/commit/509dc197dbbd538b9859363bdfde37ed8a89628b))
* exclude soft-deleted records from people API routes ([dfceaef](https://github.com/mattogodoy/nametag/commit/dfceaef627c3a62e987ec5e17852641cc3efaeec))
* exclude soft-deleted records from relationship types API routes ([f99e509](https://github.com/mattogodoy/nametag/commit/f99e509cff6f92ada1a962ba6a058f9a7463cfe9))
* exclude soft-deleted records from relationships API routes ([a3ac41e](https://github.com/mattogodoy/nametag/commit/a3ac41e5f20d6be1a7f0d6051e4acba80654ff1b))
* exclude soft-deleted records from reminders and billing counts ([ff8d200](https://github.com/mattogodoy/nametag/commit/ff8d200d3f8fd4983dcf72d4a8c418f8ab6810e7))
* exclude soft-deleted records from unsubscribe token lookups ([49fb23c](https://github.com/mattogodoy/nametag/commit/49fb23c2eb5881451c60acafd7c923a39ea0e7df))

## [0.28.0](https://github.com/mattogodoy/nametag/compare/v0.27.3...v0.28.0) (2026-03-03)


### Features

* add custom DatePicker component with three inline fields ([8776913](https://github.com/mattogodoy/nametag/commit/8776913b197d03c5a065012e1d30c15ff60c076b))
* add date validation utilities (leap year, days in month, clamp) ([0f6a9fe](https://github.com/mattogodoy/nametag/commit/0f6a9fed1c1c6e32f26fa3254692a6fe41d12113))
* add i18n keys for DatePicker component ([a6318d4](https://github.com/mattogodoy/nametag/commit/a6318d451a15a2a6a42e90456f6148401ee0c08f))
* custom DatePicker with dropdown fields ([27511f6](https://github.com/mattogodoy/nametag/commit/27511f61ab83627c82628be04fe9c8a96c08a42c))
* integrate DatePicker into ImportantDatesManager for add/edit forms ([5867d27](https://github.com/mattogodoy/nametag/commit/5867d27724940198fa5b9cedcc253ef05fddc0bf))
* integrate DatePicker into PersonForm Last Contact field ([189a1e8](https://github.com/mattogodoy/nametag/commit/189a1e8cf2b9a2a32e75f997d3c153e08f904ee9))


### Bug Fixes

* clear year field when unchecking year-unknown instead of showing 1604 ([b1f7e98](https://github.com/mattogodoy/nametag/commit/b1f7e98f1a95e95afb775d1d24dce53cb6bb3ec7))
* re-emit date when yearUnknown toggled and restore CSS hover tooltip ([18536b1](https://github.com/mattogodoy/nametag/commit/18536b1b19f856c8c7a403c08b47e199dd623c85))

## [0.27.3](https://github.com/mattogodoy/nametag/compare/v0.27.2...v0.27.3) (2026-03-02)


### Bug Fixes

* handle symmetric relationship types with null inverseId ([6ed69b9](https://github.com/mattogodoy/nametag/commit/6ed69b9491a267d386c50ee9212077e83385509b))
* remove non-null assertions on route context.params ([7972025](https://github.com/mattogodoy/nametag/commit/7972025540b9097abc60e143dbd3bdf415b3ddb0)), closes [#78](https://github.com/mattogodoy/nametag/issues/78)

## [0.27.2](https://github.com/mattogodoy/nametag/compare/v0.27.1...v0.27.2) (2026-03-02)


### Bug Fixes

* use modal for editing user relationship instead of navigating to edit page ([bc86e30](https://github.com/mattogodoy/nametag/commit/bc86e3062a5e1c35800bdb0d28c470086241703d))

## [0.27.1](https://github.com/mattogodoy/nametag/compare/v0.27.0...v0.27.1) (2026-03-02)


### Bug Fixes

* add missing afterEach import in email test files ([84bd6c3](https://github.com/mattogodoy/nametag/commit/84bd6c3c7630690a02b1906a865f18da9125c9dc))
* add retry with backoff to Resend emails and batch API for cron reminders ([5b8b1f9](https://github.com/mattogodoy/nametag/commit/5b8b1f96c7bfa8b4ca99a8de72feb120c6b3d0b3))
* simplify AI release summary to run directly on release creation ([1f81b47](https://github.com/mattogodoy/nametag/commit/1f81b4718d283b33d229a87c088adbeeba791501))

## [0.27.0](https://github.com/mattogodoy/nametag/compare/v0.26.1...v0.27.0) (2026-03-01)


### Features

* add dynamic preview sentence to relationship creation form ([3147d23](https://github.com/mattogodoy/nametag/commit/3147d230fa63169879eec6cfe6b60c3646f2eb82))
* add relationship preview to person creation form ([605226f](https://github.com/mattogodoy/nametag/commit/605226fa33fd9a8c78ee889dd4ea3ef79c82c1da))
* add sentence tooltips to graph edge labels ([832b1d1](https://github.com/mattogodoy/nametag/commit/832b1d14f987ed635d4c15098b63d5750bffcde0))
* **i18n:** add relationship direction sentence templates for all locales ([9691104](https://github.com/mattogodoy/nametag/commit/9691104c20f5e7c1757deef338deac45a883267c))
* improve relationship direction clarity ([b1ea64e](https://github.com/mattogodoy/nametag/commit/b1ea64efe59dcd1e97f3fe41c1109289ec8f4192))
* show relationships as sentences in person details page ([0516805](https://github.com/mattogodoy/nametag/commit/05168051d45641f37e15d6efc823bcf9e7c8e707))


### Bug Fixes

* add missing beforeEach import in RelationshipManager test ([1c8b8c3](https://github.com/mattogodoy/nametag/commit/1c8b8c3b2b1b241607f470f0a2c342ce95205157))
* clarify CardDAV import relationship labels in all languages ([ca65f55](https://github.com/mattogodoy/nametag/commit/ca65f55fa6786abac0fb8783fa0d44d51be85f04))
* filter soft-deleted importantDates from API responses ([06c928e](https://github.com/mattogodoy/nametag/commit/06c928e56b42a67f9bd2eef1fe3e393be02c8277))
* filter soft-deleted importantDates from GET and PUT responses ([3b36558](https://github.com/mattogodoy/nametag/commit/3b365589cf03bd2f683fce8a2a08d5036f389d2c)), closes [#56](https://github.com/mattogodoy/nametag/issues/56)
* handle empty PR output in release-please workflow ([1cbab07](https://github.com/mattogodoy/nametag/commit/1cbab074e6740dea4a405101833ac45f7eb3848c))
* lowercase relationship type in graph edge labels ([7c74673](https://github.com/mattogodoy/nametag/commit/7c7467308610a7970a6e942de158fac8db63f640))
* shorten graph edge labels and handle user direction ([aed93a8](https://github.com/mattogodoy/nametag/commit/aed93a836fb558b511ab2ddf70518c865b06ab73))
* show correct relationship direction for user relationships ([2fed34a](https://github.com/mattogodoy/nametag/commit/2fed34a84a00a0e3e4b4bf3007a772c01e6565d0))
* show sentence format for user relationship in person details ([7b69c4a](https://github.com/mattogodoy/nametag/commit/7b69c4abb54b4acc15d68f1d0494a59c8ddb0277))
* use nickname in relationship list names ([26aebfa](https://github.com/mattogodoy/nametag/commit/26aebfa61a8bef3f054f3884ac4e26777552b917))
* use nickname+surname in relationship display on person details page ([d24bc42](https://github.com/mattogodoy/nametag/commit/d24bc42d528334d3ae9649755f34728644ad4400))

## [0.26.1](https://github.com/mattogodoy/nametag/compare/v0.26.0...v0.26.1) (2026-02-28)


### Bug Fixes

* include all person fields in JSON export ([56cd239](https://github.com/mattogodoy/nametag/commit/56cd2393fb31c379c9a47a04657b33955e5b495c)), closes [#106](https://github.com/mattogodoy/nametag/issues/106) [#107](https://github.com/mattogodoy/nametag/issues/107)
* prepend AI release notes to GitHub releases ([0886c16](https://github.com/mattogodoy/nametag/commit/0886c16a4f795486f38c52743bca12b08f918fb3))
* tighten AI release notes prompt to avoid truncation ([9fddcd3](https://github.com/mattogodoy/nametag/commit/9fddcd3224e53af66ac324083b4538e106c1d260))

## [0.26.0](https://github.com/mattogodoy/nametag/compare/v0.25.1...v0.26.0) (2026-02-28)


### Features

* add DuplicatesList component for displaying duplicate candidates ([a949e4f](https://github.com/mattogodoy/nametag/commit/a949e4f4167f914f97f165bbc38a301f3b1875be))
* add Find Duplicates button to people list toolbar ([6661810](https://github.com/mattogodoy/nametag/commit/66618107931707f17da45d884ec508aef08a1c47))
* add Find Duplicates button to person detail page ([673de88](https://github.com/mattogodoy/nametag/commit/673de88130599804474acdf6b4f66766b1288d40))
* add global duplicate detection API endpoint ([c125b08](https://github.com/mattogodoy/nametag/commit/c125b080f846213636a4318b4b7ef8c07631065c))
* add global duplicates scanner page ([eb2bb9b](https://github.com/mattogodoy/nametag/commit/eb2bb9b8dc9e8040370583d3fdb88c4a68dfff92))
* add Levenshtein-based duplicate detection utility ([bd01fc1](https://github.com/mattogodoy/nametag/commit/bd01fc1ac009bff50142382baba35c8d13195bd1))
* add merge contacts API endpoint with transactional data transfer ([eab5673](https://github.com/mattogodoy/nametag/commit/eab567323c75d1e3f0975ec063d390cfd46cd43e))
* add merge contacts page with side-by-side comparison ([3d7ca86](https://github.com/mattogodoy/nametag/commit/3d7ca86adf9cee78c546da4d7f521432f850ac2f))
* add merge person validation schema ([b27ba19](https://github.com/mattogodoy/nametag/commit/b27ba19f9689dd8714ea9d803ab13e5ddc09ef36))
* add merge/duplicates translations for all five languages ([a8136fb](https://github.com/mattogodoy/nametag/commit/a8136fb939feba6f26484dbb9b98a89f50e007a3))
* add per-person duplicate detection API endpoint ([d9bee34](https://github.com/mattogodoy/nametag/commit/d9bee348c314fd2d9534f7598053d61a784e92aa))
* add PersonCompare component for side-by-side contact comparison ([0ed8437](https://github.com/mattogodoy/nametag/commit/0ed84374e86e7fa827046a39863ea764e103f23a))
* merge duplicate contacts with CardDAV sync ([343f1a6](https://github.com/mattogodoy/nametag/commit/343f1a689abe768f4957d1fb8a3e9e2962676587))


### Bug Fixes

* add lastContact to merge field overrides ([17feda1](https://github.com/mattogodoy/nametag/commit/17feda16d7463a25768482c53296a97acf51ba06))
* add missing merge field translations for DE, JA, NO locales ([13c10fd](https://github.com/mattogodoy/nametag/commit/13c10fdef99a655220c0729b336bef2349724417))
* add missing merge page translations for DE, JA, NO locales ([d875c1c](https://github.com/mattogodoy/nametag/commit/d875c1c919c4127273cde9138a2e8d7dd79f48fe))
* clean up stale pending imports and sort import list locale-aware ([c2a175d](https://github.com/mattogodoy/nametag/commit/c2a175dc5964bb87ebb2751b538c895443c42b4e))
* deduplicate all multi-value fields during contact merge ([4bc8aa5](https://github.com/mattogodoy/nametag/commit/4bc8aa56fe991d8f46d5e3ffdbf545282383537e))
* improve contact merge with CardDAV delete, scalar auto-transfer, and relationship summary ([b9de2db](https://github.com/mattogodoy/nametag/commit/b9de2dba0a47fe8f8d2ca3183eee132bcdbb61f5))
* prevent duplicate relationships, improve merge accuracy and cleanup ([a14889a](https://github.com/mattogodoy/nametag/commit/a14889a2dd2899761a5dce63051b166abc970d36))
* resolve TypeScript errors in merge test mock call assertions ([c2c0c3e](https://github.com/mattogodoy/nametag/commit/c2c0c3e4effc9eef86e07a3949f4a71de3842190))
* use correct key for relationshipToUserId in merge field overrides ([c53afb7](https://github.com/mattogodoy/nametag/commit/c53afb7702e332b5c22923c4cf95c4fa8bdcf747))
* use deleteVCardDirect for race-condition cleanup, harden UI edge cases ([fda3243](https://github.com/mattogodoy/nametag/commit/fda32434b0b470f14b932451034fb8c56fce8275))
* use getPhotoUrl for photo display in PersonCompare component ([9612944](https://github.com/mattogodoy/nametag/commit/9612944be6db890ede392336eec5f33c5aac6954))
* use null instead of undefined for missing vCard fields so Prisma clears them on sync ([0840365](https://github.com/mattogodoy/nametag/commit/0840365854e2f863aa747e41dab9c3d8ac671e02))
* validate date overrides in merge schema to reject invalid strings ([c4290fe](https://github.com/mattogodoy/nametag/commit/c4290fe25b745155668f623e1d03c31818ba7b92))

## [0.25.1](https://github.com/mattogodoy/nametag/compare/v0.25.0...v0.25.1) (2026-02-27)


### Bug Fixes

* escape quotation marks in German locale to fix JSON parsing ([140fc71](https://github.com/mattogodoy/nametag/commit/140fc71791b81930f0b8d42c8f86e0002e45b5a0))
* reset bulk relationship button state after success and add missing translations ([0653416](https://github.com/mattogodoy/nametag/commit/06534169ad1f5b5ba38548855dfb4c5356112cd1))

## [0.25.0](https://github.com/mattogodoy/nametag/compare/v0.24.0...v0.25.0) (2026-02-26)


### Features

* enforce tier contact limits on VCF and CardDAV import flows ([c7aabdd](https://github.com/mattogodoy/nametag/commit/c7aabddd81e4eb21b8ee6dc00877bf458411168e))
* enforce tier contact limits on VCF and CardDAV imports ([aa066ca](https://github.com/mattogodoy/nametag/commit/aa066ca9bf3f93589c85274447bdad6c8559d85d))


### Bug Fixes

* replace Function type with explicit signature in test mocks ([1e3108b](https://github.com/mattogodoy/nametag/commit/1e3108b47d073cc03360427a2c790ff387bffa57))

## [0.24.0](https://github.com/mattogodoy/nametag/compare/v0.23.0...v0.24.0) (2026-02-26)


### Features

* add bulk actions API endpoint (delete, addToGroups, setRelationship) ([1c3d355](https://github.com/mattogodoy/nametag/commit/1c3d355562029fa8a1242ae5d51e961396c77a84))
* add bulk orphans API endpoint for aggregate orphan detection ([4055890](https://github.com/mattogodoy/nametag/commit/40558904606e561ed322ea27b8a89f6bae8ef1ef))
* add BulkDeleteModal component with orphan and CardDAV handling ([da09b2f](https://github.com/mattogodoy/nametag/commit/da09b2fd5aa4b651c299f3b931a8f7563bc03ecd))
* add BulkGroupAssignModal component ([57b233e](https://github.com/mattogodoy/nametag/commit/57b233e8a7f59bf08b2b6d08808dd4b22a837cd6))
* add BulkRelationshipModal component ([246add7](https://github.com/mattogodoy/nametag/commit/246add7155f72e764b1e22c7f2db8eb2e7651cda))
* add i18n keys for bulk actions on people list ([fb41707](https://github.com/mattogodoy/nametag/commit/fb41707db3a2666cba8c945e0597ec1a8587bff6))
* add PeopleListClient with selection state, floating bar, and modals ([e70ff0c](https://github.com/mattogodoy/nametag/commit/e70ff0cd204a6f3ace993886d8720e5742299ab6))
* add skip-docker detection to publish workflow ([5cd7b4c](https://github.com/mattogodoy/nametag/commit/5cd7b4ca48ecf90105fff08c3236ca053b26b971))
* add Zod validation schemas for bulk people actions ([e35c985](https://github.com/mattogodoy/nametag/commit/e35c98558e6c4088e655562a4f16b9de8103dbb8))
* bulk actions for people list ([36b67f2](https://github.com/mattogodoy/nametag/commit/36b67f2e8c7698f29979905b68f9185f5fcdb339))
* wire PeopleListClient into people page with bulk action support ([b1caecf](https://github.com/mattogodoy/nametag/commit/b1caecf963ed097cfd1a40ac31aecc861bd0077c))


### Bug Fixes

* Add brackets for dropdown texts] ([2bb0897](https://github.com/mattogodoy/nametag/commit/2bb08973e15a3bb3bc79b467a685cd1d755a4f32))
* add ownership validation and correct count in bulk actions ([b54f19b](https://github.com/mattogodoy/nametag/commit/b54f19b6f5e47f321ed633dffb67c67319183c75))
* back to people link preserves browser history ([b7370eb](https://github.com/mattogodoy/nametag/commit/b7370ebd4a656fab839c6dcaf356ef739a10a6da))
* import formatDate directly in client component ([49167bd](https://github.com/mattogodoy/nametag/commit/49167bd1f91a97050b2b48af7dc42f69ce4b9169))
* move synchronous state resets out of useEffect in BulkDeleteModal ([f8e2d4d](https://github.com/mattogodoy/nametag/commit/f8e2d4df6159815069a8f3422f6b072b99aa0ea2))
* reset isDeleting state when bulk delete modal reopens ([0dee632](https://github.com/mattogodoy/nametag/commit/0dee632b9936937bd67224a7e227cad9a37a4958))
* show full name in bulk delete confirmation list ([af351f1](https://github.com/mattogodoy/nametag/commit/af351f1dd843253014516ea99eef6f130238b40c))
* split release and Docker build into separate workflows ([036871e](https://github.com/mattogodoy/nametag/commit/036871efedf065ab612f1e3dc5da411a707d5cc2))

## [0.23.0](https://github.com/mattogodoy/nametag/compare/v0.22.0...v0.23.0) (2026-02-26)


### Features

* add relationship-to-user assignment during contact import ([48a836d](https://github.com/mattogodoy/nametag/commit/48a836d597a1b8af24ed534301d0bf597d48c587))

## [0.22.0](https://github.com/mattogodoy/nametag/compare/v0.21.2...v0.22.0) (2026-02-25)


### Features

* add request-level HTTP logging to all API routes ([4b90197](https://github.com/mattogodoy/nametag/commit/4b90197ed0acc20d5593192b6c0fc30df9f10376))
* add withLogging HOF for request-level HTTP logging ([f66806a](https://github.com/mattogodoy/nametag/commit/f66806a09a114db8a8e7915b977c3f795e6e70c9))
* integrate withLogging into withAuth for automatic request logging ([08fdec9](https://github.com/mattogodoy/nametag/commit/08fdec97d4ab4538fa49191e169395a17b89b4ee))
* wrap all non-withAuth routes with withLogging ([d085621](https://github.com/mattogodoy/nametag/commit/d0856211370a9252f956b32264d8970ce86eda66))


### Bug Fixes

* replace Function type with explicit signature in test mocks ([d932b3a](https://github.com/mattogodoy/nametag/commit/d932b3aab9925532a66dbc8f3f6d82ca116ca0d4))
* resolve TypeScript errors in withLogging wrapper ([d896e07](https://github.com/mattogodoy/nametag/commit/d896e07b7b7335be935a1e9fdc8de6b1a43dee63))
* update logger mocks to include createModuleLogger ([e591461](https://github.com/mattogodoy/nametag/commit/e5914616acce14d7e6901e2e3d2e52c747ee4c85))

## [0.21.2](https://github.com/mattogodoy/nametag/compare/v0.21.1...v0.21.2) (2026-02-25)


### Bug Fixes

* add bootstrap-sha to prevent old commits in release notes ([1af3e84](https://github.com/mattogodoy/nametag/commit/1af3e84982b78b14e07e33167375d70757a8761d))
* align @prisma/client version with prisma CLI (7.0.1 → 7.4.1) ([8b2083b](https://github.com/mattogodoy/nametag/commit/8b2083bc68ea24f84a41ad658cf1e8bc41940afd))
* merge Docker publish into release-please workflow ([4e0cc68](https://github.com/mattogodoy/nametag/commit/4e0cc683e89880cff1c5572289c2228bbe6ac6fd))
* patch npm audit vulnerabilities (29 → 8 remaining) ([f6f68a9](https://github.com/mattogodoy/nametag/commit/f6f68a99ac79e6b504a3efe2c46893773796d4c5))

## [0.21.1](https://github.com/mattogodoy/nametag/compare/v0.21.0...v0.21.1) (2026-02-25)


### Bug Fixes

* add bootstrap-sha to prevent old commits in release notes ([1af3e84](https://github.com/mattogodoy/nametag/commit/1af3e84982b78b14e07e33167375d70757a8761d))
* align @prisma/client version with prisma CLI (7.0.1 → 7.4.1) ([8b2083b](https://github.com/mattogodoy/nametag/commit/8b2083bc68ea24f84a41ad658cf1e8bc41940afd))
* patch npm audit vulnerabilities (29 → 8 remaining) ([f6f68a9](https://github.com/mattogodoy/nametag/commit/f6f68a99ac79e6b504a3efe2c46893773796d4c5))

## [0.21.0](https://github.com/mattogodoy/nametag/compare/v0.20.0...v0.21.0) (2026-02-25)


### Features

* build Docker images before publishing releases ([31e63eb](https://github.com/mattogodoy/nametag/commit/31e63ebb802af14ff4590a198a9c4a20de961502))
* replace homegrown logger with Pino ([bf6bf29](https://github.com/mattogodoy/nametag/commit/bf6bf29a0aceed7a88af591cf60cbfd6a1cfabd3))
* structured logging with Pino ([8c66d76](https://github.com/mattogodoy/nametag/commit/8c66d76683184aaa97bd9a9f4cd439337d92b879))


### Bug Fixes

* allow PUT /api/carddav/connection to update sync settings only ([4467e8d](https://github.com/mattogodoy/nametag/commit/4467e8daeeef42eb54d287dd0639728bf6d2a84e))
* externalize Pino from Next.js bundle and fix test types ([543a684](https://github.com/mattogodoy/nametag/commit/543a6847d7751945412358d69436201e1db56491))
* post AI summary as PR comment instead of editing body ([4a3285a](https://github.com/mattogodoy/nametag/commit/4a3285a7efe224c0fc44fca2ab1de954ff920d78))
* sync settings modal returns 'Invalid Input' ([c0bf292](https://github.com/mattogodoy/nametag/commit/c0bf2928ca185f48d83a37d1170eeb692e11665e))

## [0.20.0](https://github.com/mattogodoy/nametag/compare/v0.19.0...v0.20.0) (2026-02-25)


### Features

* add publish workflow triggered by release events ([0ba7f87](https://github.com/mattogodoy/nametag/commit/0ba7f87a5a73bebb0d0d5d9a08a662d074e1c982))
* add release-please workflow with AI release notes ([0fe319f](https://github.com/mattogodoy/nametag/commit/0fe319fb4c89455c7e19d8c0c82fe1763ed6ff7a))


### Bug Fixes

* address code review issues in release-please workflow ([350dbec](https://github.com/mattogodoy/nametag/commit/350dbec49004c3c10dae26ea1e0c7d07ea638cfa))
* set empty component to prevent tag name mismatch ([d7c2601](https://github.com/mattogodoy/nametag/commit/d7c26012405564659776de77f8cee48d97592959))

## [0.19.0](https://github.com/mattogodoy/nametag/compare/v0.18.1...v0.19.0) (2026-02-24)

### Features

* Add loading placeholder for person photo ([0978ac5](https://github.com/mattogodoy/nametag/commit/0978ac5a5ef6aba109288c0d1ce69347361c71bb))
* add per-person CardDAV sync toggle ([b54196e](https://github.com/mattogodoy/nametag/commit/b54196e4de8af3a0b96e9836ee55f8aebe728c80))
* Stage 1 - Add CardDAV database schema and migrations ([9c71af9](https://github.com/mattogodoy/nametag/commit/9c71af956ca44bad2819cd5c3e597b67445ada17))
* Stage 10 - Bulk export ([4408566](https://github.com/mattogodoy/nametag/commit/44085669a4b445bd1cad6df022607b265fec425c))
* Stage 11 - Background sync & cron jobs ([6bfdc67](https://github.com/mattogodoy/nametag/commit/6bfdc67d9cb132a735dd0d35cddf4eae3be19a48))
* Stage 12 - Custom fields & advanced features ([63c5462](https://github.com/mattogodoy/nametag/commit/63c5462ae4fa9ebdd3c225c987b68c7418c76beb))
* Stage 13 - Settings & preferences ([fd33ea1](https://github.com/mattogodoy/nametag/commit/fd33ea1a81ef232169cb56311ce96cdb2c0718eb))
* Stage 14 - Error handling & polish ([e97498c](https://github.com/mattogodoy/nametag/commit/e97498c08b61b7b8c80034a8f9a9fb82c7dabae0))
* Stage 15 - Documentation & final testing ([13fa69b](https://github.com/mattogodoy/nametag/commit/13fa69b9374bb54e4a8248d80fba06951dec21f9))
* Stage 2 - Add vCard transformation library ([0ee9499](https://github.com/mattogodoy/nametag/commit/0ee94996ed781f5018e81fc92452dc60dc8ee32d))
* Stage 3 - Enhance Person API to support vCard fields ([984088f](https://github.com/mattogodoy/nametag/commit/984088f2403dfbeba8c207269a9a4099e447a933))
* Stage 4 - Add multi-value vCard field managers ([4173701](https://github.com/mattogodoy/nametag/commit/4173701339f6e19fdd249cd6887b21c8d3e84d3d))
* Stage 5 - CardDAV connection setup UI and API ([f86c126](https://github.com/mattogodoy/nametag/commit/f86c126a57eab71bed2ccfbf2f3cdb93f68ecc73))
* Stage 6 - CardDAV sync engine with bidirectional sync ([8c7df95](https://github.com/mattogodoy/nametag/commit/8c7df95664babf9575fe05d181e9bae69431231e))
* Stage 7 - Conflict resolution UI ([e2daec9](https://github.com/mattogodoy/nametag/commit/e2daec93580899fc2c893cbca2a7ec5dc6fed001))
* Stage 8 - Import flow UI ([c8f5eee](https://github.com/mattogodoy/nametag/commit/c8f5eee913ee0b41011a746a54aa59b356323ca7))
* Stage 9 - Auto-export & notifications ([657f022](https://github.com/mattogodoy/nametag/commit/657f022e53e81ec42f5e36b8278bf31d9579549b))

### Bug Fixes

* add missing cardDavSyncEnabled to vCard test mocks ([516f974](https://github.com/mattogodoy/nametag/commit/516f9748d54ed19da80b42087e7c1a538a22c60b))
* add retry logic and proper logging to auto-export ([3ac7109](https://github.com/mattogodoy/nametag/commit/3ac7109a36e1cf32d3f3c5131812d389f142342b))
* add SSRF protection and input sanitization for CardDAV imports ([dd6780b](https://github.com/mattogodoy/nametag/commit/dd6780ba3923d7fbee4fbfb639eedf3d6957a582))
* add sync locking to prevent concurrent sync runs ([895688c](https://github.com/mattogodoy/nametag/commit/895688cbba8c82d0162cab9bffd654f357673e19))
* add transactional safety to conflict resolution, connection delete, and import ([6f96ec1](https://github.com/mattogodoy/nametag/commit/6f96ec1bd2e44ea9837200aa264b7903d96ee86f))
* address PR review findings across security, API, UI, i18n, and tests ([a25dfeb](https://github.com/mattogodoy/nametag/commit/a25dfeb5b761e9a1b299edcb703cf3e3a126111e))
* address PR review security and data integrity issues ([7aae953](https://github.com/mattogodoy/nametag/commit/7aae9531beec212f08ecde121138f7f052d8e0a9))
* Allow internal addresses for CardDAV in self-hosted mode ([d46af3b](https://github.com/mattogodoy/nametag/commit/d46af3ba34b69ca7a40875f5245d5d7e399419bd))
* Clear blur timeout on unmount in PillSelector ([d1986b3](https://github.com/mattogodoy/nametag/commit/d1986b3588214576e2792bb3972d9cc2bf6282eb))
* correct TypeScript type errors in upload dedup test ([87ca2e5](https://github.com/mattogodoy/nametag/commit/87ca2e5ceb84a4c216601ee785471e5cecb9db98))
* deduplicate file import UIDs and update import lookup map ([2168631](https://github.com/mattogodoy/nametag/commit/21686314533325a0597d6c66b1208e7a192a1206))
* eliminate shared file-import connection and fix sync timeout lock ([4eb96da](https://github.com/mattogodoy/nametag/commit/4eb96da5ab5ee5b3503cdc0066cbbce6b31574c6))
* Guard against non-object error in handleApiError ([f168698](https://github.com/mattogodoy/nametag/commit/f168698eb35f12d3417d2ce9f6c6570eda12a1c2))
* merge duplicate ImportSuccessToast into single configurable component ([d4ad13f](https://github.com/mattogodoy/nametag/commit/d4ad13f18d1f638caf69eef9e3884d0d4e9d5212))
* Minor fixes for when the DB is down ([9386e09](https://github.com/mattogodoy/nametag/commit/9386e099eec2ddb36a625e1aa6fe5d80609279b2))
* remove dead devOnly check causing TypeScript build failure ([859292c](https://github.com/mattogodoy/nametag/commit/859292c81d496712bba0b114d529003795ad0dfe))
* remove vcard-test nav entry after page deletion ([70fddde](https://github.com/mattogodoy/nametag/commit/70fdddebb98d48572deebc369d2038dd717a56fe))
* replace hardcoded English error strings with i18n translation keys ([3c849cc](https://github.com/mattogodoy/nametag/commit/3c849ccad775152029b64e7e3c3e8f7f0ac8f25b))
* resolve all ESLint errors and warnings ([f4e06c9](https://github.com/mattogodoy/nametag/commit/f4e06c9f3fb3f9881c05461af3bb3fa79ada2b07))
* resolve TypeScript errors and test failures from accessibility changes ([e017d0d](https://github.com/mattogodoy/nametag/commit/e017d0d99c63981bcbead2885aeda7b11d00182c))
* Restore wizard flow for CardDAV backup endpoint ([3d41646](https://github.com/mattogodoy/nametag/commit/3d41646881fd23f8366a51334d40e31a7709a015))
* scope Person.uid unique constraint to per-user ([eab0cf2](https://github.com/mattogodoy/nametag/commit/eab0cf2a5be38b3fbad18684349728e4c83f269c))
* sync importantDates, groups, and missing fields bidirectionally ([673509c](https://github.com/mattogodoy/nametag/commit/673509c7f059453fd62ccd0d094180d3a7b8c4da))
* use shared Modal component for QR code overlay ([7673f65](https://github.com/mattogodoy/nametag/commit/7673f65c7ad76904f2a2541777997f19027b0423))

### Performance Improvements

* add batching, rate limiting, and timeout to sync operations ([0caeda1](https://github.com/mattogodoy/nametag/commit/0caeda1cf77e2aebc16b3697027cced35e7d3ba0))
* memoize vCard parsing and fix export progress indicator ([67dc3c5](https://github.com/mattogodoy/nametag/commit/67dc3c548655907faec7f2f6b5b82572ad0849a6))
* optimize sync and import queries to eliminate N+1 patterns ([c88a8a1](https://github.com/mattogodoy/nametag/commit/c88a8a12b9fcf0a981fd6e19d0986c9a0ec68591))

### Documentation

* add CardDAV, vCard, Photos, and Cron endpoints to OpenAPI spec ([47eb0b6](https://github.com/mattogodoy/nametag/commit/47eb0b6f2f3eb2c389e44554a95b706c09cf67b5))

### Changelog

All notable changes to this project will be documented in this file. Dates are displayed in UTC.

#### [v0.19.0](https://github.com/mattogodoy/nametag/compare/v0.18.1...v0.19.0)

- ✨ Feature: add full CardDAV bidirectional sync support [`#82`](https://github.com/mattogodoy/nametag/pull/82)
- Created vCard parser and test page [`c0fc5d9`](https://github.com/mattogodoy/nametag/commit/c0fc5d983c7d4424c9cbfebdb86c7cb42ff32ae4)
- Added schema improvements to accommodate all necessary fields for vCard compatibility [`66309f9`](https://github.com/mattogodoy/nametag/commit/66309f97fe6169addcdeadaf23e270d68969cdad)
- 🔧 Chore: remove debug artifacts, temp files, and dev-only vCard test page [`642c65a`](https://github.com/mattogodoy/nametag/commit/642c65a2a5a7663f6227101e591cedbc41414935)
- Improved CardDAV Sync page UX and UI [`5a4bce5`](https://github.com/mattogodoy/nametag/commit/5a4bce589e5a04d966c237090345d4d86d855d70)
- Added tests [`79c7095`](https://github.com/mattogodoy/nametag/commit/79c7095659f595e33171e2b3f3abce0fbd7e0d64)
- Added server connection wizard. Fixed many issues with sync and conflicts [`b982be1`](https://github.com/mattogodoy/nametag/commit/b982be14f266a72fafd7d64f34c3c820ce65b706)
- ✨ Feature: Stage 4 - Add multi-value vCard field managers [`4173701`](https://github.com/mattogodoy/nametag/commit/4173701339f6e19fdd249cd6887b21c8d3e84d3d)
- Remove temporary doc files [`68df66b`](https://github.com/mattogodoy/nametag/commit/68df66beeb9d1986c1de7795445b02e5600e8116)
- Updated languages [`c434301`](https://github.com/mattogodoy/nametag/commit/c4343011db4f09dfe1e59f0872ae1103c666dc16)
- ✨ Feature: Stage 2 - Add vCard transformation library [`0ee9499`](https://github.com/mattogodoy/nametag/commit/0ee94996ed781f5018e81fc92452dc60dc8ee32d)
- vCard v3 importer module and import processes created [`618c66f`](https://github.com/mattogodoy/nametag/commit/618c66f1f0b2f60aba9af91f5378f685efca5842)
- Add CardDAV cleanup implementation plan [`e6f862d`](https://github.com/mattogodoy/nametag/commit/e6f862d420f586135d7298a2ff34fc9df9122e41)
- Improvements for the import process. Fixes for soft-deleted and re-imported contacts [`59c4a60`](https://github.com/mattogodoy/nametag/commit/59c4a60d9a623a939882242195627927bc2ba64d)
- Add implementation plan for SSE sync progress [`61252ba`](https://github.com/mattogodoy/nametag/commit/61252ba81b172a980ce48907fc2e9cae5243b917)
- Added tests for new vCard parser [`a5c6302`](https://github.com/mattogodoy/nametag/commit/a5c6302769966de853695718778b204567eca316)
- ✨ Feature: Stage 5 - CardDAV connection setup UI and API [`f86c126`](https://github.com/mattogodoy/nametag/commit/f86c126a57eab71bed2ccfbf2f3cdb93f68ecc73)
- ✅ Test: add tests for auto-export and delete-contact modules [`3ff1205`](https://github.com/mattogodoy/nametag/commit/3ff1205a317fbc804784f29a2264ce717d00a0d5)
- Added tests for UID fix [`6177f6f`](https://github.com/mattogodoy/nametag/commit/6177f6fa39cfdb339075428c1788012ab1248111)
- ♻️ Refactor: extract shared vCard-to-person helpers to eliminate duplication [`57e6c26`](https://github.com/mattogodoy/nametag/commit/57e6c26356d0ff08fd097c256c8f48f97a40a6af)
- ✅ Test: add tests for encryption and retry modules [`ad687a1`](https://github.com/mattogodoy/nametag/commit/ad687a10ed4c66c6f3dd5e3cc34be910f1ab6fde)
- ✨ Feature: Stage 7 - Conflict resolution UI [`e2daec9`](https://github.com/mattogodoy/nametag/commit/e2daec93580899fc2c893cbca2a7ec5dc6fed001)
- ✨ Feature: Stage 6 - CardDAV sync engine with bidirectional sync [`8c7df95`](https://github.com/mattogodoy/nametag/commit/8c7df95664babf9575fe05d181e9bae69431231e)
- ✨ Feature: Stage 10 - Bulk export [`4408566`](https://github.com/mattogodoy/nametag/commit/44085669a4b445bd1cad6df022607b265fec425c)
- ✨ Feature: Stage 8 - Import flow UI [`c8f5eee`](https://github.com/mattogodoy/nametag/commit/c8f5eee913ee0b41011a746a54aa59b356323ca7)
- 📝 Docs: add CardDAV, vCard, Photos, and Cron endpoints to OpenAPI spec [`47eb0b6`](https://github.com/mattogodoy/nametag/commit/47eb0b6f2f3eb2c389e44554a95b706c09cf67b5)
- Store photos as files [`205a6b8`](https://github.com/mattogodoy/nametag/commit/205a6b8e17dbb911ea5f0b57d30a7242664e350b)
- ✨ Feature: Stage 1 - Add CardDAV database schema and migrations [`9c71af9`](https://github.com/mattogodoy/nametag/commit/9c71af956ca44bad2819cd5c3e597b67445ada17)
- Various fixes [`c7774b9`](https://github.com/mattogodoy/nametag/commit/c7774b925352e5cfe882779e8c491ad65dde6cd3)
- Improve contact check efficiency [`dcdad2f`](https://github.com/mattogodoy/nametag/commit/dcdad2fd11f3aa82ecafae8a14f2ffcfb642ef7f)
- 🐛 Fix: address PR review findings across security, API, UI, i18n, and tests [`a25dfeb`](https://github.com/mattogodoy/nametag/commit/a25dfeb5b761e9a1b299edcb703cf3e3a126111e)
- Added ARIA attributes [`f9dd6d5`](https://github.com/mattogodoy/nametag/commit/f9dd6d52ff660cad58ad5ecf33b42dc4cab49733)
- ✨ Feature: Stage 9 - Auto-export & notifications [`657f022`](https://github.com/mattogodoy/nametag/commit/657f022e53e81ec42f5e36b8278bf31d9579549b)
- Removed references to vCard v4 [`62f6a5a`](https://github.com/mattogodoy/nametag/commit/62f6a5a9dc56b832ef4f1fa73c04c035137b9c93)
- ✨ Feature: Stage 3 - Enhance Person API to support vCard fields [`984088f`](https://github.com/mattogodoy/nametag/commit/984088f2403dfbeba8c207269a9a4099e447a933)
- ✨ Feature: add per-person CardDAV sync toggle [`b54196e`](https://github.com/mattogodoy/nametag/commit/b54196e4de8af3a0b96e9836ee55f8aebe728c80)
- ✅ Test: add duplicate-UID tests for upload dedup and import loop [`39fbe67`](https://github.com/mattogodoy/nametag/commit/39fbe671a59676cf99df7adb52254b4256d69db0)
- ✨ Feature: Stage 15 - Documentation & final testing [`13fa69b`](https://github.com/mattogodoy/nametag/commit/13fa69b9374bb54e4a8248d80fba06951dec21f9)
- Updated person details page to show all fields [`9244617`](https://github.com/mattogodoy/nametag/commit/92446178105ffe65d709fcf87096f25a7fcf03e4)
- ✨ Feature: Stage 12 - Custom fields & advanced features [`63c5462`](https://github.com/mattogodoy/nametag/commit/63c5462ae4fa9ebdd3c225c987b68c7418c76beb)
- ✨ Feature: Stage 11 - Background sync & cron jobs [`6bfdc67`](https://github.com/mattogodoy/nametag/commit/6bfdc67d9cb132a735dd0d35cddf4eae3be19a48)
- vCard file import [`c68dc18`](https://github.com/mattogodoy/nametag/commit/c68dc18845dcdb0f7e10f638e9e648b1dac1a181)
- Implement new parser for the CardDAV import process [`3c6204b`](https://github.com/mattogodoy/nametag/commit/3c6204b5724bdc5a0eccf229cfec424eedc96d34)
- ✨ Feature: Stage 14 - Error handling & polish [`e97498c`](https://github.com/mattogodoy/nametag/commit/e97498c08b61b7b8c80034a8f9a9fb82c7dabae0)
- Add CardDAV pre-merge review design document [`950bd47`](https://github.com/mattogodoy/nametag/commit/950bd47c3572e4fdd8d31b68f49b8c9b1857701e)
- 🐛 Fix: add SSRF protection and input sanitization for CardDAV imports [`dd6780b`](https://github.com/mattogodoy/nametag/commit/dd6780ba3923d7fbee4fbfb639eedf3d6957a582)
- 🐛 Fix: eliminate shared file-import connection and fix sync timeout lock [`4eb96da`](https://github.com/mattogodoy/nametag/commit/4eb96da5ab5ee5b3503cdc0066cbbce6b31574c6)
- Some improvements for important dates [`62e5302`](https://github.com/mattogodoy/nametag/commit/62e530276026112e947d5659968d01fadc36cee0)
- Improve group selector in Import Contacts [`5fc94cd`](https://github.com/mattogodoy/nametag/commit/5fc94cd2ce4427c79d2aeb18c44daec2d68d38f3)
- First wave of fixes after the implementation [`03b67f4`](https://github.com/mattogodoy/nametag/commit/03b67f45c728671fd19119a2522311c40bfa659d)
- 🐛 Fix: address PR review security and data integrity issues [`7aae953`](https://github.com/mattogodoy/nametag/commit/7aae9531beec212f08ecde121138f7f052d8e0a9)
- Fix non-standard Instant Messaging fields for Appl [`dde5666`](https://github.com/mattogodoy/nametag/commit/dde566645f2cd2c7cfcdab5f8a7c4e7005cd71db)
- 🐛 Fix: add transactional safety to conflict resolution, connection delete, and import [`6f96ec1`](https://github.com/mattogodoy/nametag/commit/6f96ec1bd2e44ea9837200aa264b7903d96ee86f)
- Added QR code for exporting contacts [`d8177de`](https://github.com/mattogodoy/nametag/commit/d8177de1052395c8d53b90414f1236f7ddccb5dc)
- 🐛 Fix: Allow internal addresses for CardDAV in self-hosted mode [`d46af3b`](https://github.com/mattogodoy/nametag/commit/d46af3ba34b69ca7a40875f5245d5d7e399419bd)
- Update sync modal to show real-time SSE progress [`e681944`](https://github.com/mattogodoy/nametag/commit/e68194428a16ebfa753e4313878316e119521d60)
- 🐛 Fix: merge duplicate ImportSuccessToast into single configurable component [`d4ad13f`](https://github.com/mattogodoy/nametag/commit/d4ad13f18d1f638caf69eef9e3884d0d4e9d5212)
- Unify database migrations into one [`a34fa61`](https://github.com/mattogodoy/nametag/commit/a34fa61ee41a294e2a7e4f777000d05179b4abeb)
- ✨ Feature: Stage 13 - Settings & preferences [`fd33ea1`](https://github.com/mattogodoy/nametag/commit/fd33ea1a81ef232169cb56311ce96cdb2c0718eb)
- ♻️ Refactor: extract shared local data hashing utility for consistent change detection [`561f4db`](https://github.com/mattogodoy/nametag/commit/561f4db50960fefba6b3532966c15b3b6ab022e6)
- 🐛 Fix: add sync locking to prevent concurrent sync runs [`895688c`](https://github.com/mattogodoy/nametag/commit/895688cbba8c82d0162cab9bffd654f357673e19)
- 🐛 Fix: replace hardcoded English error strings with i18n translation keys [`3c849cc`](https://github.com/mattogodoy/nametag/commit/3c849ccad775152029b64e7e3c3e8f7f0ac8f25b)
- ⚡ Performance: optimize sync and import queries to eliminate N+1 patterns [`c88a8a1`](https://github.com/mattogodoy/nametag/commit/c88a8a12b9fcf0a981fd6e19d0986c9a0ec68591)
- ♻️ Refactor: consolidate CardDavConnection type definitions [`95345b1`](https://github.com/mattogodoy/nametag/commit/95345b118567b18b01c82b6999624b4aa35c2a17)
- Convert sync API to SSE streaming for real-time progress [`fa0cefa`](https://github.com/mattogodoy/nametag/commit/fa0cefa932c5e90610527d61705ddf974c1ec866)
- Removed manual config for sync frequency [`40a6a09`](https://github.com/mattogodoy/nametag/commit/40a6a091aa12284802a81217743acf118ffccaa3)
- 🐛 Fix: use shared Modal component for QR code overlay [`7673f65`](https://github.com/mattogodoy/nametag/commit/7673f65c7ad76904f2a2541777997f19027b0423)
- Some improvements for the import process [`6f5b4d7`](https://github.com/mattogodoy/nametag/commit/6f5b4d72e17250ea3ec526108f912c303655f61d)
- ♻️ Refactor: add Zod validation to all CardDAV API routes [`d2d20d3`](https://github.com/mattogodoy/nametag/commit/d2d20d3828b504be19d2498d14e56b8655ac69e9)
- Add design doc for SSE-based sync progress updates [`44fa2bc`](https://github.com/mattogodoy/nametag/commit/44fa2bc46c4c4418a0e501c6794c99e27ebf4be1)
- ✨ Feature: Add loading placeholder for person photo [`0978ac5`](https://github.com/mattogodoy/nametag/commit/0978ac5a5ef6aba109288c0d1ce69347361c71bb)
- Add progress callback to CardDAV sync engine [`e2a88e3`](https://github.com/mattogodoy/nametag/commit/e2a88e34b315da689667808b511a59330d57bc34)
- Fix UIDs for Google Sync [`31d7ec4`](https://github.com/mattogodoy/nametag/commit/31d7ec4c5ecf3809fb5d54b966f71003d5a8e24d)
- 🐛 Fix: Minor fixes for when the DB is down [`9386e09`](https://github.com/mattogodoy/nametag/commit/9386e099eec2ddb36a625e1aa6fe5d80609279b2)
- ⚡ Performance: memoize vCard parsing and fix export progress indicator [`67dc3c5`](https://github.com/mattogodoy/nametag/commit/67dc3c548655907faec7f2f6b5b82572ad0849a6)
- Added help links for app-specific password creation [`01fe470`](https://github.com/mattogodoy/nametag/commit/01fe470077dd417316dff5d5cd607f5bb362411c)
- 🐛 Fix: Restore wizard flow for CardDAV backup endpoint [`3d41646`](https://github.com/mattogodoy/nametag/commit/3d41646881fd23f8366a51334d40e31a7709a015)
- 🐛 Fix: deduplicate file import UIDs and update import lookup map [`2168631`](https://github.com/mattogodoy/nametag/commit/21686314533325a0597d6c66b1208e7a192a1206)
- Fix hot-reloading memory leak [`9776e1a`](https://github.com/mattogodoy/nametag/commit/9776e1a3dec36033cac9b4ab241d9c9f377de3f1)
- Fix indexOf performance and progress skip gap in sync engine [`5b27cba`](https://github.com/mattogodoy/nametag/commit/5b27cba8ccf77dff93ec385b800be5601d44288a)
- ⚡ Performance: add batching, rate limiting, and timeout to sync operations [`0caeda1`](https://github.com/mattogodoy/nametag/commit/0caeda1cf77e2aebc16b3697027cced35e7d3ba0)
- Add beta notice in settings page [`c3fd840`](https://github.com/mattogodoy/nametag/commit/c3fd84078583d9530288c32795d4ca2414e97bb8)
- Some fixes for sync [`76c363d`](https://github.com/mattogodoy/nametag/commit/76c363d1165e836b1841daf50697eaa115e538ef)
- 🐛 Fix: resolve all ESLint errors and warnings [`f4e06c9`](https://github.com/mattogodoy/nametag/commit/f4e06c9f3fb3f9881c05461af3bb3fa79ada2b07)
- Removed DATABASE_URL requirement [`ba40064`](https://github.com/mattogodoy/nametag/commit/ba40064b072da16971d6987a33bc7bcb853d1bd9)
- Added cron task to sync to CardDAV servers [`00b62af`](https://github.com/mattogodoy/nametag/commit/00b62afa858d707b1048acb9f94db550bf6e6727)
- 🐛 Fix: sync importantDates, groups, and missing fields bidirectionally [`673509c`](https://github.com/mattogodoy/nametag/commit/673509c7f059453fd62ccd0d094180d3a7b8c4da)
- Fix Location type error in ImportSuccessToast test [`72000c6`](https://github.com/mattogodoy/nametag/commit/72000c63e94fe0e8aacf7ac5e2fa94cd0f0322db)
- 🐛 Fix: add retry logic and proper logging to auto-export [`3ac7109`](https://github.com/mattogodoy/nametag/commit/3ac7109a36e1cf32d3f3c5131812d389f142342b)
- Fix build errors: add isYearUnknown to UpcomingEvent, fix Decimal/number type mismatch [`3187427`](https://github.com/mattogodoy/nametag/commit/31874274134b62154e423f5d3a0fa1f9783e051a)
- 🐛 Fix: Clear blur timeout on unmount in PillSelector [`d1986b3`](https://github.com/mattogodoy/nametag/commit/d1986b3588214576e2792bb3972d9cc2bf6282eb)
- Fixed failing tests [`8980978`](https://github.com/mattogodoy/nametag/commit/898097849e48cf945acc348e4112f1e68979d6b6)
- Fix photo sync [`2facf2a`](https://github.com/mattogodoy/nametag/commit/2facf2a2dcbeea236fed86bb8b991fc21f780659)
- 🐛 Fix: add missing cardDavSyncEnabled to vCard test mocks [`516f974`](https://github.com/mattogodoy/nametag/commit/516f9748d54ed19da80b42087e7c1a538a22c60b)
- 🐛 Fix: remove vcard-test nav entry after page deletion [`70fddde`](https://github.com/mattogodoy/nametag/commit/70fdddebb98d48572deebc369d2038dd717a56fe)
- 🐛 Fix: resolve TypeScript errors and test failures from accessibility changes [`e017d0d`](https://github.com/mattogodoy/nametag/commit/e017d0d99c63981bcbead2885aeda7b11d00182c)
- Fix round-trip sync issue [`a2f3f46`](https://github.com/mattogodoy/nametag/commit/a2f3f460d0a06e08b788941a3759661ebb80c15a)
- UX improvements for the import process [`785e00f`](https://github.com/mattogodoy/nametag/commit/785e00f668c072c7e9bba5f6fca4e6bf719b895e)
- Add i18n keys for sync progress messages [`810f9c6`](https://github.com/mattogodoy/nametag/commit/810f9c696d0133b0815af2efcde9d07f56b20847)
- 🐛 Fix: correct TypeScript type errors in upload dedup test [`87ca2e5`](https://github.com/mattogodoy/nametag/commit/87ca2e5ceb84a4c216601ee785471e5cecb9db98)
- 🐛 Fix: scope Person.uid unique constraint to per-user [`eab0cf2`](https://github.com/mattogodoy/nametag/commit/eab0cf2a5be38b3fbad18684349728e4c83f269c)
- Handle non-JSON error responses in sync modal gracefully [`fbdfe58`](https://github.com/mattogodoy/nametag/commit/fbdfe58a21c4844b1109c3a9f8538517a98ffc1e)
- Fix for conflicts merge [`dd99356`](https://github.com/mattogodoy/nametag/commit/dd99356fa8453ce8094505fba6080041447fde82)
- 🐛 Fix: remove dead devOnly check causing TypeScript build failure [`859292c`](https://github.com/mattogodoy/nametag/commit/859292c81d496712bba0b114d529003795ad0dfe)
- Removed useless information from import page [`0a98613`](https://github.com/mattogodoy/nametag/commit/0a98613c073a96181013dcc7c09fee848de58f2f)
- 🐛 Fix: Guard against non-object error in handleApiError [`f168698`](https://github.com/mattogodoy/nametag/commit/f168698eb35f12d3417d2ce9f6c6570eda12a1c2)
- Order contacts alphabetically in the import page [`daae5f6`](https://github.com/mattogodoy/nametag/commit/daae5f61907ab58060f2d808183e583c4dd92756)
- Replace double type cast with spread operator in SSE route [`bd38280`](https://github.com/mattogodoy/nametag/commit/bd38280df02ac3a5c5c1e2636044f192e7103679)
- Fix for Google Contacts [`7d0d12e`](https://github.com/mattogodoy/nametag/commit/7d0d12e351a274131aabbed61d50f6f5a991b49f)

#### [v0.18.1](https://github.com/mattogodoy/nametag/compare/v0.18.0...v0.18.1)

> 22 February 2026

- Update database scripts [`#83`](https://github.com/mattogodoy/nametag/pull/83)
- 🐛 Fix: Update database scripts [`655a426`](https://github.com/mattogodoy/nametag/commit/655a426fb9a2e5e8072ec45405b9b330815d26a2)
- 🔧 Chore: release v0.18.1 [`36412a4`](https://github.com/mattogodoy/nametag/commit/36412a43c5f38e8c532c1f925d1698cffadd2a36)

#### [v0.18.0](https://github.com/mattogodoy/nametag/compare/v0.17.1...v0.18.0)

> 14 February 2026

- ✨ Feature: complete API coverage, OpenAPI spec, Swagger UI, and soft-delete consistency fixes [`#70`](https://github.com/mattogodoy/nametag/pull/70)
- ✨ Feature: complete API coverage and add OpenAPI spec endpoint [`b850288`](https://github.com/mattogodoy/nametag/commit/b85028841450aec33ee03f15894e73a0c5b59dda)
- 🐛 Fix: scope CSP to /api/docs, harden relationship endpoint, add tests [`4e5a62b`](https://github.com/mattogodoy/nametag/commit/4e5a62b4fa5bd4a3f2a97e1c69a247f32d047d58)
- ✨ Feature: generate OpenAPI request body schemas from Zod validations [`e08f23d`](https://github.com/mattogodoy/nametag/commit/e08f23df254adfd59710a70021ee02b82f68b912)
- 🐛 Fix(openapi): fix validation errors for MCP/FastMCP compatibility [`3e93b16`](https://github.com/mattogodoy/nametag/commit/3e93b16a500767bd3b467364ca27dc55d588d95a)
- 🐛 Fix: exclude soft-deleted records from stats, align relationship selects [`00a5ec6`](https://github.com/mattogodoy/nametag/commit/00a5ec650250b03e436bf1f69965418bc74a25db)
- 🐛 Fix: pin Swagger UI CDN, filter deleted important dates, type billing schemas [`e3a9b90`](https://github.com/mattogodoy/nametag/commit/e3a9b90a43c72534d94a8183aa30a936e1905b1b)
- 🐛 Fix: allow unpkg.com in CSP for Swagger UI CDN resources [`8f1653c`](https://github.com/mattogodoy/nametag/commit/8f1653c42b1dd9dc35fd8621062f20c1c150f80c)
- ✨ Feature: add Swagger UI docs page at /api/docs [`dde3564`](https://github.com/mattogodoy/nametag/commit/dde3564c38a167765d89728bf46cab2c8744e075)
- 🔧 Chore: release v0.18.0 [`38c47cc`](https://github.com/mattogodoy/nametag/commit/38c47cc95d85f023df24ba89353ee2301fee8b6b)
- 🐛 Fix: filter soft-deleted entities from relationship queries and fix i18n regression [`cff3320`](https://github.com/mattogodoy/nametag/commit/cff3320d61aa3d9c37c0c2db847d0e4af84d00a3)
- 🐛 Fix: remove duplicate CSP, align soft-delete filter, type OpenAPI spec [`406a5de`](https://github.com/mattogodoy/nametag/commit/406a5de84d6e45527427d040c533cf1c8f420108)
- ✨ Feature: add public /api/version endpoint for release monitoring [`1fe066b`](https://github.com/mattogodoy/nametag/commit/1fe066be9579a313befc4fe52353fc8c44737c02)
- 🐛 Fix: replace non-standard `format: cuid` with description in OpenAPI spec [`73ba51b`](https://github.com/mattogodoy/nametag/commit/73ba51b3f1d78415121c9b63562a8da6d0654fc3)
- 🐛 Fix: exclude soft-deleted people from relationship type usage count in UI [`98e3f93`](https://github.com/mattogodoy/nametag/commit/98e3f93ef0c45e8c4302efcc603411e751908b35)
- 🐛 Fix: exclude soft-deleted people from relationship type in-use check [`19e1256`](https://github.com/mattogodoy/nametag/commit/19e125648a648d7feb8a705c2c8d0d664652b54f)
- 🐛 Fix: preprocess empty string to null for lastContact validation [`71bf8f3`](https://github.com/mattogodoy/nametag/commit/71bf8f3bdc17ec26273bf6ca99a18d16fa909b6d)
- 🐛 Fix: exclude soft-deleted people from dashboard upcoming events [`edcadb2`](https://github.com/mattogodoy/nametag/commit/edcadb2308ac5eaad01bfb776de3029d00a62734)

#### [v0.17.1](https://github.com/mattogodoy/nametag/compare/v0.17.0...v0.17.1)

> 7 February 2026

- Make email to be case-insensitive [`#69`](https://github.com/mattogodoy/nametag/pull/69)
- 🐛 Fix: Make email to be case-insensitive [`cf5b65d`](https://github.com/mattogodoy/nametag/commit/cf5b65de312be714fcb4e7b7d0b7b26716f475c1)
- 🔧 Chore: release v0.17.1 [`ed77e36`](https://github.com/mattogodoy/nametag/commit/ed77e36a45aa4e4188602cfce42b3297bc646596)

#### [v0.17.0](https://github.com/mattogodoy/nametag/compare/v0.16.6...v0.17.0)

> 7 February 2026

- 🐛 Fix: person-centric relationship to user [`#34`](https://github.com/mattogodoy/nametag/pull/34)
- ✅ Test: graph edge deduplication [`886f4b4`](https://github.com/mattogodoy/nametag/commit/886f4b4a71c48bdfbc9bd0e72301a7c1aa3e184d)
- ✅ Test: remove unnecessary describe block [`29a916f`](https://github.com/mattogodoy/nametag/commit/29a916f6ae522fa5e2b2ec476a2d6b038f023e13)
- ✨ Feature: both relationship directions for person-centric graph [`a7e2b0b`](https://github.com/mattogodoy/nametag/commit/a7e2b0b08ec833e8206754c5b36c43e1196f0f10)
- ✨ Feature: show both relationship direction in dashboard if available [`23a9853`](https://github.com/mattogodoy/nametag/commit/23a98537fb257ed37ebf1fcab46f1b58017d22e0)
- 🔧 Chore: release v0.17.0 [`3e7d1a8`](https://github.com/mattogodoy/nametag/commit/3e7d1a885021ad8cb4e807f42449110c9c55f003)
- ✨ Feature: show arrows only when highlighting edges [`f36bb85`](https://github.com/mattogodoy/nametag/commit/f36bb85f4fcbd70a71a60d103b36b54ccd015240)
- 🐛 Fix: string keys to track edges instead of objects [`9af9554`](https://github.com/mattogodoy/nametag/commit/9af955436bc85e89c5a66b980c197e67ce53d7d4)
- 🐛 Fix: use map to dedup edges [`ff4bc23`](https://github.com/mattogodoy/nametag/commit/ff4bc23a30da6a9edafbaff0d4c0ee325b6f20f7)
- 📝 Docs: describe utility functions [`45b12f2`](https://github.com/mattogodoy/nametag/commit/45b12f255fcfa7c4ec90bcccf24366130300e2a5)
- 📝 Docs: more meaningful name for function [`c06d138`](https://github.com/mattogodoy/nametag/commit/c06d138ad99fb343dccad977087c66ee13695e85)
- 🐛 Fix: only include edges between existing people in the network [`5629e3a`](https://github.com/mattogodoy/nametag/commit/5629e3ae10a01fd0da3ead97d4245c1966ec2594)
- 🐛 Fix: exclude deleted relationship [`591dc2b`](https://github.com/mattogodoy/nametag/commit/591dc2bfc33d2a493999df1eef2610cd6ebc8044)
- 📝 Docs: explanation for choosing inverse of the relationship to user [`a4ee867`](https://github.com/mattogodoy/nametag/commit/a4ee867b75e4ee4f2c7832652610f65c0554f45c)
- 💄 Style: add semicolon and fix typo [`f59112c`](https://github.com/mattogodoy/nametag/commit/f59112c996b59ebea757986c3f84044cc9d73e93)
- 🐛 Fix: only add edges when both people present [`1bb030d`](https://github.com/mattogodoy/nametag/commit/1bb030dfa7948c7b0f968bbc3d945e2b44398b24)
- 💄 Style: add missing closing bracket [`4fff54e`](https://github.com/mattogodoy/nametag/commit/4fff54e0c1aa5922d7c70fdad61d85a7d7ea9378)
- 🐛 Fix: add back missing opacity [`742389c`](https://github.com/mattogodoy/nametag/commit/742389c72070dde2132b495e8da2f37bfcdd0ab9)
- 💄 Style: add .prettierrc for consistent formatting [`1d2a098`](https://github.com/mattogodoy/nametag/commit/1d2a0981ba67fe61f46ecf47aeab87514d3457f5)

#### [v0.16.6](https://github.com/mattogodoy/nametag/compare/v0.16.5...v0.16.6)

> 24 January 2026

- optimize orphan detection [`#59`](https://github.com/mattogodoy/nametag/pull/59)
- 🔧 Chore: release v0.16.6 [`56f8246`](https://github.com/mattogodoy/nametag/commit/56f82465b19687ca929f659790ad0c522b7abb6a)
- 🐛 Fix: Create release for Optimize Orphan Detection (PR #59) [`51daea5`](https://github.com/mattogodoy/nametag/commit/51daea51f3e96a84cdf7ea59a49f4ebc92a38e2e)
- optimize orphan detection logic to avoid n+1 queries [`0be1799`](https://github.com/mattogodoy/nametag/commit/0be1799f7f7a1f5f715730c94bdc737e720deb34)

#### [v0.16.5](https://github.com/mattogodoy/nametag/compare/v0.16.4...v0.16.5)

> 24 January 2026

- Solve timezone conversion issue [`#61`](https://github.com/mattogodoy/nametag/pull/61)
- 🐛 Fix: Solve timezone conversion issue [`bd1c280`](https://github.com/mattogodoy/nametag/commit/bd1c2801918c858aa4d5e7bd224f9cc7281b51aa)
- 🔧 Chore: release v0.16.5 [`3a76b48`](https://github.com/mattogodoy/nametag/commit/3a76b481d15eff5bb3e227a5b1a5e81a5926a4e0)

#### [v0.16.4](https://github.com/mattogodoy/nametag/compare/v0.16.3...v0.16.4)

> 24 January 2026

- Allow special characters in relationship types [`#60`](https://github.com/mattogodoy/nametag/pull/60)
- 🔧 Chore: release v0.16.4 [`48b93cf`](https://github.com/mattogodoy/nametag/commit/48b93cf1afdb4f3d0451c65beb2ebb27653af9d1)
- 🐛 Fix: Allow special characrters in relationship types [`47abd03`](https://github.com/mattogodoy/nametag/commit/47abd039d766682553c16522e31935a925eb2cbc)

#### [v0.16.3](https://github.com/mattogodoy/nametag/compare/v0.16.2...v0.16.3)

> 22 January 2026

- Added German Translation [`#52`](https://github.com/mattogodoy/nametag/pull/52)
- 🔧 Chore: release v0.16.3 [`11d5db7`](https://github.com/mattogodoy/nametag/commit/11d5db76a5d688e9dea108794d7fbcadc9c773ee)
- 🐛 Fix: Create release for German translations (PR #52) [`dc2ed7f`](https://github.com/mattogodoy/nametag/commit/dc2ed7f3cdba20cbd98a4bb2793b644c6ae4afe2)

#### [v0.16.2](https://github.com/mattogodoy/nametag/compare/v0.16.1...v0.16.2)

> 22 January 2026

- Added Norwegian translation [`#49`](https://github.com/mattogodoy/nametag/pull/49)
- 🔧 Chore: release v0.16.2 [`6b43bdc`](https://github.com/mattogodoy/nametag/commit/6b43bdc947e6e542a59a67a4e37db448a981a720)
- 🐛 Fix: Create release for Norwegian translations (PR #49) [`38d39e1`](https://github.com/mattogodoy/nametag/commit/38d39e1eac710f0aa8cea54ccfa164a761c473de)
- Added Norwegian Bokmål language [`fa459d3`](https://github.com/mattogodoy/nametag/commit/fa459d31c337804dc365bdff5f1beb585f43049d)
- added norwegian to menu list, supported locale allowlist, updated API validation message. [`8f88e9d`](https://github.com/mattogodoy/nametag/commit/8f88e9d5fb3aa9ca8eefaa10857a720568547d7b)
- i18n.ts [`2c16e2c`](https://github.com/mattogodoy/nametag/commit/2c16e2c9982e2c7a25253a9b9090046c32045142)
- Update Roadmap [`bdbacea`](https://github.com/mattogodoy/nametag/commit/bdbacea17bd968db2e63152e77dc41a827eeadc1)

#### [v0.16.1](https://github.com/mattogodoy/nametag/compare/v0.16.0...v0.16.1)

> 21 January 2026

- 🐛 Fix: Add docs and a few fixes for new language [`#47`](https://github.com/mattogodoy/nametag/pull/47)
- 🔧 Chore: Added instructions for adding a new language in the CONTRIBUTING file [`63d9253`](https://github.com/mattogodoy/nametag/commit/63d92538377ae4ceaab48cce7750798a48399fcf)
- 🐛 Fix: Add necessary changes for new language [`c12ee99`](https://github.com/mattogodoy/nametag/commit/c12ee9993142a30e49bec6abe014f48fe862af1a)
- 🔧 Chore: release v0.16.1 [`e4e2890`](https://github.com/mattogodoy/nametag/commit/e4e2890ca2b5fd1d8ca061aef0c9739c863351c6)

#### [v0.16.0](https://github.com/mattogodoy/nametag/compare/v0.15.4...v0.16.0)

> 21 January 2026

- add Japanese translation [`#36`](https://github.com/mattogodoy/nametag/pull/36)
- 🔧 Chore: release v0.16.0 [`886d55b`](https://github.com/mattogodoy/nametag/commit/886d55b6f8dfed451da42c306ca89c8dfe077b17)
- ✨ Feature: Create release for Japanese translations (PR #36) [`c684a74`](https://github.com/mattogodoy/nametag/commit/c684a74ff1bb6465439f5bf229fa2ce39ce1ca3d)
- Add files via upload [`a3cfe0b`](https://github.com/mattogodoy/nametag/commit/a3cfe0b680aba802b55a93a3fa5ec27250fa0078)
- Delete package-lock.json [`2dc875c`](https://github.com/mattogodoy/nametag/commit/2dc875c3e20a43e4064122eec5e585a9e22eafd3)
- Add files via upload [`912c055`](https://github.com/mattogodoy/nametag/commit/912c0558975c57d0da6d916f353835edeb911ea0)
- 🔧 Chore: release v0.16.0 [`767c8a1`](https://github.com/mattogodoy/nametag/commit/767c8a151387bf5e6671bd7db58b58801cd5e4f3)
- Add files via upload [`1a8e284`](https://github.com/mattogodoy/nametag/commit/1a8e284d5905e1e993076f70e73602de9fcd251e)
- Delete CHANGELOG.md [`defcea8`](https://github.com/mattogodoy/nametag/commit/defcea8e51a2f0be33e5a47b1b5a047e5c0f29ee)
- Delete package.json [`1cf3b9f`](https://github.com/mattogodoy/nametag/commit/1cf3b9fa03cba524a172408b2d2f664e9a28366c)
- Update LanguageSelector.tsx [`9695926`](https://github.com/mattogodoy/nametag/commit/96959265f3ba6bfe391460a77571f87e045ed99f)
- Update ja-JP.json [`9f235d7`](https://github.com/mattogodoy/nametag/commit/9f235d79437ed4559fa0ea9976faed930ad5d194)
- Update LanguageSelector.tsx [`e56d47a`](https://github.com/mattogodoy/nametag/commit/e56d47a5a56233c8f455c3c59e195cf57a619a54)
- Update ja-JP.json [`977f306`](https://github.com/mattogodoy/nametag/commit/977f306ab8934d7f6ab8e99fb64ffc5ed7430268)
- Update en.json [`d84b31a`](https://github.com/mattogodoy/nametag/commit/d84b31a6aad35c6566c2589bd5e44fe337b82ee0)
- Update es-ES.json [`13ecb56`](https://github.com/mattogodoy/nametag/commit/13ecb5619371e8894a1d73d2c8bd8f615a0e6bae)

#### [v0.15.4](https://github.com/mattogodoy/nametag/compare/v0.15.3...v0.15.4)

> 20 January 2026

- Allow GitHub Actions bot to create new releases [`#45`](https://github.com/mattogodoy/nametag/pull/45)
- Fix session cookie hijack vulnerability [`#44`](https://github.com/mattogodoy/nametag/pull/44)
- 🔧 Chore: Prevent PRs from automatically bumping the release version [`#43`](https://github.com/mattogodoy/nametag/pull/43)
- Added documentation about PR verification checks [`#42`](https://github.com/mattogodoy/nametag/pull/42)
- 🐛 Fix: Fix for cookie hijacking vulnerability [`e68445b`](https://github.com/mattogodoy/nametag/commit/e68445b14185b028169c1269a340228dd20efe6c)
- 🔧 Chore: Add pre-merge checks for PRs [`f68d061`](https://github.com/mattogodoy/nametag/commit/f68d0611f7992d131b65c8a2b47b664594b79dcc)
- Disable E2E tests verification [`fc93dab`](https://github.com/mattogodoy/nametag/commit/fc93dabd00a4afb0ded59d2493087cff6b1e9070)
- 🔧 Chore: Fix tests so they pass verifications [`64bea35`](https://github.com/mattogodoy/nametag/commit/64bea35e0a6859a52a9a1e5521799acc22e5a086)
- Disable E2E tests verification [`e98d45b`](https://github.com/mattogodoy/nametag/commit/e98d45b4ac2ab9fa277e28d5bff8e6d998924266)
- 🔧 Chore: Tightening the solution to the vulnerability [`6deddd1`](https://github.com/mattogodoy/nametag/commit/6deddd1890772021674af62fae4274fde8d6fd37)
- 🔧 Chore: release v0.15.4 [`d0fc2a6`](https://github.com/mattogodoy/nametag/commit/d0fc2a63af7fe942ddfb285813fb3b6265cce1c2)
- Mock change to trigger the verification [`bf3f5ec`](https://github.com/mattogodoy/nametag/commit/bf3f5ec0a1f5e20c9de792b1e7a7cbeffe80de67)
- 🐛 Fix: Allow GitHub Actions bot to create new releases [`3f98c37`](https://github.com/mattogodoy/nametag/commit/3f98c371004a4e7c1199c463bed4c883e860b807)
- 🔧 Chore: Allow manual PR verification run [`3ad37f6`](https://github.com/mattogodoy/nametag/commit/3ad37f62880b9ba378c807adaf510e37d8f0374d)
- Update roadmap [`e7f9f53`](https://github.com/mattogodoy/nametag/commit/e7f9f534ef52b73748c19b4f70daa747170b04c7)

#### [v0.15.3](https://github.com/mattogodoy/nametag/compare/v0.15.2...v0.15.3)

> 19 January 2026

- 🔧 Chore: release v0.15.3 [`b11c69a`](https://github.com/mattogodoy/nametag/commit/b11c69aa810269d880f9a946f0667c9113050e72)
- 🔧 Chore: Small fixes in documentation [`1762b96`](https://github.com/mattogodoy/nametag/commit/1762b961c49ab9cec170a3ad5ff40ee704af6db6)
- 🐛 Fix: Fix for docker entrypoint with the new env variables for database. [`6a69f97`](https://github.com/mattogodoy/nametag/commit/6a69f97170c38e1341d16f911ee114e0910fef45)

#### [v0.15.2](https://github.com/mattogodoy/nametag/compare/v0.15.1...v0.15.2)

> 19 January 2026

- [refactor] Simplify dev environment [`#39`](https://github.com/mattogodoy/nametag/pull/39)
- ♻️ Refactor: Many quality of life improvements for contributors and self-hosters: [`9db9abd`](https://github.com/mattogodoy/nametag/commit/9db9abd335d4a6cd569bbd2de1a5a39e65028fc0)
- 🔧 Chore: Some improvements for devcontainers [`09d629e`](https://github.com/mattogodoy/nametag/commit/09d629e0149ab50868ac7069314e69ddecb433d6)
- 🔧 Chore: Update roadmap and some linting in README [`6f836d5`](https://github.com/mattogodoy/nametag/commit/6f836d5f560da4a9667cb406556f5f388ab80818)
- 🔧 Chore: Ensure the release is only published after the Docker builds succeed [`b322a63`](https://github.com/mattogodoy/nametag/commit/b322a63d5fe79ff82cb771142722cc55ae3d04a7)
- 🔧 Chore: release v0.15.2 [`cdd2230`](https://github.com/mattogodoy/nametag/commit/cdd22308f6210fa7803e015f4194528ec058ace8)
- 🔧 Chore: Improved documentation about Redis in the README file. [`7afdc49`](https://github.com/mattogodoy/nametag/commit/7afdc4911a85e4303444a58ed45684e0ed9e1e9b)
- 🔧 Chore: Adjusted roadmap priorities [`b714ed9`](https://github.com/mattogodoy/nametag/commit/b714ed9f9a5e63c93875fde1a07b9ed1db1e7621)
- 🐛 Fix: Mock commit to increase version number. Adding breaking changes notice [`5dbcb98`](https://github.com/mattogodoy/nametag/commit/5dbcb981aff934b200407e2e8f5a2a2cbeffb887)

#### [v0.15.1](https://github.com/mattogodoy/nametag/compare/v0.15.0...v0.15.1)

> 17 January 2026

- 🔧 Chore: Added Roadmap section to the README file. [`394ddda`](https://github.com/mattogodoy/nametag/commit/394ddda85640b1b2ac51a4fdeda82cd6a471c034)
- 🔧 Chore: release v0.15.1 [`3790dda`](https://github.com/mattogodoy/nametag/commit/3790ddaa3f22a883e38462241a51d406c8f5e38a)
- 🐛 Fix: Redirect to login when email verification is disabled [`27a7cb2`](https://github.com/mattogodoy/nametag/commit/27a7cb25d4a7875d46674ddeb184c277694be95e)

#### [v0.15.0](https://github.com/mattogodoy/nametag/compare/v0.14.1...v0.15.0)

> 15 January 2026

- Add support for SMTP server [`#21`](https://github.com/mattogodoy/nametag/pull/21)
- 👷 CI: use github actions matrix for parallel builds [`#20`](https://github.com/mattogodoy/nametag/pull/20)
- ✨ Feature: Support SMTP server for custom email sender [`721b654`](https://github.com/mattogodoy/nametag/commit/721b654f42ecedee0d73df266797866380120f27)
- 🔧 Chore: release v0.15.0 [`a108c2a`](https://github.com/mattogodoy/nametag/commit/a108c2a8ba92045e30fa3f9ae58d9d72a6262816)

#### [v0.14.1](https://github.com/mattogodoy/nametag/compare/v0.14.0...v0.14.1)

> 15 January 2026

- ⚡ Performance: parallelize multi-arch Docker builds for faster CI [`b4cd5c5`](https://github.com/mattogodoy/nametag/commit/b4cd5c5f59c314ea81f0ee08f430c73bacb4e8fe)
- 🔧 Chore: release v0.14.1 [`c3ef2e4`](https://github.com/mattogodoy/nametag/commit/c3ef2e4b1f092f5f993a4d22a45f539a0260db1d)

#### [v0.14.0](https://github.com/mattogodoy/nametag/compare/v0.13.0...v0.14.0)

> 15 January 2026

- 👷 CI: build multi-arch docker image [`#18`](https://github.com/mattogodoy/nametag/pull/18)
- 🔧 Chore: release v0.14.0 [`3eda6a3`](https://github.com/mattogodoy/nametag/commit/3eda6a3ab36bec9723284de613695260d1f4169f)
- ✨ Feature: add multi-platform Docker support (AMD64 and ARM64) [`3504ea4`](https://github.com/mattogodoy/nametag/commit/3504ea4822e324f2ea3a6db3584a9fc22037c9c4)
- 👷 CI: add manual workflow trigger [`2dccdef`](https://github.com/mattogodoy/nametag/commit/2dccdef83306fb9c1bf8da9a7daddcc05f239bfc)
- 👷 CI: build to arm64 [`c47c8a7`](https://github.com/mattogodoy/nametag/commit/c47c8a7ef73d31f6c9291406b425084062db1e9a)

#### [v0.13.0](https://github.com/mattogodoy/nametag/compare/v0.12.3...v0.13.0)

> 14 January 2026

- Add option to disable registration [`#17`](https://github.com/mattogodoy/nametag/pull/17)
- ✨ Feature: Added option to disable registration [`eb5c9d2`](https://github.com/mattogodoy/nametag/commit/eb5c9d223f60ffcba3f186453637b2526f088e1f)
- 🔧 Chore: release v0.13.0 [`87f6671`](https://github.com/mattogodoy/nametag/commit/87f6671f0f52fac014f51632f5064074d35ce87e)

#### [v0.12.3](https://github.com/mattogodoy/nametag/compare/v0.12.2...v0.12.3)

> 14 January 2026

- Fix typo [`#5`](https://github.com/mattogodoy/nametag/pull/5)
- 🔧 Chore: release v0.12.3 [`aeaa93a`](https://github.com/mattogodoy/nametag/commit/aeaa93afa75d9c7d7d71c9ceba70ea0a6df58043)
- 🐛 Fix: Some buttons were getting stuck in a disabled state [`6369811`](https://github.com/mattogodoy/nametag/commit/6369811f3d61a6402b45b416630224be709353ac)

#### [v0.12.2](https://github.com/mattogodoy/nametag/compare/v0.12.1...v0.12.2)

> 14 January 2026

- Fix incorrect relationship side showing on the user details page [`#11`](https://github.com/mattogodoy/nametag/pull/11)
- 🐛 Fix: Fixed incorrect relationship side showing on the user details page [`11d72c3`](https://github.com/mattogodoy/nametag/commit/11d72c33bbe06f3d601f4cc8b9087dcb093c4bbc)
- 🔧 Chore: release v0.12.2 [`e8ec37c`](https://github.com/mattogodoy/nametag/commit/e8ec37c00452469b945c8b0db8872e34dd8ecb66)

#### [v0.12.1](https://github.com/mattogodoy/nametag/compare/v0.12.0...v0.12.1)

> 13 January 2026

- 🐛 Fix: Make the self-hosted version work without setting the resend API key [`bab3b6e`](https://github.com/mattogodoy/nametag/commit/bab3b6efa1e5e099e74166204d7caae6f3319a8a)
- 🔧 Chore: release v0.12.1 [`b43b1cf`](https://github.com/mattogodoy/nametag/commit/b43b1cf294629834ffe741d1e28027361c159200)
- 🔧 Chore: Added square logo [`6066222`](https://github.com/mattogodoy/nametag/commit/606622246819177de535ae3892d5368ab2a060e5)

#### [v0.12.0](https://github.com/mattogodoy/nametag/compare/v0.11.0...v0.12.0)

> 13 January 2026

- ✨ Feature: Added link to disable reminders directly from the emails. Other fixes related to reminders [`b67c4ed`](https://github.com/mattogodoy/nametag/commit/b67c4ed5354bce31ffdd79358d6a22959947eaf9)
- 🔧 Chore: release v0.12.0 [`5177b45`](https://github.com/mattogodoy/nametag/commit/5177b451c594c203e46aba8b4b7afe782f6160ee)
- 🐛 Fix: Added missing var to the env schema [`e9c442c`](https://github.com/mattogodoy/nametag/commit/e9c442c3ad12bf1d5030662ef93a3f1d587eb3eb)

#### [v0.11.0](https://github.com/mattogodoy/nametag/compare/v0.10.4...v0.11.0)

> 12 January 2026

- ✨ Feature: Added middle name and second last name fields [`59ae3d0`](https://github.com/mattogodoy/nametag/commit/59ae3d0aff3b2ce5ca06f133047bedbf0b6f4059)
- 🔧 Chore: release v0.11.0 [`e08a29a`](https://github.com/mattogodoy/nametag/commit/e08a29a76c7fd5d79c71c60816d137f10f54ed18)
- 🐛 Fix: Disable 1passowrd for autocomplete fields [`dd0d473`](https://github.com/mattogodoy/nametag/commit/dd0d473a6be567d088f14bf46a9cb946f61cb48b)
- Added missing translation key [`656d8b0`](https://github.com/mattogodoy/nametag/commit/656d8b08c90b2cf7ccc90c3ce8899ce813f26c6b)

#### [v0.10.4](https://github.com/mattogodoy/nametag/compare/v0.10.3...v0.10.4)

> 9 January 2026

- 🔧 Chore: release v0.10.4 [`1bbcc82`](https://github.com/mattogodoy/nametag/commit/1bbcc8288cfbfa5c05fab09ef23fce9d0678ec82)
- 🐛 Fix: Roll back prisma installation removal [`6fdb2d5`](https://github.com/mattogodoy/nametag/commit/6fdb2d59f1398122f35fa232d33ca0749a1ea9a8)

#### [v0.10.3](https://github.com/mattogodoy/nametag/compare/v0.10.2...v0.10.3)

> 9 January 2026

- 🔧 Chore: release v0.10.3 [`8334492`](https://github.com/mattogodoy/nametag/commit/83344920c9b6e7167d0125541049ba2303610b4b)
- 🐛 Fix: Added prisma/engines module to build [`2e27822`](https://github.com/mattogodoy/nametag/commit/2e278226b17b49dc6d32953466db660bd97a0544)

#### [v0.10.2](https://github.com/mattogodoy/nametag/compare/v0.10.1...v0.10.2)

> 9 January 2026

- 🐛 Fix: Trying to reduce docker image size and build times [`12e4491`](https://github.com/mattogodoy/nametag/commit/12e4491f688016d5625d877542fd98a627330ef2)
- 🔧 Chore: release v0.10.2 [`26b5f7b`](https://github.com/mattogodoy/nametag/commit/26b5f7b64d7bd4f6160d8ad036f6ac834284f528)

#### [v0.10.1](https://github.com/mattogodoy/nametag/compare/v0.10.0...v0.10.1)

> 9 January 2026

- 🔧 Chore: release v0.10.1 [`da412fb`](https://github.com/mattogodoy/nametag/commit/da412fbf18a05b5cfb39f080a9288fb4fd02dcda)
- 🐛 Fix: Google OAuth button translations [`b189ca7`](https://github.com/mattogodoy/nametag/commit/b189ca747169dd5311a717f6c7b619148aaa3e31)

#### [v0.10.0](https://github.com/mattogodoy/nametag/compare/v0.9.0...v0.10.0)

> 9 January 2026

- 🔧 Chore: release v0.10.0 [`e365d55`](https://github.com/mattogodoy/nametag/commit/e365d55211c6a0165a20cc968c3a778adcf63ca6)
- 🐛 Fix: Replace any type with explicit cookie options type [`074798d`](https://github.com/mattogodoy/nametag/commit/074798d8dcb108a9151cf3f827e56a5abcb2f918)
- ✨ Feature: Enable cross-subdomain language cookie sharing [`f0399c9`](https://github.com/mattogodoy/nametag/commit/f0399c95734aebfaf1f064ae903828b383f38f26)
- Added cross-site cookies for language [`b705b59`](https://github.com/mattogodoy/nametag/commit/b705b593321b8d5608fe68c7838f9e23985ec237)
- 🐛 Fix: Meaningless change to trigger GitHub build [`a1fcf69`](https://github.com/mattogodoy/nametag/commit/a1fcf69c2d47c561fba57553f3740b45b2d414bc)
- 🔧 Chore: Meaningless change to trigger GitHub build [`0d1d892`](https://github.com/mattogodoy/nametag/commit/0d1d892fc2a71ab01c909a0b367179f45c4d2430)

#### [v0.9.0](https://github.com/mattogodoy/nametag/compare/v0.8.0...v0.9.0)

> 9 January 2026

- Added internationalization to the entire app [`#3`](https://github.com/mattogodoy/nametag/pull/3)
- ✨ Feature: Added localization to the app. English and Spanish now supported [`6c26d80`](https://github.com/mattogodoy/nametag/commit/6c26d80fb970cbddd964dc77fa9638aa8fc29bd3)
- 🐛 Fix: Added many missing translations and small fixes [`34d4952`](https://github.com/mattogodoy/nametag/commit/34d4952a23af4c1b0a315bc2567b1848cf57cf6c)
- Added documentation [`3d376ed`](https://github.com/mattogodoy/nametag/commit/3d376edc281ba4494aab5cd7d56b369792f99d25)
- 🐛 Fix: Fix app loading [`0ea9588`](https://github.com/mattogodoy/nametag/commit/0ea95881843a275681a344aac9aa686eb57224ea)
- 🐛 Fix: Some linting errors and warnings [`0875a64`](https://github.com/mattogodoy/nametag/commit/0875a64321b1f4036d3cab4eab26c87e382d6875)
- 🔧 Chore: release v0.9.0 [`4bda013`](https://github.com/mattogodoy/nametag/commit/4bda013e17d9def45d56c913f94c75546c4ccb93)
- 🐛 Fix: Fixed duplicate ImportData interface [`161d351`](https://github.com/mattogodoy/nametag/commit/161d3516c125c27aad5c2fb131217bb4aeb07fac)
- 🔧 Chore: Change icon [`0f57d76`](https://github.com/mattogodoy/nametag/commit/0f57d7640a428cddfaa0d080bd06c3bd26d6f1fd)

#### [v0.8.0](https://github.com/mattogodoy/nametag/compare/v0.7.1...v0.8.0)

> 9 January 2026

- ✨ Feature: Ability to select which groups to import [`af6a6b0`](https://github.com/mattogodoy/nametag/commit/af6a6b084378afaa9faa19e691fea7b8a83f28be)
- 🐛 Fix: Defined types and removed unused variables [`aecc4ee`](https://github.com/mattogodoy/nametag/commit/aecc4eeee4b5ea1e62084ff9129358a9a12835a9)
- 🔧 Chore: release v0.8.0 [`7fd7b61`](https://github.com/mattogodoy/nametag/commit/7fd7b617b7185e93f106cde23336eacf60b7ee3a)
- 🔧 Chore: Type declaration [`1a5def1`](https://github.com/mattogodoy/nametag/commit/1a5def1c94d534973ad02e0d96abe436832ed1f3)

#### [v0.7.1](https://github.com/mattogodoy/nametag/compare/v0.7.0...v0.7.1)

> 9 January 2026

- 🐛 Fix: Improved colors for warning messages [`59bfccf`](https://github.com/mattogodoy/nametag/commit/59bfccf863588d17fe6173278dca5575bed3c758)
- 🔧 Chore: release v0.7.1 [`3753827`](https://github.com/mattogodoy/nametag/commit/37538277c14b4acbaba34b21df112a8a9b2c7b82)
- 🔧 Chore: Updated README screenshots after redesign [`acf736b`](https://github.com/mattogodoy/nametag/commit/acf736b4fcc3f52b252581c79f6e1c53c48dd856)
- 🐛 Fix: Make dashboard icons consistent [`7978140`](https://github.com/mattogodoy/nametag/commit/79781408fc75ecb12359e35c256e5fad060bef2d)

#### [v0.7.0](https://github.com/mattogodoy/nametag/compare/v0.6.0...v0.7.0)

> 8 January 2026

- Redesign UI color palette [`#2`](https://github.com/mattogodoy/nametag/pull/2)
- ✨ Feature: New design. Dark theme mostly done. Light theme comes next [`f057353`](https://github.com/mattogodoy/nametag/commit/f057353896d3672d093a28c28dae272fdef099be)
- Initial changes. Not finished, but enough to see how it looks [`0cd5c5b`](https://github.com/mattogodoy/nametag/commit/0cd5c5b59ffb410052887ef3c82740f3e6e64376)
- Rebranded from NameTag to Nametag [`a9dc142`](https://github.com/mattogodoy/nametag/commit/a9dc1422651f0552d7059b2d3c3b099ac8df328c)
- Cool Contrast Blue [`0d7681e`](https://github.com/mattogodoy/nametag/commit/0d7681e1e5b7b0133b2b84c58bd13d5845687866)
- Playful Modern [`a5e0802`](https://github.com/mattogodoy/nametag/commit/a5e0802b80e557e97c7eeff0efb4bc62f91c8ee0)
- Testing Modern Minimal Red [`8148210`](https://github.com/mattogodoy/nametag/commit/814821095fdc0021f16d82a8a75fc3b568d4b3e8)
- Monochrome [`df7ab18`](https://github.com/mattogodoy/nametag/commit/df7ab18cb149d92532aa99d04a84419ddd167dd6)
- Warm Professional [`4672659`](https://github.com/mattogodoy/nametag/commit/46726590ba160dadd60b05d3bb0718f1b3c2d233)
- 🔧 Chore: release v0.7.0 [`7ed9a5d`](https://github.com/mattogodoy/nametag/commit/7ed9a5dd9e3664587243daa27d74cd1cc48b2674)
- 🐛 Fix: Fixed tests after redesign [`0d0f899`](https://github.com/mattogodoy/nametag/commit/0d0f89975f3580d4cce25dbdc467e8d358594145)
- 🔧 Chore: Some theme improvements on the network graph [`cd541a2`](https://github.com/mattogodoy/nametag/commit/cd541a281a2c25e10b9d5bf6cbe14758fa7d9f6e)
- 🔧 Chore: Increased the arrow head a bit [`ce480f0`](https://github.com/mattogodoy/nametag/commit/ce480f0018a56b5dc5812f07c99b437cd30abbe5)
- 🔧 Chore: Updated .gitignore [`6e0cb84`](https://github.com/mattogodoy/nametag/commit/6e0cb84ae0fcae7f3c8338361c2e649b68106f7a)
- 🐛 Fix: Fix build [`f45d1b4`](https://github.com/mattogodoy/nametag/commit/f45d1b4ffaf6d69510727736e46b01836042d519)

#### [v0.6.0](https://github.com/mattogodoy/nametag/compare/v0.5.0...v0.6.0)

> 6 January 2026

- ✨ Feature: Allows for adding people during group creation [`ee1be0c`](https://github.com/mattogodoy/nametag/commit/ee1be0c8c725487b27dd84577572588c287620db)
- ✨ Feature: Allow filtering graph by multiple groups [`73fe3e0`](https://github.com/mattogodoy/nametag/commit/73fe3e00f2e4eeadbf8f6b8e28750ddd8917930d)
- 🐛 Fix: Improved navigation by adding creation shortcuts [`c755932`](https://github.com/mattogodoy/nametag/commit/c755932f08a256912a469e0b8bee1065ab7f7cfc)
- 🔧 Chore: Remove stats from dashboard [`0c08576`](https://github.com/mattogodoy/nametag/commit/0c085764c4e7aa1f36747a8ae1a6b0f8a2324a46)
- 🔧 Chore: Move upcoming events to the top [`905f63d`](https://github.com/mattogodoy/nametag/commit/905f63d031fe3057bc259e13ff41905d59d0c966)
- 🔧 Chore: Add visual cues for group creation during person creation [`8c7d603`](https://github.com/mattogodoy/nametag/commit/8c7d6035007822b24318168d402bdd94ed8b244c)
- 🔧 Chore: Added tooltip with information [`69f16ef`](https://github.com/mattogodoy/nametag/commit/69f16ef5981b63c05619084edc017e1c97ef559d)
- 🐛 Fix: Improvements for the pill input component [`bd40a91`](https://github.com/mattogodoy/nametag/commit/bd40a919a990185dd6c3324dca50f5d6cf2f9985)
- 🔧 Chore: release v0.6.0 [`7cabcb1`](https://github.com/mattogodoy/nametag/commit/7cabcb1cb6b8aba4685801e55fad2644468e5d9d)
- 🐛 Fix: Limit GitHub release notes to current version only [`eab6c6f`](https://github.com/mattogodoy/nametag/commit/eab6c6f383785ae58b34c3ebd1a26c1fb5baaac3)
- 🐛 Fix: Fixed failing tests [`190818f`](https://github.com/mattogodoy/nametag/commit/190818f6f07e91d28a86ed9d4371f321f3a3ad56)
- 🐛 Fix: Fix some linting issues [`048f330`](https://github.com/mattogodoy/nametag/commit/048f330b4a24f4e232d032386cb064c2cecbcda8)

#### [v0.5.0](https://github.com/mattogodoy/nametag/compare/v0.4.0...v0.5.0)

> 6 January 2026

- 🐛 Fix: Imprived network graph [`df2859f`](https://github.com/mattogodoy/nametag/commit/df2859fdc4e4da821ddd286508ccbbef012ce574)
- ✨ Feature: Added re-center button for network graphs [`a665ef2`](https://github.com/mattogodoy/nametag/commit/a665ef208a471ae398cceb9e50079f222d5e62bd)
- 🐛 Fix: Fixed relationship inconsistencies in the dashboard graph [`d3cfb47`](https://github.com/mattogodoy/nametag/commit/d3cfb47ef091caf98d88785eccd9621aa9ae445c)
- 🔧 Chore: Improve readability on billing prices [`151446f`](https://github.com/mattogodoy/nametag/commit/151446f6466c3b3f7c73b4f716ce38f0b70ff499)
- 🔧 Chore: release v0.5.0 [`8bb1e12`](https://github.com/mattogodoy/nametag/commit/8bb1e12bc90193dd8d3e0c7a230b63600cfb9d52)

#### [v0.4.0](https://github.com/mattogodoy/nametag/compare/v0.3.0...v0.4.0)

> 6 January 2026

- ✨ Feature: Added an option to delete people too when deleting groups [`0f52a8d`](https://github.com/mattogodoy/nametag/commit/0f52a8d9d792ed9c161c30e77d76e7ead831aa1c)
- 🐛 Fix: Fix orphan detection. It broke after implementing soft-delete [`c6e02e6`](https://github.com/mattogodoy/nametag/commit/c6e02e67703a7ad58d4840f81ea5f1af58973f43)
- 🐛 Fix: Don't allow data export when there's no data [`3734633`](https://github.com/mattogodoy/nametag/commit/3734633c63346fbecb762b865ddd987196be9352)
- 🔧 Chore: release v0.4.0 [`2dd18a9`](https://github.com/mattogodoy/nametag/commit/2dd18a9d4c07fd93587cc427f3693e001f205968)
- 🐛 Fix: Minor visual improvements [`5e7f155`](https://github.com/mattogodoy/nametag/commit/5e7f1550f3f01aee441ecb75b32d530bf5337d32)

#### [v0.3.0](https://github.com/mattogodoy/nametag/compare/v0.2.2...v0.3.0)

> 6 January 2026

- 🔧 Chore: release v0.3.0 [`eea1fc6`](https://github.com/mattogodoy/nametag/commit/eea1fc6d7e331c27a14a196c02b0fcc382c76d01)
- Improved setings navigation menu [`29b7751`](https://github.com/mattogodoy/nametag/commit/29b77515144b5f48255a5fd1cfcfdbfedd057743)
- ✨ Feature: Improved setings navigation menu [`5634396`](https://github.com/mattogodoy/nametag/commit/5634396024426cfa9037fe8ae2acd05c08b1bbdc)
- 🔧 Chore: Merge Github Actions Workflows into one [`7573553`](https://github.com/mattogodoy/nametag/commit/75735535863bf6643b29c89bf2ccf2842a81b6b7)

#### [v0.2.2](https://github.com/mattogodoy/nametag/compare/v0.2.1...v0.2.2)

> 6 January 2026

- 🐛 Fix: Improve menu on mobile [`23603d2`](https://github.com/mattogodoy/nametag/commit/23603d22ba6f3d9bfbdbf7b6f3c0846cd6930995)
- 🔧 Chore: release v0.2.2 [`53550f8`](https://github.com/mattogodoy/nametag/commit/53550f8b4dd6463ac59a58c0de01b79d6b839a23)
- 🐛 Fix: Prevent race condition between release and Docker build workflows [`0aeae76`](https://github.com/mattogodoy/nametag/commit/0aeae764e668020fdc410eeebcad019ce8b1a969)
- 🔧 Chore: trigger Docker rebuild for v0.2.1 [`f45ab5a`](https://github.com/mattogodoy/nametag/commit/f45ab5ac9837bfff26447ab602febc5fd038875d)

#### [v0.2.1](https://github.com/mattogodoy/nametag/compare/v0.2.0...v0.2.1)

> 5 January 2026

- 🐛 Fix: Enforce tier limits on imports [`6429c59`](https://github.com/mattogodoy/nametag/commit/6429c593b6d6550e2279e386e05fda4561e6b56c)
- 🐛 Fix: Fixed error when selecting days for remider periods [`8ec7328`](https://github.com/mattogodoy/nametag/commit/8ec7328e75c5e8f5552e33d883ee54acbc4e3eba)
- 🔧 Chore: release v0.2.1 [`2baaf79`](https://github.com/mattogodoy/nametag/commit/2baaf7914ce6be6606c577c8cee1b5a0c6fd9ed2)

#### [v0.2.0](https://github.com/mattogodoy/nametag/compare/v0.1.4...v0.2.0)

> 4 January 2026

- Add Google OAuth for registration and login [`#1`](https://github.com/mattogodoy/nametag/pull/1)
- ✨ Feature: Added Google OAuth for registration and login [`198871f`](https://github.com/mattogodoy/nametag/commit/198871fe8b8fb510bb0eda44c9f53a97667c1451)
- 🔧 Chore: Remove double colons from changelog format [`3723e78`](https://github.com/mattogodoy/nametag/commit/3723e7851da5371170e99c363efd5c5e72b42be0)
- 🔧 Chore: release v0.2.0 [`635277c`](https://github.com/mattogodoy/nametag/commit/635277cea61a1e4dbc6f23b80adfc1012b5fff11)

#### [v0.1.4](https://github.com/mattogodoy/nametag/compare/v0.1.3...v0.1.4)

> 2 January 2026

- 🐛 Fix: Removed email account verification for self-hosted mode [`18e88b5`](https://github.com/mattogodoy/nametag/commit/18e88b56675b9b6f8ea71d8dfa7105a38944c022)
- 🔧 Chore: release v0.1.4 [`1bf367b`](https://github.com/mattogodoy/nametag/commit/1bf367b593a0ccbd85a2b50deada0f7c93cb39f0)

#### [v0.1.3](https://github.com/mattogodoy/nametag/compare/v0.1.2...v0.1.3)

> 2 January 2026

- 🔧 Chore: Added Support Development link [`7ba4393`](https://github.com/mattogodoy/nametag/commit/7ba43934a9fb3f7142260bf1ad75ec9dc3e32a2d)
- 🔧 Chore: release v0.1.3 [`8614287`](https://github.com/mattogodoy/nametag/commit/86142870aea22053d0357c0788ff1ceb4faa7226)
- 🐛 Fix: Fixed relationship use count [`95419e7`](https://github.com/mattogodoy/nametag/commit/95419e7d7d8a1fc9ffe6e14d7941bcd0ac1a78b4)

#### [v0.1.2](https://github.com/mattogodoy/nametag/compare/v0.1.1...v0.1.2)

> 2 January 2026

- 🐛 Fix: Re-enabled tests un release process. [`85080d6`](https://github.com/mattogodoy/nametag/commit/85080d67cbecfd467761220f6db257004fdf6347)
- 🔧 Chore: release v0.1.2 [`f46937a`](https://github.com/mattogodoy/nametag/commit/f46937a6c6850955c067b1e3ae4af92e105321c8)

#### v0.1.1

> 2 January 2026

- Initial commit [`879e55f`](https://github.com/mattogodoy/nametag/commit/879e55fed445a7ef9acfa580e15421e46f963b72)
- 🔧 Chore: release v0.1.1 [`32b8c63`](https://github.com/mattogodoy/nametag/commit/32b8c63ace42f7a59c26b07ad3d51a20d4839a12)
- 🐛 Fix: Corrections for the release process [`74cadaf`](https://github.com/mattogodoy/nametag/commit/74cadaf8d699f5498380868d75fb7a5cef477127)
- 🐛 Fix: Corrections for the release process [`20baed1`](https://github.com/mattogodoy/nametag/commit/20baed1c5a7c9fe460c81378ba24c39dd9564889)
- 🐛 Fix: Corrections for the release process [`1b9304e`](https://github.com/mattogodoy/nametag/commit/1b9304e0af403ff7dd4468b03c89b07f866f9f00)
- 🐛 Fix: Corrections for the release process [`a9dc9f3`](https://github.com/mattogodoy/nametag/commit/a9dc9f3e0b13f2de4555a160e8d1ae726f92dbd4)
- 🐛 Fix: fixed linting errors [`0a0af6a`](https://github.com/mattogodoy/nametag/commit/0a0af6aec584abf08bfa3a5cfd6de3e29e6caedd)
- 🐛 Fix: disable tests and linting for initial release [`3b4c13c`](https://github.com/mattogodoy/nametag/commit/3b4c13c55fd1a07813b41e1fdd669de34862f0d4)
- 🐛 Fix: add type annotation to fix build error [`cb6ff0a`](https://github.com/mattogodoy/nametag/commit/cb6ff0a9e052b898440312728bc32fecc974ef31)
- 🐛 Fix: add type annotation to fix build error [`c6fada4`](https://github.com/mattogodoy/nametag/commit/c6fada41aac0c133f874f429fedd0ab2a4fabcfe)
