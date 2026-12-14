import { EnvironmentProviders, makeEnvironmentProviders } from "@angular/core";
import { KF_ENV } from "./kf-env-config";
import { KfEnvType } from "./kf-env-type";

/**
 * Root providers of kf-easy-helpers, without importing KfEasyHelpersModule.
 * Use it in the app root instead of KfEasyHelpersModule.forRoot(env) so the
 * library components (and Angular Material) stay out of the initial bundle.
 */
export function provideKfEasyHelpers(env: KfEnvType | any): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: KF_ENV, useValue: env }]);
}
