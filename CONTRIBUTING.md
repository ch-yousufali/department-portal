# Contributing

1. Choose an [open issue](https://github.com/ch-yousufali/department-portal/issues). Comment with your intended scope so other contributors can coordinate.
2. Fork the repository and branch from the latest `main`. Follow the [setup guide](README.md) for the part you are changing.
3. Keep the change focused. Include tests for new behavior and document any API or configuration changes.
4. Open a pull request against `main`. Link the issue with `Closes #123`, explain how you verified it and list any remaining work.

## Checks

- In `app/frontend`, run `npm run build` and `npm test` with Chrome installed. Include mobile and desktop screenshots for visual changes.
- In `app/backend`, verify `GET /health` and the affected routes against a disposable database. Include the test command, expected responses and a denied-access case for permission changes. Use fake email and push transports.
- Review the [faculty and student requirements](PRD.md) for role and audience rules. Keep sample records fictional. Never include credentials, private contact details, database files or real class lists in commits, screenshots or issue descriptions.
