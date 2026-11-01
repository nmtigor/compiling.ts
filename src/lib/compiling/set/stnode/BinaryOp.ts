/** 80**************************************************************************
 * @module lib/compiling/set/stnode/BinaryOp
 * @license MIT
 ******************************************************************************/

import type { ERanr } from "@fe-edt/ERan.ts";
import type { lnum_t } from "@fe-lib/alias.ts";
import { Pale } from "@fe-lib/color/Pale.ts";
import type { Cssc } from "@fe-lib/color/alias.ts";
import { $CSS } from "@fe-lib/symbols.ts";
import { assert } from "@fe-lib/util.ts";
import { DENO, INOUT } from "@fe-src/preNs.ts";
import { Ranval } from "../../Ranval.ts";
import type { SetTk } from "../../Token.ts";
import { Tdt, Tuof } from "../../alias.ts";
import { ErrMsg, paleMock } from "../../util.ts";
import type { SetPazr } from "../SetPazr.ts";
import { SetTok } from "../SetTok.ts";
import { Oprec } from "../alias.ts";
import { Set } from "./Set.ts";
import { SetSn } from "./SetSn.ts";
/*80--------------------------------------------------------------------------*/

export abstract class BinaryOp extends SetSn {
  /* Pale */
  #stxFg_p = /*#static*/ DENO ? paleMock : Pale.get("cpl.set.BinaryOp.stxFg");
  #onStxFgCssc = (_x: Cssc) => {
    /*#static*/ if (!DENO) {
      document.body.style.setProperty(this.#stxFg_pn, _x);
    }
  };

  #errTd_p = /*#static*/ DENO ? paleMock : Pale.get("cpl.set.errTd");
  #onErrTdCssc = (_x: Cssc) => {
    /*#static*/ if (!DENO) {
      document.body.style.setProperty(this.#errTd_pn, _x);
    }
  };

  #cplTd_p = /*#static*/ DENO ? paleMock : Pale.get("cpl.set.cplTd");
  #onCplTdCssc = (_x: Cssc) => {
    /*#static*/ if (!DENO) {
      document.body.style.setProperty(this.#cplTd_pn, _x);
    }
  };

