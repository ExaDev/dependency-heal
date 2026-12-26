## [1.1.1](https://github.com/ExaDev/dependency-heal/compare/v1.1.0...v1.1.1) (2026-12-26)

### Bug Fixes

- keep waiting on a pull request when a check-runs read fails ([6b7bf9f](https://github.com/ExaDev/dependency-heal/commit/6b7bf9fe38268f7b7b8f2888586ba201381fc269))

## [1.1.0](https://github.com/ExaDev/dependency-heal/compare/v1.0.11...v1.1.0) (2026-12-23)

### Features

- let a caller choose the runner label ([1841fac](https://github.com/ExaDev/dependency-heal/commit/1841fac3eb4f9d16fab4c18143174c2b200c6562))

## [1.0.11](https://github.com/ExaDev/dependency-heal/compare/v1.0.10...v1.0.11) (2026-10-31)

### Continuous Integration

- push the release over SSH with a deploy key ([9150f52](https://github.com/ExaDev/dependency-heal/commit/9150f5204f9a05b060bc40b5e57f4c9f767780c0))

## [1.0.10](https://github.com/ExaDev/dependency-heal/compare/v1.0.9...v1.0.10) (2026-10-29)

### Documentation

- add the standard badge row to the README ([f781ac7](https://github.com/ExaDev/dependency-heal/commit/f781ac792b8e8bce19c18a3a34b1e0d07933a9f3))

## [1.0.9](https://github.com/ExaDev/dependency-heal/compare/v1.0.8...v1.0.9) (2026-10-29)

### Bug Fixes

- list every commit type in the release notes ([7d3e4ea](https://github.com/ExaDev/dependency-heal/commit/7d3e4ea49ef9a012ffecd26c2eff3751afb0f5cb))

### Documentation

- list the commits behind each release that had an empty changelog entry ([8c6775b](https://github.com/ExaDev/dependency-heal/commit/8c6775b2cde9e3e0248801bff81eec8b969aca3e))

## [1.0.8](https://github.com/ExaDev/dependency-heal/compare/v1.0.7...v1.0.8) (2026-10-06)

### Chores

- disable turbo agentGuidance, which replaces the AGENTS.md symlink with a regular file ([486b70a](https://github.com/ExaDev/dependency-heal/commit/486b70a75f8bb7dbe8de32a17e18534a2a941500))
- upgrade turbo to 2.11.5 and disable agentGuidance ([5e9fca0](https://github.com/ExaDev/dependency-heal/commit/5e9fca0823ae2f61dbf93cb401956d5bea9a23c1))

## [1.0.7](https://github.com/ExaDev/dependency-heal/compare/v1.0.6...v1.0.7) (2026-09-28)

### Bug Fixes

- gh pr list has no --arg flag, so close-then-create never ran ([e3b2bd7](https://github.com/ExaDev/dependency-heal/commit/e3b2bd78a36374eed78769a65b897c00e91c919e))

## [1.0.6](https://github.com/ExaDev/dependency-heal/compare/v1.0.5...v1.0.6) (2026-09-28)

### Bug Fixes

- replace the per-package concurrency group with a real git-ref mutex ([9e9d4cf](https://github.com/ExaDev/dependency-heal/commit/9e9d4cf04ae993e5a203680b795c4125012418e0)), closes [ExaDev/dependency-heal#15](https://github.com/ExaDev/dependency-heal/issues/15)

## [1.0.5](https://github.com/ExaDev/dependency-heal/compare/v1.0.4...v1.0.5) (2026-09-20)

### Bug Fixes

- **workflow:** retry the bump install while a fresh release reaches the registry ([bb9aee6](https://github.com/ExaDev/dependency-heal/commit/bb9aee6577ef78d78e1f3f7825fbdba96d7bb090))

## [1.0.4](https://github.com/ExaDev/dependency-heal/compare/v1.0.3...v1.0.4) (2026-09-09)

### Bug Fixes

- close a superseding or superseded sibling PR before regenerating ([4fe2211](https://github.com/ExaDev/dependency-heal/commit/4fe2211df6ca561f02744782e21b6a1bc42c3cc2)), closes [#1926](https://github.com/ExaDev/dependency-heal/issues/1926) [#1927](https://github.com/ExaDev/dependency-heal/issues/1927)

## [1.0.3](https://github.com/ExaDev/dependency-heal/compare/v1.0.2...v1.0.3) (2026-09-08)

### Bug Fixes

- serialize bump-and-open-pr per package to close a burst-supersede race ([5834e53](https://github.com/ExaDev/dependency-heal/commit/5834e53fff85c68741420ca1e1bad33a7aafdc9f))

## [1.0.2](https://github.com/ExaDev/dependency-heal/compare/v1.0.1...v1.0.2) (2026-09-07)

### Bug Fixes

- pass matrix branch/PR values through env, not inline run: interpolation ([f875cbe](https://github.com/ExaDev/dependency-heal/commit/f875cbeb351d0fb85d8681b5f721c8ba6ae49f34))
- stop serializing stranded-PR healing behind each other's CI wait ([076b98c](https://github.com/ExaDev/dependency-heal/commit/076b98c9f98076dd97a1b35676a666b0cb2d42fe))

## [1.0.1](https://github.com/ExaDev/dependency-heal/compare/v1.0.0...v1.0.1) (2026-09-07)

### Bug Fixes

- stop stranding sibling-update PRs on non-required checks, stale duplicates, and merge commits ([3b81d5d](https://github.com/ExaDev/dependency-heal/commit/3b81d5d46a8464b761592f293df8b09776245c9d))

## 1.0.0 (2026-09-04)

### Bug Fixes

- **ci:** scope actionlint's -ignore to one known false positive, give npm ci more timeout headroom ([c4bf8f8](https://github.com/ExaDev/dependency-heal/commit/c4bf8f8ddbb96642ee99852eb767220b2095fa65))
- restore packageManager field, exclude turbo's own cache from lint ([2df7fa6](https://github.com/ExaDev/dependency-heal/commit/2df7fa671a66f3df782e4b3338658341bc32fbbf))

### Features

- scaffold reusable sibling-dependency-update workflow ([a6c6f22](https://github.com/ExaDev/dependency-heal/commit/a6c6f2222791eb1810f2226e78af27ceb4b714e0))
