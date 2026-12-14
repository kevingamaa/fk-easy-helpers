import { NgModule, ModuleWithProviders } from "@angular/core";
import { KfEasyHelpersComponent } from "./kf-easy-helpers.component";
import { StatusComponent } from "./status/status.component";
import { CommonModule } from "@angular/common";
import { FilterComponent } from "./filter/filter.component";
import { ControllerComponent } from "./controller/controller.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { LoadingComponent } from "./loading/loading.component";
import { MaterialModule } from "./material/material.module";
import { HelperService, KF_ENV, KfEnvType } from "kf-easy-helpers/core";
import { KfAclComponent } from "./kf-acl/kf-acl.component";

const exports = [
  KfEasyHelpersComponent,
  StatusComponent,
  FilterComponent,
  ControllerComponent,
  LoadingComponent,
  KfAclComponent,
];

@NgModule({
  declarations: [...exports],
  imports: [CommonModule, MaterialModule, FormsModule, ReactiveFormsModule],
  exports: [...exports],
})
export class KfEasyHelpersModule {
  static forRoot(env?: KfEnvType): ModuleWithProviders<KfEasyHelpersModule> {
    return {
      ngModule: KfEasyHelpersModule,
      providers: [
        HelperService,
        {
          provide: KF_ENV, // you can also use InjectionToken
          useValue: env,
        },
      ],
    };
  }
}
