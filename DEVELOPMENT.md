# Tarn development strategy

Tarn is one product with a shared identity, roadmap and repository, but independent platform implementations and release cycles. Aim for feature parity where it is technically practical, not identical internals or simultaneous releases.

For repository layout, build commands, signing, release tags and compatibility gates, see [Multiplatform development and release policy](docs/multiplatform.md). That document governs technical release requirements; this guide governs development priorities and workflow.

## Platform priorities

| Platform | Role | Development focus |
| --- | --- | --- |
| Android TV / Google TV / Fire TV | Flagship | Reference implementation for new TV and playback features; validate on real devices, including Fire TV. |
| Windows desktop | Secondary client | Bring proven features across with appropriate mouse, keyboard and desktop UX. |
| LG webOS | Developing client | Prioritise reliable core playback, navigation, profiles and feature parity before experiments. |
| Roku | Planned | Investigate feasibility and platform limitations without blocking existing clients. |

Source lives in `platforms/android/`, `platforms/desktop/` and `platforms/webos/`. Common assets belong in `shared/`. Do not assume a shared playback or application runtime exists.

## Feature development lifecycle

1. **Define the feature once.** Describe the user problem, desired behaviour, edge cases, acceptance criteria, supported platforms and dependencies.
2. **Choose a lead platform.** Default to Android for TV and playback features. Use the most relevant platform for desktop-only or platform-specific functionality.
3. **Implement and test.** Work in a short-lived branch, add regression coverage and validate the interaction on the target device. Use preview builds when appropriate.
4. **Refine and merge.** Review the implementation, resolve regressions and merge to `main` once the relevant checks pass.
5. **Port to other platforms.** Open or continue individual implementation tasks once the behaviour is proven. Ports may proceed in parallel when their dependencies and available development capacity allow.
6. **Close the loop.** Update documentation and the roadmap for each platform independently. Record any unsupported behaviour, technical limitations or deferred ports.

A feature being complete on Android does not mean it is complete across Tarn. Conversely, an incomplete port must not block a safe release for another platform.

## Choosing the development strategy

| Feature or change | Approach |
| --- | --- |
| Thumbnail scrubbing | Android first, then desktop and webOS where supported. |
| Next-episode autoplay and still-watching prompts | Android first; share behavioural requirements. |
| Subtitle repair and playback performance | Platform-specific implementations and tests. |
| Installer, updater and native integrations | Platform-specific. |
| Tarn Cloud, authentication and synchronisation | Design contracts across all clients first; implement and roll out incrementally. |
| Branding, terminology and design language | Coordinate across all clients and the website. |
| Security and privacy fixes | Prioritise all affected platforms according to severity; do not wait for ordinary feature ports. |

For shared infrastructure such as the planned Tarn Cloud, agree on API contracts, data models, authentication, privacy requirements, migrations and backwards compatibility before client work starts. Coordinate rollout where interoperability requires it. Do not assume cloud infrastructure already exists.

## Repository and issue management

- Keep `main` as the canonical source tree; use short-lived feature and fix branches rather than permanent platform branches.
- Follow the existing branch naming convention, for example `feature/android-thumbnail-scrubbing`, `feature/desktop-thumbnail-scrubbing`, `feature/webos-thumbnail-scrubbing` and `feature/shared-tarn-cloud`.
- Use a parent GitHub issue for cross-platform features and linked tasks for each applicable client. Record the lead platform, scope, dependencies and acceptance criteria.
- Prefer small, focused pull requests. Avoid unrelated platform changes in the same PR unless the change is genuinely shared or requires coordinated compatibility.
- Run the affected platform's checks for isolated changes. Run all relevant clients' checks when modifying shared assets, build infrastructure or cross-platform contracts.
- Preserve existing production application IDs, signing identities, update compatibility and user data.
- Check the current `main` branch, relevant open PRs and issues before starting work; do not duplicate or overwrite ongoing changes.

## Releases

Each platform owns its semantic version, stable and preview channels, release notes and release readiness. Follow the exact platform tag and asset conventions in [docs/multiplatform.md](docs/multiplatform.md), including the Android legacy updater compatibility gate until it is explicitly retired.

A platform may release as soon as it is independently ready. Do not artificially synchronise version numbers or publish a release merely because a PR merged. Preview releases must be marked as prereleases. Stable releases require the relevant signing, packaging, testing and distribution checks, including physical-device validation where required.

Never publish debug-signed Android APKs as production updates, bypass established signing requirements, or expose signing credentials.

## Public roadmap and feature parity

Maintain one public roadmap for Tarn, with separate platform status for each feature. The intended website location is `/roadmap`. GitHub issues should be the source of truth for development progress; automate the website projection where practical.

Use clear statuses such as:

- Planned
- In development
- Available in preview
- Available in stable
- Not supported / not applicable

Mark a feature available only when the corresponding platform release actually includes it. Keep preview and stable availability distinct. Record platform-specific limitations rather than promising full parity regardless of technical feasibility. Avoid speculative release dates and do not expose private security reports, credentials or personal information through the public roadmap.

## Initial development capacity

As a flexible starting point, prioritise approximately 40% Android / Fire TV, 25% desktop, 20% webOS and 15% shared infrastructure and website. These are guidance, not quotas. Rebalance around critical fixes, release readiness, user feedback and client maturity. Roku remains an exploration track until existing clients are sufficiently stable.

## Definition of done

Before closing a platform implementation task:

- Acceptance criteria and platform-appropriate interaction are satisfied.
- Relevant automated tests and build checks pass.
- Device-specific behaviour is tested where needed; unverified physical-device checks are explicitly recorded.
- Playback, profiles, persistence and update compatibility are not regressed by the change.
- Documentation and roadmap status reflect the actual implementation and release channel.
- Outstanding ports, limitations and follow-up tasks remain visible.

## Development principle

One product. One repository. One design language. One public roadmap. Independent implementations and releases. Eventual feature parity wherever feasible.

Develop once as a product concept, prove it on the right platform, then adapt it deliberately for the others.
