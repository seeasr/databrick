name: Run Draft Script

on: push: branches: - main

workflow_dispatch:

jobs: run-script: runs-on: ubuntu-latest

steps:
  - name: Checkout main
    uses: actions/checkout@v4
    with:
      ref: main

  - name: Run Draft.sh
    run: |
      bash Draft.sh
