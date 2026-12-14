
## Intalling
Run `npm i kf-easy-helpers --save`  to install in your project.


import { KfEasyHelpersModule } from 'kf-easy-helpers'

@NgModule({
    declarations: [
        AppComponent,
    ],
    imports: [
        KfEasyHelpersModule 
    ],
    providers: [
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }

## Services only: `kf-easy-helpers/core`

Since 17.1.0 the services and configuration (`HelperService`, `RequestService`,
`ModelRest`, `KfAclService`, `KfAclGuardService`, `KF_ENV`) are also available
from the `kf-easy-helpers/core` entry point, which has no components and no
Angular Material.

Use it in code that runs at app startup (root module, guards, interceptors,
root services) so the library components and Angular Material are only loaded
by the lazy modules that use them:

```typescript
import { provideKfEasyHelpers, KfAclService } from 'kf-easy-helpers/core';

@NgModule({
    providers: [provideKfEasyHelpers(environment.fkrest)], // instead of KfEasyHelpersModule.forRoot(...)
})
export class AppModule { }
```

Imports from `kf-easy-helpers` keep working: it re-exports everything from `kf-easy-helpers/core`.