  observeTheme() {
    this.#stxFg_p.registCsscHandler(this.#onStxFgCssc);
    this.#errTd_p.registCsscHandler(this.#onErrTdCssc);
    this.#cplTd_p.registCsscHandler(this.#onCplTdCssc);
  }
  #unobserveOwnTheme() {
    this.#stxFg_p.removeCsscHandler(this.#onStxFgCssc);
    this.#errTd_p.removeCsscHandler(this.#onErrTdCssc);
    this.#cplTd_p.removeCsscHandler(this.#onCplTdCssc);
  }
  /* ~ */
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  readonly op: string = "?";
  static readonly oprec: Oprec;

  protected lhs$: Set;
  get lhs() {
    return this.lhs$;
  }

  readonly opTk;

  /** If `undefined`, must `hasErr`. */
  protected rhs$: Set | undefined;
  get rhs() {
    return this.rhs$;
  }

  #children: Set[] | undefined;
  override get children(): Set[] {
    if (this.#children) return this.#children;

    const ret = [this.lhs$];
    if (this.rhs$) ret.push(this.rhs$);
    return this.#children = ret;
  }

  //jjjj TOCLEANUP
  // override get known(): boolean {
  //   return this.lhs$.known &&
  //     (this.rhs$?.known ?? this.opTk.value !== BaseTok.unknown);
  // }

  override get frstToken_1(): SetTk {
    return this.frstTk$ ??= this.lhs$.frstToken_1;
  }
  override get lastToken_1(): SetTk {
    return this.lastTk$ ??= this.rhs$ ? this.rhs$.lastToken_1 : this.opTk;
  }
  /*49|||||||||||||||||||||||||||||||||||||||||||*/

  readonly stx_hln = `${this.class_id}_stx`;
  get #stx_hl_1(): Highlight {
    this.hl_a$ ??= [];
    return this.hl_a$[0] ??= new Highlight();
  }
  #clr_stx_hl(): void {
    this.hl_a$?.at(0)?.clear();
  }

  readonly err_hln = `${this.class_id}_err`;
  get #err_hl_1(): Highlight {
    this.hl_a$ ??= [];
    return this.hl_a$[1] ??= new Highlight();
  }
  #clr_err_hl(): void {
    this.hl_a$?.at(1)?.clear();
  }

  readonly cpl_hln = `${this.class_id}_cpl`;
  get #cpl_hl_1(): Highlight {
    this.hl_a$ ??= [];
    return this.hl_a$[2] ??= new Highlight();
  }
  #clr_cpl_hl(): void {
    this.hl_a$?.at(2)?.clear();
  }

  readonly #stxFg_pn = `--${this.class_id}-stxFg`;
  readonly #errTd_pn = `--${this.class_id}-errTd`;
  readonly #cplTd_pn = `--${this.class_id}-cplTd`;
  readonly #cplTuo_pn = `--${this.class_id}-cplTuo`;

  /**
   * @headconst @param pazr_x
   * @headconst @param lhs_x
   * @const @param opTk_x
   */
  protected constructor(
    pazr_x: SetPazr,
    lhs_x: Set,
    opTk_x: SetTk,
    rhs_x: Set | undefined,
  ) {
    super(pazr_x);
    this.lhs$ = lhs_x;
    this.opTk = opTk_x;
    this.rhs$ = rhs_x;

    lhs_x.attachTo_$(this);
    if (rhs_x) {
      rhs_x.attachTo_$(this);
    } else {
      this.setErr({ msg: ErrMsg.set_binaryop_no_rhs });
    }

    /*#static*/ if (!DENO) {
      CSS.highlights.set(this.stx_hln, this.#stx_hl_1);
      CSS.highlights.set(this.err_hln, this.#err_hl_1);
      CSS.highlights.set(this.cpl_hln, this.#cpl_hl_1);

      document.body.style.setProperty(this.#stxFg_pn, this.#stxFg_p.cssc);
      document.body.style.setProperty(this.#errTd_pn, this.#errTd_p.cssc);
      document.body.style.setProperty(this.#cplTd_pn, this.#cplTd_p.cssc);

      document[$CSS].insertRule(
        `::highlight(${this.stx_hln}) {
          color: var(${this.#stxFg_pn});
        }`,
      );
      document[$CSS].insertRule(
        `::highlight(${this.err_hln}) {
          text-decoration: var(${this.#errTd_pn}) wavy underline;
          text-underline-offset: .2em;
        }`,
      );
      document[$CSS].insertRule(
        `::highlight(${this.cpl_hln}) {
              text-decoration: var(${this.#cplTd_pn}) underline ${Tdt}em;
              text-underline-offset: var(${this.#cplTuo_pn});
            }`,
      );
    }
  }

  override destructor(): void {
    this.#unobserveOwnTheme();

    /*#static*/ if (!DENO) {
      const css_ = document[$CSS];
      css_.deleteSelector(`::highlight(${this.stx_hln})`);
      css_.deleteSelector(`::highlight(${this.err_hln})`);
      css_.deleteSelector(`::highlight(${this.cpl_hln})`);

      document.body.style.removeProperty(this.#stxFg_pn);
      document.body.style.removeProperty(this.#errTd_pn);
      document.body.style.removeProperty(this.#cplTd_pn);
      document.body.style.removeProperty(this.#cplTuo_pn);

      CSS.highlights.delete(this.stx_hln);
      CSS.highlights.delete(this.err_hln);
      CSS.highlights.delete(this.cpl_hln);
    }

    super.destructor();
  }
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  override replaceChild(oldSn_x: Set, newSn_x: Set) {
    newSn_x.attachTo_$(this);

    if (this.lhs$ === oldSn_x) {
      this.lhs$ = newSn_x;
    } else {
      /*#static*/ if (INOUT) {
        assert(this.rhs$ === oldSn_x);
      }
      this.rhs$ = newSn_x;
    }
    this.#children = undefined;

    this.invalBdries();
  }
  /*49|||||||||||||||||||||||||||||||||||||||||||*/

  protected override clrOwnHighlight$(): false {
    this.opTk.revERan();
    this.#clr_stx_hl();

    this.revERan();
    this.#clr_err_hl();
    this.#clr_cpl_hl();
    return false;
  }

  protected override setOwnHighlight$(
    eranr_x: ERanr,
    frstLidx_x: lnum_t,
    lastLidx_x: lnum_t,
  ): boolean {
    let highlighted = false, hld;

    hld = this.opTk.setHl_$(this.#stx_hl_1, eranr_x, frstLidx_x, lastLidx_x);
    highlighted ||= hld;

    if (this.hasErrMsg(ErrMsg.set_binaryop_no_rhs)) {
      hld = this.setHl_$(this.#err_hl_1, eranr_x, frstLidx_x, lastLidx_x);
      highlighted ||= hld;
    }

    hld = this.setHl_$(this.#cpl_hl_1, eranr_x, frstLidx_x, lastLidx_x);
    if (hld) {
      document.body.style.setProperty(
        this.#cplTuo_pn,
        `-${Math.max(1 + Tuof - this.depth_1 * Tuof, 0)}em`,
      );
    }
    highlighted ||= hld;

    return highlighted;
  }
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  override toString() {
    return `${this._info_} ( ${this.lhs$} ${this.op} ${this.rhs$})`;
  }

  override _repr_(): [string, any] {
    return [this._info_, {
      lhs: this.lhs$._repr_(),
      op: this.opTk.toString(),
      rhs: this.rhs$ ? this.rhs$._repr_() : this.rhs$,
    }];
  }
}
/*64----------------------------------------------------------*/

/** @final */
export class BinaryErr extends BinaryOp {
  /* Pale */
  #stxTd_p = /*#static*/ DENO ? paleMock : Pale.get("cpl.set.errTd");
  #onStxTdCssc = (_x: Cssc) => {
    /*#static*/ if (!DENO) {
      document.body.style.setProperty(this.#stxTd_pn, _x);
    }
  };

  override observeTheme() {
    super.observeTheme();
    this.#stxTd_p.registCsscHandler(this.#onStxTdCssc);
  }
  #unobserveOwnTheme() {
    this.#stxTd_p.removeCsscHandler(this.#onStxTdCssc);
  }
  /* ~ */
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  static override readonly oprec = Oprec.err;
  /*49|||||||||||||||||||||||||||||||||||||||||||*/

  get #stx_hl_1(): Highlight {
    this.hl_a$ ??= [];
    return this.hl_a$[3] ??= new Highlight();
  }
  #clr_stx_hl(): void {
    this.hl_a$?.at(3)?.clear();
  }

  readonly #stxTd_pn = `--${this.class_id}-stxTd`;

  private constructor(
    pazr_x: SetPazr,
    lhs_x: Set,
    opTk_x: SetTk,
    rhs_x: Set | undefined,
  ) {
    /*#static*/ if (INOUT) {
      assert(
        opTk_x.value !== SetTok.subtract &&
          opTk_x.value !== SetTok.intersect &&
          opTk_x.value !== SetTok.union,
      );
    }
    super(pazr_x, lhs_x, opTk_x, rhs_x);

    this.setErr({
      msg: ErrMsg.set_inval_binary_op,
      rv: Ranval.fromRan(opTk_x.ran_$),
      txt: opTk_x.name,
    });

    /*#static*/ if (!DENO) {
      CSS.highlights.set(this.stx_hln, this.#stx_hl_1);

      document.body.style.setProperty(this.#stxTd_pn, this.#stxTd_p.cssc);

      document[$CSS].insertRule(
        `::highlight(${this.stx_hln}) {
          text-decoration: var(${this.#stxTd_pn}) wavy underline;
          text-underline-offset: .2em;
        }`,
      );
    }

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
    const ret = new BinaryErr(pazr_x, lhs_x, opTk_x, rhs_x);
    ret.observeTheme();
    return ret;
  }

  override destructor(): void {
    this.#unobserveOwnTheme();

    /*#static*/ if (!DENO) {
      const css_ = document[$CSS];
      css_.deleteSelector(`::highlight(${this.stx_hln})`);

      document.body.style.removeProperty(this.#stxTd_pn);

      CSS.highlights.delete(this.stx_hln);
    }

    super.destructor();
  }
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  protected override clrOwnHighlight$(): false {
    this.opTk.revERan();
    this.#clr_stx_hl();
    return false;
  }

  protected override setOwnHighlight$(
    eranr_x: ERanr,
    frstLidx_x: lnum_t,
    lastLidx_x: lnum_t,
  ): boolean {
    let highlighted = super.setOwnHighlight$(eranr_x, frstLidx_x, lastLidx_x);
    let hld;

    hld = this.opTk.setHl_$(this.#stx_hl_1, eranr_x, frstLidx_x, lastLidx_x);
    highlighted ||= hld;

    return highlighted;
  }
}
/*80--------------------------------------------------------------------------*/
