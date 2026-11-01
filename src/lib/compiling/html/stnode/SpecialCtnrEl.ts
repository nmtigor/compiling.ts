/** 80**************************************************************************
 * @module lib/compiling/html/stnode/SpecialCtnrEl
 * @license MIT
 ******************************************************************************/

import type { Insmod } from "../alias.ts";
import { ContCat, NestCat, TextCat } from "../alias.ts";
import type { HTMLTk } from "../HTMLTk.ts";
import { CtnrEl } from "./CtnrEl.ts";
/*80--------------------------------------------------------------------------*/

export abstract class SpecialCtnrEl extends CtnrEl {
  /**
   * @const @param insmod_x
   * @const @param tagname_x
   * @const @param tk_x
   */
  protected constructor(insmod_x: Insmod, tagname_x: string, tk_x: HTMLTk) {
    super(insmod_x, tagname_x, tk_x);
    this.nestCat$ = NestCat.special;
  }
}

abstract class SpecialForeignEl extends SpecialCtnrEl {
  /**
   * @const @param insmod_x
   * @const @param tagname_x
   * @const @param opntagTk_x
   */
  protected constructor(
    insmod_x: Insmod,
    tagname_x: string,
    opntagTk_x: HTMLTk,
  ) {
    super(insmod_x, tagname_x, opntagTk_x);
    this.textCat$ = TextCat.foreign;
  }
}
/*64----------------------------------------------------------*/

/** @final */
export class Address_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "address", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Address_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Article_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "article", opntagTk_x);
    this.contCat$ = ContCat.sectioning | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Article_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Aside_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "aside", opntagTk_x);
    this.contCat$ = ContCat.sectioning | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Aside_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Blockquote_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "blockquote", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Blockquote_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Button_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "button", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.interactive | ContCat.palpable |
      ContCat.form_associated | ContCat.labelable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Button_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Caption_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "caption", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Caption_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Code_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "code", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Code_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Dd_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "dd", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Dd_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Del_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "del", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Del_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Details_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "details", opntagTk_x);
    this.contCat$ = ContCat.interactive | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Details_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Div_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "div", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Div_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Dl_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "dl", opntagTk_x);
    this.contCat$ = ContCat.flow;
    /*llll `| ContCat.palpable` when adding child
    see [4.4.9 The dl element](https://html.spec.whatwg.org/multipage/grouping-content.html#the-dl-element)
     */
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Dl_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Dt_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "dt", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Dt_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Fieldset_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "fieldset", opntagTk_x);
    this.contCat$ = ContCat.form_associated | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Fieldset_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Figcaption_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "figcaption", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Figcaption_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Figure_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "figure", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Figure_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Footer_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "footer", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Footer_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Form_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "form", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Form_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class H1_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "h1", opntagTk_x);
    this.contCat$ = ContCat.heading | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new H1_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class H2_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "h2", opntagTk_x);
    this.contCat$ = ContCat.heading | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new H2_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class H3_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "h3", opntagTk_x);
    this.contCat$ = ContCat.heading | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new H3_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class H4_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "h4", opntagTk_x);
    this.contCat$ = ContCat.heading | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new H4_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class H5_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "h5", opntagTk_x);
    this.contCat$ = ContCat.heading | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new H5_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class H6_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "h6", opntagTk_x);
    this.contCat$ = ContCat.heading | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new H6_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Header_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "header", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Header_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Hgroup_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "hgroup", opntagTk_x);
    this.contCat$ = ContCat.heading | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Hgroup_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Iframe_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "iframe", opntagTk_x);
    this.contCat$ = ContCat.embedded | ContCat.interactive | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Iframe_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Ins_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "ins", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Ins_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Li_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "li", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Li_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Main_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "main", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Main_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Menu_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "menu", opntagTk_x);
    this.contCat$ = ContCat.flow;
    /*llll `| ContCat.palpable` when adding child
    see [4.4.7 The menu element](https://html.spec.whatwg.org/multipage/grouping-content.html#the-menu-element)
     */
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Menu_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Nav_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "nav", opntagTk_x);
    this.contCat$ = ContCat.sectioning | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Nav_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Noscript_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "noscript", opntagTk_x);
    this.contCat$ = ContCat.metadata | ContCat.phrasing;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Noscript_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Object_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "object", opntagTk_x);
    this.contCat$ = ContCat.embedded | ContCat.phrasing |
      ContCat.form_associated;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Object_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Ol_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "ol", opntagTk_x);
    this.contCat$ = ContCat.flow;
    /*llll `| ContCat.palpable` when adding child
    see [4.4.5 The ol element](https://html.spec.whatwg.org/multipage/grouping-content.html#the-ol-element)
     */
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Ol_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Pre_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "pre", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Pre_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Script_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "script", opntagTk_x);
    this.textCat$ = TextCat.raw_text;
    this.contCat$ = ContCat.metadata | ContCat.phrasing |
      ContCat.script_supporing;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Script_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Search_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "search", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Search_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Section_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "section", opntagTk_x);
    this.contCat$ = ContCat.sectioning | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Section_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Select_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "select", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.interactive | ContCat.palpable |
      ContCat.form_associated | ContCat.labelable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Select_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Style_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "style", opntagTk_x);
    this.textCat$ = TextCat.raw_text;
    this.contCat$ = ContCat.metadata;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Style_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Summary_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "summary", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Summary_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Table_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "table", opntagTk_x);
    this.contCat$ = ContCat.flow | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Table_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Td_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "td", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Td_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Template_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "template", opntagTk_x);
    this.textCat$ = TextCat.template;
    this.contCat$ = ContCat.metadata | ContCat.phrasing |
      ContCat.script_supporing;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Template_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Textarea_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "textarea", opntagTk_x);
    this.textCat$ = TextCat.escapable_raw_text;
    this.contCat$ = ContCat.phrasing | ContCat.interactive | ContCat.palpable |
      ContCat.form_associated | ContCat.labelable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Textarea_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Tfoot_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "tfoot", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Tfoot_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Th_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "th", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Th_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Thead_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "thead", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Thead_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Title_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "title", opntagTk_x);
    this.textCat$ = TextCat.escapable_raw_text;
    this.contCat$ = ContCat.metadata;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Title_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Ul_El extends SpecialCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "ul", opntagTk_x);
    this.contCat$ = ContCat.flow;
    /*llll `| ContCat.palpable` when adding child
    see [4.4.6 The ul element](https://html.spec.whatwg.org/multipage/grouping-content.html#the-ul-element)
     */
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Ul_El(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}
/*64----------------------------------------------------------*/

/** @final */
export class ForeignObject_SVG extends SpecialForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg foreignObject", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new ForeignObject_SVG(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Desc_SVG extends SpecialForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg desc", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Desc_SVG(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Title_SVG extends SpecialForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg title", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Title_SVG(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}
/*64----------------------------------------------------------*/

/** @final */
export class I_MathML extends SpecialForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mi", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new I_MathML(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class O_MathML extends SpecialForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mo", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new O_MathML(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class N_MathML extends SpecialForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mn", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new N_MathML(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class S_MathML extends SpecialForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math ms", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new S_MathML(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Text_MathML extends SpecialForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mtext", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new Text_MathML(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class AnnotationXml_MathML extends SpecialForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math annotation-xml", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new AnnotationXml_MathML(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}
/*80--------------------------------------------------------------------------*/
