/** 80**************************************************************************
 * @module lib/compiling/set/stnode/Subtract
 * @license MIT
 ******************************************************************************/

import type { SetTk } from "../../Token.ts";
import { Oprec } from "../alias.ts";
import type { SetPazr } from "../SetPazr.ts";
import { BinaryOp } from "./BinaryOp.ts";
import type { Set } from "./Set.ts";
/*80--------------------------------------------------------------------------*/

/** @final */
export class Subtract extends BinaryOp {
  override readonly op = "\\";
  static override readonly oprec = Oprec.subtract;

  private constructor(
    pazr_x: SetPazr,
    lhs_x: Set,
    opTk_x: SetTk,
    rhs_x: Set | undefined,
  ) {
    super(pazr_x, lhs_x, opTk_x, rhs_x);

    this.ensureBdries();
  }
  /**
   * @headconst @param pazr_x
   * @headconst @param lhs_x
   * @const @param opTk_x
   * @headconst @param rhs_x
   */
  static create(
    pazr_x: SetPazr,
    lhs_x: Set,
    opTk_x: SetTk,
    rhs_x: Set | undefined,
  ) {
    const ret = new Subtract(pazr_x, lhs_x, opTk_x, rhs_x);
    ret.observeTheme();
    return ret;
  }
}
/*80--------------------------------------------------------------------------*/
