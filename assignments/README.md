# EBD assignments · Winter 2026

These folders are independent of the rental app. Use Node.js 24 LTS and run the commands below from the root of the ebd-assignments branch. Neither MongoDB nor an .env file is required for these exercises.

## Assignment 1

Run the quest solution and compare the four lines with [the generated question](assignment1/assignment/question.md).

```sh
node assignments/assignment1/assignment/solution.js
```

The [course template](https://github.com/ng-giu/ebd-w26-assignment1) contains the original setup instructions. The generated question and the solution have separate commits on this branch.

## Assignments 2 and 3

Use the [workbook](workbook) to run the exercises and checkpoints. Its [course template](https://github.com/ng-giu/ebd-w26-workbook) provides the lessons, generators and tests. The generators identify the GitHub owner from the origin remote. Run these commands in a Git clone owned by OmarAlfeky.

```sh
cd assignments/workbook
npm ci
npm test
```

For just one module, use `npm test 04`. For the two checkpoints, use `npm test a` or `npm test b`. The personalized specifications are [Checkpoint A](workbook/checkpoint-a/spec.md) and [Checkpoint B](workbook/checkpoint-b/spec.md).

### Browser previews

From assignments/workbook, run `node ../preview.cjs`. Open the printed local URL and choose a page. For Checkpoint B, check that the filter reduces twelve products to four stationery items and that Show all restores the list. Stop the server with Ctrl+C.

The preview serves the pages over HTTP. For module 11 only, it adds type="module" to the script tag in the served HTML so the browser can read the required exports. The supplied HTML on disk stays unchanged.

## Course submission

This is a combined branch in a lab repository. The course describes two separate repositories created from templates, a VS Code Source Control commit for the generated question, and workbook activity on at least six actual calendar days. A branch with all solutions uploaded on one day does not fulfill those workflow requirements on its own. Confirm the submission format with the course staff.
