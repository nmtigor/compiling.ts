/** 80**************************************************************************
 * @module lib/compiling/html/stnode/Elment
 * @license MIT
 ******************************************************************************/

import type { ERanr } from "@fe-edt/ERan.ts";
import type { lnum_t, uint } from "@fe-lib/alias.ts";
import type { Cssc } from "@fe-lib/color/alias.ts";
import { Pale } from "@fe-lib/color/Pale.ts";
import { $CSS } from "@fe-lib/symbols.ts";
import { assert } from "@fe-lib/util.ts";
import { html, mathml, svg } from "@fe-lib/dom.ts";
import { DENO, INOUT } from "@fe-src/preNs.ts";
import { paleMock } from "../../util.ts";
import type { Insmod } from "../alias.ts";
import { ContCat, NestCat, TagNS, TextCat } from "../alias.ts";
import type { HTMLTk } from "../HTMLTk.ts";
import type { Tag_LI } from "../util.ts";
import { AttrRans } from "../util.ts";
import { CtnrEl } from "./CtnrEl.ts";
import type { Doment } from "./Doment.ts";
import type { HTMLCtnr } from "./HTMLCtnr.ts";
import { HTMLSn } from "./HTMLSn.ts";
import { _toHTML_ } from "./util.ts";
/*80--------------------------------------------------------------------------*/

export abstract class Elment extends HTMLSn {
  /* Pale */
  #stxFg_p = /*#static*/ DENO ? paleMock : Pale.get("cpl.html.Elment.stxFg");
  #onStxFgCssc = (_x: Cssc) => {
    /*#static*/ if (!DENO) {
      document.body.style.setProperty(this.#stxFg_pn, _x);
    }
  };

