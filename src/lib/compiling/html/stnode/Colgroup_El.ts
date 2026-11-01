/** 80**************************************************************************
 * @module lib/compiling/html/stnode/Colgroup_El
 * @license MIT
 ******************************************************************************/

import type { Insmod } from "../alias.ts";
import type { HTMLTk } from "../HTMLTk.ts";
import { SpecialCtnrEl } from "./SpecialCtnrEl.ts";
/*80--------------------------------------------------------------------------*/

/** @final */
export class Colgroup_El extends SpecialCtnrEl {
  /**
   * @const @param insmod_x
   * @const @param tk_x
   */
  private constructor(insmod_x: Insmod, tk_x: HTMLTk) {
    super(insmod_x, "colgroup", tk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param tk_x
   */
  static create(insmod_x: Insmod, tk_x: HTMLTk) {
    const ret = new Colgroup_El(insmod_x, tk_x);
    ret.observeTheme();
    return ret;
  }
}
/*80--------------------------------------------------------------------------*/
