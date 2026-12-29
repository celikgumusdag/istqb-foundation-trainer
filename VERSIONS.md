# Versions

| Version | What changed | Code |
| :---: | :--- | :---: |
| **1.1.0** | Add a Support section with a sponsor button | [compare](https://github.com/celikgumusdag/istqb-foundation-trainer/compare/5b58196...163452a) |
| **1.0.5** | Add FUNDING.yml | [compare](https://github.com/celikgumusdag/istqb-foundation-trainer/compare/bb65b1e...8f77f82) |
| **1.0.4** | Check the official ISTQB page once a month and open an issue when it changed | [compare](https://github.com/celikgumusdag/istqb-foundation-trainer/compare/0471b2e...58826f9) |
| **1.0.3** | Load the CI and Deploy badges from inside the repository | [compare](https://github.com/celikgumusdag/istqb-foundation-trainer/compare/5228d79...b33c693) |
| **1.0.2** | Add a disclaimer to the README | [compare](https://github.com/celikgumusdag/istqb-foundation-trainer/compare/74490a7...97644fb) |
| **1.0.1** | Publish the release when a failed deployment is run again | [compare](https://github.com/celikgumusdag/istqb-foundation-trainer/compare/c70a79c...4d06673) |
| **1.0.0** | First release | [code](https://github.com/celikgumusdag/istqb-foundation-trainer/tree/0e90854) |

`package.json` holds the version, and the badge in the README reads it from there. You do not have to do anything for a new version:

- Every deployment raises the last number by one and adds a row to this table from the commit messages. It does so in a commit of its own, so run `git pull` before your next push.
- For a bigger step, run `npm version minor --no-git-tag-version` (or `major`) and commit it. The deployment then keeps that number.
