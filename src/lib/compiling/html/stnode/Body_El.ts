/** 80**************************************************************************
 * @module lib/compiling/html/stnode/Body_El
 * @license MIT
 ******************************************************************************/

import type { Insmod } from "../alias.ts";
import type { HTMLTk } from "../HTMLTk.ts";
import { SpecialCtnrEl } from "./SpecialCtnrEl.ts";
/*80--------------------------------------------------------------------------*/

/** @final */
export class Body_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, tk_x: HTMLTk) {
    super(insmod_x, "body", tk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param tk_x
   */
  static create(insmod_x: Insmod, tk_x: HTMLTk) {
    const ret = new Body_El(insmod_x, tk_x);
    ret.observeTheme();
    return ret;
  }
}
/*80--------------------------------------------------------------------------*/
