/** 80**************************************************************************
 * @module lib/compiling/html/stnode/OrdinaryCtnrEl
 * @license MIT
 ******************************************************************************/

import type { Insmod } from "../alias.ts";
import { ContCat, TextCat } from "../alias.ts";
import type { HTMLTk } from "../HTMLTk.ts";
import { CtnrEl } from "./CtnrEl.ts";
/*80--------------------------------------------------------------------------*/

export abstract class OrdinaryCtnrEl extends CtnrEl {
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
  }
}

abstract class OrdinaryForeignEl extends OrdinaryCtnrEl {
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
export class Abbr_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "abbr", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Audio_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "audio", opntagTk_x);
    this.contCat$ = ContCat.embedded;
    if (this.attrs_$.hasAn("controls")) {
      this.contCat$ |= ContCat.interactive | ContCat.palpable;
    }
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Bdi_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "bdi", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Bdo_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "bdo", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Canvas_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "canvas", opntagTk_x);
    this.contCat$ = ContCat.embedded | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Cite_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "cite", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Data_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "data", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Dfn_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "dfn", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Dialog_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "dialog", opntagTk_x);
    this.contCat$ = ContCat.flow;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Kbd_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "kbd", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Label_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "label", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.interactive | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Legend_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "legend", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Map_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "map", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Mark_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "mark", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Meter_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "meter", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.labelable | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Option_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "option", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Optgroup_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "optgroup", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Output_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "output", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable |
      ContCat.form_associated | ContCat.labelable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Picture_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "picture", opntagTk_x);
    this.contCat$ = ContCat.embedded;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Progress_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "progress", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable | ContCat.labelable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Q_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "q", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Rp_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "rp", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Rt_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "rt", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Samp_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "samp", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Selectedcontent_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "selectedcontent", opntagTk_x);
    this.contCat$ = ContCat.phrasing;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Slot_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "slot", opntagTk_x);
    this.contCat$ = ContCat.phrasing;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Span_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "span", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Sub_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "sub", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Sup_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "sup", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Time_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "time", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Var_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "var", opntagTk_x);
    this.contCat$ = ContCat.phrasing | ContCat.palpable;
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Video_El extends OrdinaryCtnrEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "video", opntagTk_x);
    this.contCat$ = ContCat.embedded;
    if (this.attrs_$.hasAn("controls")) {
      this.contCat$ |= ContCat.interactive | ContCat.palpable;
    }
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}
/*64----------------------------------------------------------*/
/* [SVG elements by category](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element#svg_elements_by_category) */

/** @final */
export class A_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg a", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Animate_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg animate", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class AnimateMotion_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg animatemotion", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class AnimateTransform_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg animatetransform", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Circle_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg circle", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class ClipPath_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg clippath", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Defs_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg defs", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Ellipse_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg ellipse", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeBlend_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg feblend", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeColorMatrix_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fecolormatrix", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeComponentTransfer_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fecomponenttransfer", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeComposite_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fecomposite", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeConvolveMatrix_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg feconvolvematrix", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeDiffuseLighting_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fediffuselighting", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeDisplacementMap_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fedisplacementmap", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeDistantLight_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fedistantlight", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeDropShadow_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fedropshadow", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeFlood_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg feflood", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeFuncA_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fefunca", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeFuncB_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fefuncb", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeFuncG_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fefuncg", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeFuncR_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fefuncr", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeGaussianBlur_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fegaussianblur", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeImage_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg feimage", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeMerge_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg femerge", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeMergeNode_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg femergenode", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeMorphology_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg femorphology", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeOffset_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg feoffset", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FePointLight_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fepointlight", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeSpotLight_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fespotlight", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeSpecularLighting_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fespecularlighting", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeTile_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg fetile", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class FeTurbulence_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg feturbulence", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Filter_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg filter", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class G_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg g", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Image_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg image", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Line_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg line", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class LinearGradient_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg lineargradient", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Marker_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg marker", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Mask_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg mask", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Metadata_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg metadata", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Mpath_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg mpath", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Path_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg path", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Pattern_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg pattern", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Polygon_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg polygon", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Polyline_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg polyline", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class RadialGradient_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg radialgradient", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Rect_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg rect", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Script_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg script", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Set_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg set", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Stop_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg stop", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Style_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg style", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Svg_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg svg", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Switch_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg switch", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Symbol_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg symbol", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Text_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg text", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class TextPath_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg textpath", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Tspan_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg tspan", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Use_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg use", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class View_SVG extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "svg view", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}
/*64----------------------------------------------------------*/
/* [MathML elements](https://developer.mozilla.org/en-US/docs/Web/MathML/Reference/Element) */

/** @final */
export class Annotation_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math annotation", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Error_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math merror", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Frac_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mfrac", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Math_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math math", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Multiscripts_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mmultiscripts", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Over_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mover", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Padded_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mpadded", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Phantom_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mphantom", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Prescripts_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mprescripts", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Root_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mroot", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Row_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mrow", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Semantics_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math semantics", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Space_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mspace", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Sqrt_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math msqrt", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Style_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mstyle", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Sub_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math msub", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Subsup_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math msubsup", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Sup_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math msup", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Table_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mtable", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Td_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mtd", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Tr_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math mtr", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Under_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math munder", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}

/** @final */
export class Underover_MathML extends OrdinaryForeignEl {
  private constructor(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    super(insmod_x, "math munderover", opntagTk_x);
  }
  /**
   * @const @param insmod_x
   * @const @param opntagTk_x
   */
  static create(insmod_x: Insmod, opntagTk_x: HTMLTk) {
    const ret = new this(insmod_x, opntagTk_x);
    ret.observeTheme();
    return ret;
  }
}
/*80--------------------------------------------------------------------------*/