  observeTheme() {
    this.#stxFg_p.registCsscHandler(this.#onStxFgCssc);
  }
  #unobserveOwnTheme() {
    this.#stxFg_p.removeCsscHandler(this.#onStxFgCssc);
  }
  /* ~ */
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/
  override get parent() {
    return super.parent as CtnrEl | Doment | undefined;
  }

  get idx(): uint | -1 {
    return this.parent?.snt_a.indexOf(this) ?? -1;
  }

  /**
   * @const
   * @const @param tns_x
   */
  isIn(...tns_x: string[]): boolean {
    let paSn = this.parent;
    const VALVE = 1_000;
    let valve = VALVE;
    while (--valve) {
      if (!(paSn instanceof CtnrEl)) return false;
      if (tns_x.includes(paSn.tagname)) return true;
      paSn = paSn.parent;
    }
    assert(valve, `Loop ${VALVE}(±1) times!`);
    return false;
  }

  declare protected frstTk$: HTMLTk | undefined;
  abstract override get frstToken_1(): HTMLTk;
  declare protected lastTk$: HTMLTk | undefined;
  abstract override get lastToken_1(): HTMLTk;
  /*49|||||||||||||||||||||||||||||||||||||||||||*/

  readonly tagname;
  readonly ns;
  #nonsTagname?: string;
  /**! in lowercase, same as `Tag_LI.tagname_s` */
  get nonsTagname(): string {
    return this.#nonsTagname ??= this.tagname.split(" ").at(-1)!.toLowerCase();
  }

  protected textCat$ = TextCat.normal;
  protected nestCat$ = NestCat.ordinary;
  get nestCat() {
    return this.nestCat$;
  }
  protected contCat$ = ContCat.null;

  /** `undefined` means that `this` is auto-generated. */
  readonly opntagTk;
  //jjjj TOCLEANUP already has `TextCat.void`
  // get selfCloz(): boolean {
  //   /* Default `true` because no `selfCloz` Elment is auto-generated. */
  //   return (this.#opntag?.lexdInfo as Tag_LI | undefined)?.selfCloz ?? true;
  // }

  /**
   * @using All using `Ran`s are from `HTMLTk`s, which are responsible for
   *    `rev()`.
   */
  attrs_$;

  //jjjj TOCLEANUP
  // /** against to  "targetParent" */
  // srcPa?: CtnrEl | undefined;
  /*49|||||||||||||||||||||||||||||||||||||||||||*/

  readonly stx_hln = `${this.class_id}_stx`;
  get #stx_hl_1(): Highlight {
    this.hl_a$ ??= [];
    return this.hl_a$[0] ??= new Highlight();
  }
  #clr_stx_hl(): void {
    this.hl_a$?.at(0)?.clear();
  }

  readonly #stxFg_pn = `--${this.class_id}-stxFg`;

  /**
   * @const @param insmod_x
   * @const @param tagname_x
   * @const @param opntagTk_x `HTMLTok.tag`
   */
  protected constructor(
    insmod_x: Insmod,
    tagname_x: string,
    opntagTk_x?: HTMLTk,
  ) {
    super(insmod_x);
    this.tagname = tagname_x;
    this.ns = tagname_x.startsWith("svg ")
      ? TagNS.SVG
      : tagname_x.startsWith("math ")
      ? TagNS.MathML
      : TagNS.HTML;
    this.opntagTk = opntagTk_x;
    this.attrs_$ = opntagTk_x?.isEndtag
      ? new AttrRans(this.ns)
      : (opntagTk_x?.lexdInfo as Tag_LI)?.attrs ?? new AttrRans(this.ns);

    /*#static*/ if (!DENO) {
      CSS.highlights.set(this.stx_hln, this.#stx_hl_1);
      // CSS.highlights.set(this.err_hln, this.#err_hl);

      document.body.style.setProperty(this.#stxFg_pn, this.#stxFg_p.cssc);
      // document.body.style.setProperty(this.#errTd_pn, this.#errTd_p.cssc);

      document[$CSS].insertRule(
        `::highlight(${this.stx_hln}) {
          color: var(${this.#stxFg_pn});
        }`,
      );
      // document[$CSS].insertRule(
      //   `::highlight(${this.err_hln}) {
      //     text-decoration: var(${this.#errTd_pn}) wavy underline;
      //     text-underline-offset: .2em;
      //   }`,
      // );
    }
  }
  //jjjj TOCLEANUP
  // /** @const @param opntagTk_x */
  // static mock(opntagTk_x?: HTMLTk) {
  //   warn("Should not run here!");
  //   return new Elment("", opntagTk_x);
  // }

  override destructor(): void {
    this.#unobserveOwnTheme();

    /*#static*/ if (!DENO) {
      const css_ = document[$CSS];
      css_.deleteSelector(`::highlight(${this.stx_hln})`);
      // css_.deleteSelector(`::highlight(${this.err_hln})`);

      document.body.style.removeProperty(this.#stxFg_pn);
      // document.body.style.removeProperty(this.#errTd_pn);

      CSS.highlights.delete(this.stx_hln);
      // CSS.highlights.delete(this.err_hln);
    }

    super.destructor();
  }
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  rmv(): void {
    this.parent?.rmvSnt(this);
  }

  /** @headconst @param tgtPa_x */
  tfrTo(tgtPa_x: HTMLCtnr): this {
    /*#static*/ if (INOUT) {
      assert(this.parent);
    }
    this.parent!.tfrSntTo(tgtPa_x, this);
    return this;
  }
  /*49|||||||||||||||||||||||||||||||||||||||||||*/

  protected override clrOwnHighlight$(): false {
    this.opntagTk?.revERan();
    this.#clr_stx_hl();
    return false;
  }

  protected override setOwnHighlight$(
    eranr_x: ERanr,
    frstLidx_x: lnum_t,
    lastLidx_x: lnum_t,
  ): boolean {
    let highlighted = false, hld;

    hld = this.opntagTk?.setHl_$(
      this.#stx_hl_1,
      eranr_x,
      frstLidx_x,
      lastLidx_x,
    );
    highlighted ||= !!hld;

    return highlighted;
  }
  /*49|||||||||||||||||||||||||||||||||||||||||||*/

  get dom_1() {
    const ret = /* final switch */ ({
      [TagNS.HTML]: () => html(this.tagname),
      [TagNS.SVG]: () => svg(this.nonsTagname),
      [TagNS.MathML]: () => mathml(this.nonsTagname),
    }[this.ns])();
    /// set attributes
    return ret;
  }
  /*64||||||||||||||||||||||||||||||||||||||||||||||||||||||||||*/

  override _toHTML_(indent_x: uint): string[] {
    return _toHTML_(this, indent_x);
  }
}
/*80--------------------------------------------------------------------------*/
