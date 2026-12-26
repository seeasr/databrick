Create Full Script
GitHub Actions Workflow

The workflow runs create_full.sh automatically whenever changes are pushed to the main branch.

It can also be triggered manually from the GitHub Actions tab.

Workflow Configuration

Create the following file:

.github/workflows/run.yml

yaml
name: Run Create Full Script

on:
  push:
    branches:
      - main
  workflow_dispatch:

jobs:
  run-script:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Run create_full.sh
        run: |
          bash create_full.sh

Execution Methods
Automatic: Runs whenever changes are pushed to main.
Manual: Open GitHub Actions and select Run workflow.
Requirements
create_full.sh must exist in the root directory of the repository.
GitHub Actions must be enabled.
The workflow file must be located inside .github/workflows/.
