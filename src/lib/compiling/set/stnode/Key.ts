/** 80**************************************************************************
 * @module lib/compiling/set/stnode/Key
 * @license MIT
 ******************************************************************************/

import type { ERanr } from "@fe-edt/ERan.ts";
import type { lnum_t } from "@fe-lib/alias.ts";
import { Pale } from "@fe-lib/color/Pale.ts";
import type { Cssc } from "@fe-lib/color/alias.ts";
import { $CSS } from "@fe-lib/symbols.ts";
import { assert } from "@fe-lib/util.ts";
import { DENO, INOUT } from "@fe-src/preNs.ts";
import type { SetTk } from "../../Token.ts";
import { Tdt, Tuof } from "../../alias.ts";
import { paleMock } from "../../util.ts";
import type { SetPazr } from "../SetPazr.ts";
import { FuzykeySeq } from "./FuzykeySeq.ts";
import { QuotkeySeq } from "./QuotkeySeq.ts";
import { SetSn } from "./SetSn.ts";
/*80--------------------------------------------------------------------------*/

/** @final */
export class Key extends SetSn {
  /* Pale */
  #fg_p = /*#static*/ DENO ? paleMock : Pale.get("edt.Edtr.fg");
  #onFgCssc = (_x: Cssc) => {
    /*#static*/ if (!DENO) {
      document.body.style.setProperty(this.#fg_pn, _x);
    }
  };

  #cplTd_p = /*#static*/ DENO ? paleMock : Pale.get("cpl.set.cplTd");
  #onCplTdCssc = (_x: Cssc) => {
    /*#static*/ if (!DENO) {
      document.body.style.setProperty(this.#cplTd_pn, _x);
    }
  };

  observeTheme() {
    this.#fg_p.registCsscHandler(this.#onFgCssc);
    this.#cplTd_p.registCsscHandler(this.#onCplTdCssc);
  }
  #unobserveOwnTheme() {
    this.#fg_p.removeCsscHandler(this.#onFgCssc);
    this.#cplTd_p.removeCsscHandler(this.#onCplTdCssc);
  }
  /* ~ */
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  #children;
  override get children(): (FuzykeySeq | QuotkeySeq)[] {
    return this.#children;
  }

  //jjjj TOCLEANUP
  // override get known(): boolean {
  //   return this.#children[0].known && this.#children.at(-1)!.known;
  // }

  override get frstToken_1(): SetTk {
    return this.frstTk$ ??= this.children[0].frstToken_1;
  }
  override get lastToken_1(): SetTk {
    return this.lastTk$ ??= this.children.at(-1)!.lastToken_1;
  }
  /*49|||||||||||||||||||||||||||||||||||||||||||*/

  readonly cpl_hln = `${this.class_id}_cpl`;
  get #cpl_hl_1(): Highlight {
    this.hl_a$ ??= [];
    return this.hl_a$[0] ??= new Highlight();
  }
  #clr_cpl_hl(): void {
    this.hl_a$?.at(0)?.clear();
  }

  readonly #fg_pn = `--${this.class_id}-fg`;
  readonly #cplTd_pn = `--${this.class_id}-cplTd`;
  readonly #cplTuo_pn = `--${this.class_id}-cplTuo`;

  private constructor(pazr_x: SetPazr, sns_x: (FuzykeySeq | QuotkeySeq)[]) {
    /*#static*/ if (INOUT) {
      assert(sns_x.length);
    }
    super(pazr_x);
    this.#children = sns_x;

    for (const sn of sns_x) sn.attachTo_$(this);

    /*#static*/ if (!DENO) {
      CSS.highlights.set(this.cpl_hln, this.#cpl_hl_1);

      document.body.style.setProperty(this.#fg_pn, this.#fg_p.cssc);
      document.body.style.setProperty(this.#cplTd_pn, this.#cplTd_p.cssc);

      /*jjjj Why set `color` explicitly:
      When two `Range` objects share an exact boundary (i.e.,
      `Range1.endOffset === Range2.startOffset` in the same text node), Blink's
      text painting pipeline incorrectly includes the boundary
      character/position in the rendering tree for the adjacent pseudo-element,
      or bleeds inherited CSS properties (like `color` or `text-decoration`)
      into the neighboring boundary target. */
      document[$CSS].insertRule(
        `::highlight(${this.cpl_hln}) {
          color: var(${this.#fg_pn});

          text-decoration: var(${this.#cplTd_pn}) underline ${Tdt}em;
          text-underline-offset: var(${this.#cplTuo_pn});
        }`,
      );
    }
  }
  /**
   * @headconst @param pazr_x
   * @headconst @param sns_x
   */
  static create(pazr_x: SetPazr, sns_x: (FuzykeySeq | QuotkeySeq)[]) {
    const ret = new Key(pazr_x, sns_x);
    ret.observeTheme();
    return ret;
  }

  override destructor(): void {
    this.#unobserveOwnTheme();

    /*#static*/ if (!DENO) {
      document[$CSS].deleteSelector(
        `::highlight(${this.cpl_hln})`,
      );

      document.body.style.removeProperty(this.#fg_pn);
      document.body.style.removeProperty(this.#cplTd_pn);
      document.body.style.removeProperty(this.#cplTuo_pn);

      CSS.highlights.delete(this.cpl_hln);
    }

    super.destructor();
  }
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  override replaceChild(
    oldSn_x: FuzykeySeq | QuotkeySeq,
    newSn_x?: FuzykeySeq | QuotkeySeq,
  ) {
    const c_a = this.children;
    const i_ = c_a.indexOf(oldSn_x);
    if (i_ < 0) return;

    const atBdry = i_ === 0 || i_ === c_a.length - 1;
    if (newSn_x) {
      newSn_x.attachTo_$(this);
      c_a.splice(i_, 1, newSn_x);
    } else {
      c_a.splice(i_, 1);
    }
    if (atBdry) this.invalBdries();
  }
  /*49|||||||||||||||||||||||||||||||||||||||||||*/

  protected override clrOwnHighlight$(): false {
    this.revERan();
    this.#clr_cpl_hl();
    return false;
  }

  protected override setOwnHighlight$(
    eranr_x: ERanr,
    frstLidx_x: lnum_t,
    lastLidx_x: lnum_t,
  ): boolean {
    let highlighted = false, hld;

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
    return `${this._info_} ( ${this.children.join(" ")})`;
  }

  override _repr_(): string[] {
    const ret = [this._info_];
    for (const sn of this.children) {
      ret.push(sn.toString());
    }
    return ret;
  }
}
/*80--------------------------------------------------------------------------*/
