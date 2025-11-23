# NgTrainingTodo

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.2.16.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

---
## Additional setup notes (added by assistant)

**SLDS / Styling**
This project includes responsive SCSS but does not bundle the Salesforce Lightning Design System (SLDS) automatically (no external network access during auto-fix).
To add SLDS, run in your environment:
```
npm install @salesforce-ux/design-system --save
```
Then add in `angular.json` under `styles` or in `src/styles.scss`:
```scss
@import "~@salesforce-ux/design-system/assets/styles/salesforce-lightning-design-system.min.css";
```

**JSON backend (db.json)**
The project includes `src/db.json` as a mock database. To run it locally:
```
npm install -g json-server   # or add json-server to devDependencies
json-server --watch src/db.json --port 3000
```
This will expose `/tasks` endpoints used by `TaskService`.

**GitLab repo naming**
Create a GitLab repo named `ng-training-todo` or `ng-training-assignment-<n>` as required by the assessment and push your commits there.

**Running tests**
- Angular/Karma/Jasmine tests: `npm test` (if configured)
- Mocha tests: `npm run test:mocha` (script added below)

**Scripts added to package.json by assistant** (you still need to run `npm install` in your environment):
- `start:json-server` — run the mock backend
- `test:mocha` — run mocha tests (uses ts-node)
- `prepare` — placeholder to build/prepare local assets

These edits are suggestions and scaffolding — run `npm install` locally to restore dependencies and then run the commands above.
