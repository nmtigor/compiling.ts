/** 80**************************************************************************
 * @module lib/compiling/Snt
 * @license MIT
 ******************************************************************************/

import type { ERan, ERanr } from "@fe-edt/ERan.ts";
import { g_eran_fac } from "@fe-edt/ERan.ts";
import type { lnum_t, loff_t } from "../alias.ts";
import type { ClassId, Id_t } from "../alias_v.ts";
import type { Line } from "./Line.ts";
import type { Loc } from "./Loc.ts";
import type { _OldInfo_, Err, ErrMsg } from "./util.ts";
import { SortedErr } from "./util.ts";
/*80--------------------------------------------------------------------------*/

type NErr_ = 2;
const NErr_ = 2;
console.assert(NErr_ >= 1);

/** syntax node or token */
export abstract class Snt {
  static #ID = 0 as Id_t;
  readonly id = ++Snt.#ID as Id_t;
  /** @final @const */
  get class() {
    return this.constructor.name;
  }
  /** @final @const */
  get class_id() {
    return `${this.class}_${this.id}` as ClassId;
  }
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  abstract get sntStrtLoc(): Loc;
  abstract get sntStopLoc(): Loc;

  abstract get sntFrstLine(): Line;
  abstract get sntLastLine(): Line;

  abstract get sntFrstLidx_1(): lnum_t;
  abstract get sntLastLidx_1(): lnum_t;

  abstract get sntStrtLoff(): loff_t;
  abstract get sntStopLoff(): loff_t;

  /* err_ss$ */
  protected err_ss$?: SortedErr | undefined;
  private get _err_a() {
    return this.err_ss$ ??= new SortedErr();
  }

  /** @const */
  get isErr(): boolean {
    return !!this.err_ss$?.length;
  }
  /** @final */
  hasErrMsg(errMsg_x: ErrMsg): boolean {
    return !!this.err_ss$?.some((err) => errMsg_x === err.msg);
  }
  /**
   * @deprecated
   * @const
   * @const @param errMsg_x
   */
  onlyErrMsg(msg_x: ErrMsg): boolean {
    return this.err_ss$?.at(0)?.msg === msg_x && !this.err_ss$.at(1);
  }

  protected NErr$ = NErr_;

  /**
   * @final
   * @const @param err_x
   */
  setErr(err_x: Err): this {
    if (this._err_a.length < this.NErr$) {
      this._err_a.add(err_x);
    }
    return this;
  }
  clrErr(): this {
    this.err_ss$?.reset_SortedSet();
    return this;
  }

  /**
   * @const
   * @headconst @param tgtTk_x
   */
  tfrErr(tgtTk_x: Snt): this {
    /* in (non-reverse) order */
    for (let i = 0, iI = this.err_ss$?.length ?? 0; i < iI; i++) {
      tgtTk_x.setErr(this.err_ss$!.ary[i]);
    }
    return this;
  }

  /** @const */
  get _err_(): unknown[] {
    const retA: unknown[] = [];
    if (this.err_ss$) {
      for (const err of this.err_ss$) {
        /** representation */
        const r_: { msg: ErrMsg; rv?: string; txt?: string } = { msg: err.msg };
        if (err.rv) r_.rv = `${err.rv}`;
        if (err.txt !== undefined) r_.txt = err.txt;
        retA.push(r_);
      }
    }
    return retA;
  }
  /* ~ */

  /* #eran_o */
  #eran_o?:
    | Record</** EdtrBaseScrolr.id */ Id_t, /** @using */ ERan | undefined>
    | undefined;
  /**
   * @final
   * @const @param id_x EdtrBaseScrolr.id
   */
  protected getERan$(id_x: Id_t): ERan {
    return (this.#eran_o ??= {})[id_x] ??= g_eran_fac.oneMore();
  }
  // /**
  //  * @final
  //  * @const @param id_x EdtrBaseScrolr.id
  //  */
  // protected getRange$(id_x: Id_t): Range | undefined {
  //   return this.getERan$(id_x).range;
  // }
  /** @const @param id_x EdtrBaseScrolr.id */
  #rangeOf(id_x: Id_t): Range | undefined {
    return this.#eran_o?.[id_x]?.range;
  }

  /** @final */
  revERan(): void {
    if (!this.#eran_o) return;

    for (const eran of Object.values(this.#eran_o)) {
      eran?.rev();
    }
    this.#eran_o = undefined;
  }

  /** @headconst @param eranr_x */
  abstract syncERan(eranr_x: ERanr): ERan;
  /* ~ */

  destructor() {
    this.revERan();
  }
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  /**
   * Add the `Range` of `this` to `hl_x` if `this` intersects
   * `[ frstLidx_x, lastLidx_x ]`,
   * @final
   * @headconst @param hl_x
   * @headconst @param eranr_x
   * @const @param frstLidx_x
   * @const @param lastLidx_x
   * @return highlighted or not
   */
  setHl_$(
    hl_x: Highlight,
    eranr_x: ERanr,
    frstLidx_x: lnum_t,
    lastLidx_x: lnum_t,
  ): boolean {
    if (this.sntLastLidx_1 < frstLidx_x || lastLidx_x < this.sntFrstLidx_1) {
      const range = this.#rangeOf(eranr_x.id);
      if (range) hl_x.delete(range);
      return false;
    }

    hl_x.add(this.syncERan(eranr_x).syncRange());
    return true;
  }
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  /** For testing only */
  toString() {
    return `${this.class_id}`;
  }

  get _oldInfo_(): _OldInfo_ {
    return { sort: [0, 0], info: "" };
  }
}
/*80--------------------------------------------------------------------------*/
