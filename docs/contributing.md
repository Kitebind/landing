# Contributing

Kitebind is developed in one main repository and published to the public repositories automatically. Issues and pull
requests are welcome on any of them: they are applied upstream and published back, so a pull request is closed rather
than merged once its change is in.

- **Bugs:** what you did, what happened, and what you expected. Include `kite version` and how you installed the
  console.
- **Pull requests:** keep them focused, add a test for new behaviour, and run the tests of the part you changed
  (`cargo test` for the agent and installer, `npm test` or the suites in `test/` for the server).
- **Templates:** open a pull request on [Kitebind/templates](https://github.com/Kitebind/templates): add
  `blueprints/<id>/` with a `docker-compose.yml`, a `template.toml` and a `meta.json`. Templates added to
  [Dokploy/templates](https://github.com/Dokploy/templates) reach Kitebind too, within a day.

By contributing you agree that your contribution is licensed under the Kitebind License 1.0.
