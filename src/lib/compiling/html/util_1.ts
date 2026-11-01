/** 80**************************************************************************
 * @module lib/compiling/html/util_1
 * @license MIT
 ******************************************************************************/

import { INOUT } from "@fe-src/preNs.ts";
import { assert } from "../../util.ts";
import type { SortedSn_id } from "../util.ts";
import type { Insmod } from "./alias.ts";
import type { HTMLTk } from "./HTMLTk.ts";
import { HTMLTok } from "./HTMLTok.ts";
import { Colgroup_El } from "./stnode/Colgroup_El.ts";
import { Unknown_El } from "./stnode/CtnrEl.ts";
import { Elment } from "./stnode/Elment.ts";
import {
  A_SVG,
  Abbr_El,
  Animate_SVG,
  AnimateMotion_SVG,
  AnimateTransform_SVG,
  Annotation_MathML,
  Audio_El,
  Bdi_El,
  Bdo_El,
  Canvas_El,
  Circle_SVG,
  Cite_El,
  ClipPath_SVG,
  Data_El,
  Defs_SVG,
  Dfn_El,
  Dialog_El,
  Ellipse_SVG,
  Error_MathML,
  FeBlend_SVG,
  FeColorMatrix_SVG,
  FeComponentTransfer_SVG,
  FeComposite_SVG,
  FeConvolveMatrix_SVG,
  FeDiffuseLighting_SVG,
  FeDisplacementMap_SVG,
  FeDistantLight_SVG,
  FeDropShadow_SVG,
  FeFlood_SVG,
  FeFuncA_SVG,
  FeFuncB_SVG,
  FeFuncG_SVG,
  FeFuncR_SVG,
  FeGaussianBlur_SVG,
  FeImage_SVG,
  FeMerge_SVG,
  FeMergeNode_SVG,
  FeMorphology_SVG,
  FeOffset_SVG,
  FePointLight_SVG,
  FeSpecularLighting_SVG,
  FeSpotLight_SVG,
  FeTile_SVG,
  FeTurbulence_SVG,
  Filter_SVG,
  Frac_MathML,
  G_SVG,
  Image_SVG,
  Kbd_El,
  Label_El,
  Legend_El,
  Line_SVG,
  LinearGradient_SVG,
  Map_El,
  Mark_El,
  Marker_SVG,
  Mask_SVG,
  Math_MathML,
  Metadata_SVG,
  Meter_El,
  Mpath_SVG,
  Multiscripts_MathML,
  Optgroup_El,
  Option_El,
  Output_El,
  Over_MathML,
  Padded_MathML,
  Path_SVG,
  Pattern_SVG,
  Phantom_MathML,
  Picture_El,
  Polygon_SVG,
  Polyline_SVG,
  Prescripts_MathML,
  Progress_El,
  Q_El,
  RadialGradient_SVG,
  Rect_SVG,
  Root_MathML,
  Row_MathML,
  Rp_El,
  Rt_El,
  Samp_El,
  Script_SVG,
  Selectedcontent_El,
  Semantics_MathML,
  Set_SVG,
  Slot_El,
  Space_MathML,
  Span_El,
  Sqrt_MathML,
  Stop_SVG,
  Style_MathML,
  Style_SVG,
  Sub_El,
  Sub_MathML,
  Subsup_MathML,
  Sup_El,
  Sup_MathML,
  Svg_SVG,
  Switch_SVG,
  Symbol_SVG,
  Table_MathML,
  Td_MathML,
  Text_SVG,
  TextPath_SVG,
  Time_El,
  Tr_MathML,
  Tspan_SVG,
  Under_MathML,
  Underover_MathML,
  Use_SVG,
  Var_El,
  Video_El,
  View_SVG,
} from "./stnode/OrdinaryCtnrEl.ts";
import { P_El } from "./stnode/P_El.ts";
import {
  Address_El,
  AnnotationXml_MathML,
  Article_El,
  Aside_El,
  Blockquote_El,
  Button_El,
  Caption_El,
  Code_El,
  Dd_El,
  Del_El,
  Desc_SVG,
  Details_El,
  Div_El,
  Dl_El,
  Dt_El,
  Fieldset_El,
  Figcaption_El,
  Figure_El,
  Footer_El,
  ForeignObject_SVG,
  Form_El,
  H1_El,
  H2_El,
  H3_El,
  H4_El,
  H5_El,
  H6_El,
  Header_El,
  Hgroup_El,
  I_MathML,
  Iframe_El,
  Ins_El,
  Li_El,
  Main_El,
  Menu_El,
  N_MathML,
  Nav_El,
  Noscript_El,
  O_MathML,
  Object_El,
  Ol_El,
  Pre_El,
  S_MathML,
  Script_El,
  Search_El,
  Section_El,
  Select_El,
  Style_El,
  Summary_El,
  Table_El,
  Td_El,
  Template_El,
  Text_MathML,
  Textarea_El,
  Tfoot_El,
  Th_El,
  Thead_El,
  Title_El,
  Title_SVG,
  Ul_El,
} from "./stnode/SpecialCtnrEl.ts";
import {
  Area_El,
  Base_El,
  Br_El,
  Col_El,
  Embed_El,
  Hr_El,
  Img_El,
  Input_El,
  Link_El,
  Meta_El,
  Source_El,
  Track_El,
  Wbr_El,
} from "./stnode/SpecialVoidEl.ts";
import { Tbody_El } from "./stnode/Tbody_El.ts";
import { Tr_El } from "./stnode/Tr_El.ts";
import type { Tag_LI } from "./util.ts";
/*80--------------------------------------------------------------------------*/

/**
 * @const @param insmod_x
 * @headconst @param tk_x
 * @headconst @param unrelSn_ss_x
 * @headconst @param reusdSn_ss_x
 */
export const createEl = (
  insmod_x: Insmod,
  tk_x: HTMLTk,
  unrelSn_ss_x: SortedSn_id,
  reusdSn_ss_x: SortedSn_id,
): Elment => {
  /*#static*/ if (INOUT) {
    /* Not always `isOpntag`, e.g. `</br>` (although it's an error). */
    assert(tk_x.value === HTMLTok.tag);
  }
  const tn_ = (tk_x.lexdInfo as Tag_LI).tagname_s;
  for (const sn of unrelSn_ss_x) {
    if (
      tk_x.sntStrtLoc.posE(sn.sntStrtLoc) &&
      sn instanceof Elment && tn_ === sn.tagname
    ) {
      unrelSn_ss_x.rmv(sn);
      reusdSn_ss_x.add(sn);
      return sn;
    }
  }

  /* deno-fmt-ignore */ switch (tn_) {
      /* SpecialVoidEl */
      case "area": return Area_El.create(insmod_x, tk_x);
      case "base": return Base_El.create(insmod_x, tk_x);
      case "br": return Br_El.create(insmod_x, tk_x);
      case "col": return Col_El.create(insmod_x, tk_x);
      case "embed": return Embed_El.create(insmod_x, tk_x);
      case "hr": return Hr_El.create(insmod_x, tk_x);
      case "img": return Img_El.create(insmod_x, tk_x);
      case "image": return Img_El.create(insmod_x, tk_x); // will `setErr()` in the caller
      case "input": return Input_El.create(insmod_x, tk_x);
      case "link": return Link_El.create(insmod_x, tk_x);
      case "meta": return Meta_El.create(insmod_x, tk_x);
      case "source": return Source_El.create(insmod_x, tk_x);
      case "track": return Track_El.create(insmod_x, tk_x);
      case "wbr": return Wbr_El.create(insmod_x, tk_x);
      /* ~ */

      /* SpecialCtnrEl */
      case "address": return Address_El.create(insmod_x, tk_x);
      case "article": return Article_El.create(insmod_x, tk_x);
      case "aside": return Aside_El.create(insmod_x, tk_x);
      case "blockquote": return Blockquote_El.create(insmod_x, tk_x);
      case "button": return Button_El.create(insmod_x, tk_x);
      case "caption": return Caption_El.create(insmod_x, tk_x);
      case "cite": return Cite_El.create(insmod_x, tk_x);
      case "code": return Code_El.create(insmod_x, tk_x);
      case "colgroup": return Colgroup_El.create(insmod_x, tk_x);
      case "dd": return Dd_El.create(insmod_x, tk_x);
      case "del": return Del_El.create(insmod_x, tk_x);
      case "details": return Details_El.create(insmod_x, tk_x);
      case "div": return Div_El.create(insmod_x, tk_x);
      case "dl": return Dl_El.create(insmod_x, tk_x);
      case "dt": return Dt_El.create(insmod_x, tk_x);
      case "fieldset": return Fieldset_El.create(insmod_x, tk_x);
      case "figcaption": return Figcaption_El.create(insmod_x, tk_x);
      case "figure": return Figure_El.create(insmod_x, tk_x);
      case "footer": return Footer_El.create(insmod_x, tk_x);
      case "form": return Form_El.create(insmod_x, tk_x);
      case "h1": return H1_El.create(insmod_x, tk_x);
      case "h2": return H2_El.create(insmod_x, tk_x);
      case "h3": return H3_El.create(insmod_x, tk_x);
      case "h4": return H4_El.create(insmod_x, tk_x);
      case "h5": return H5_El.create(insmod_x, tk_x);
      case "h6": return H6_El.create(insmod_x, tk_x);
      case "header": return Header_El.create(insmod_x, tk_x);
      case "hgroup": return Hgroup_El.create(insmod_x, tk_x);
      case "iframe": return Iframe_El.create(insmod_x, tk_x);
      case "ins": return Ins_El.create(insmod_x, tk_x);
      case "li": return Li_El.create(insmod_x, tk_x);
      case "main": return Main_El.create(insmod_x, tk_x);
      case "menu": return Menu_El.create(insmod_x, tk_x);
      case "nav": return Nav_El.create(insmod_x, tk_x);
      case "noscript": return Noscript_El.create(insmod_x, tk_x);
      case "object": return Object_El.create(insmod_x, tk_x);
      case "ol": return Ol_El.create(insmod_x, tk_x);
      case "p": return P_El.create(insmod_x, tk_x);
      case "pre": return Pre_El.create(insmod_x, tk_x);
      case "script": return Script_El.create(insmod_x, tk_x);
      case "search": return Search_El.create(insmod_x, tk_x);
      case "section": return Section_El.create(insmod_x, tk_x);
      case "select": return Select_El.create(insmod_x, tk_x);
      case "style": return Style_El.create(insmod_x, tk_x);
      case "summary": return Summary_El.create(insmod_x, tk_x);
      case "table": return Table_El.create(insmod_x, tk_x);
      case "tbody": return Tbody_El.create(insmod_x, tk_x);
      case "td": return Td_El.create(insmod_x, tk_x);
      case "template": return Template_El.create(insmod_x, tk_x);
      case "textarea": return Textarea_El.create(insmod_x, tk_x);
      case "tfoot": return Tfoot_El.create(insmod_x, tk_x);
      case "th": return Th_El.create(insmod_x, tk_x);
      case "thead": return Thead_El.create(insmod_x, tk_x);
      case "title": return Title_El.create(insmod_x, tk_x);
      case "tr": return Tr_El.create(insmod_x, tk_x);
      case "ul": return Ul_El.create(insmod_x, tk_x);
      
      case "svg foreignObject": return ForeignObject_SVG.create(insmod_x, tk_x);
      case "svg desc": return Desc_SVG.create(insmod_x, tk_x);
      case "svg title": return Title_SVG.create(insmod_x, tk_x);

      case "math mi": return I_MathML.create(insmod_x, tk_x);
      case "math mo": return O_MathML.create(insmod_x, tk_x);
      case "math mn": return N_MathML.create(insmod_x, tk_x);
      case "math ms": return S_MathML.create(insmod_x, tk_x);
      case "math mtext": return Text_MathML.create(insmod_x, tk_x);
      case "math annotation-xml": return AnnotationXml_MathML.create(insmod_x, tk_x);
      /* ~ */

      /* OrdinaryCtnrEl */
      case "abbr": return Abbr_El.create(insmod_x, tk_x);
      case "audio": return Audio_El.create(insmod_x, tk_x);
      case "bdi": return Bdi_El.create(insmod_x, tk_x);
      case "bdo": return Bdo_El.create(insmod_x, tk_x);
      case "canvas": return Canvas_El.create(insmod_x, tk_x);
      case "data": return Data_El.create(insmod_x, tk_x);
      case "dfn": return Dfn_El.create(insmod_x, tk_x);
      case "dialog": return Dialog_El.create(insmod_x, tk_x);
      case "kbd": return Kbd_El.create(insmod_x, tk_x);
      case "label": return Label_El.create(insmod_x, tk_x);
      case "legend": return Legend_El.create(insmod_x, tk_x);
      case "map": return Map_El.create(insmod_x, tk_x);
      case "mark": return Mark_El.create(insmod_x, tk_x);
      case "meter": return Meter_El.create(insmod_x, tk_x);
      case "option": return Option_El.create(insmod_x, tk_x);
      case "optgroup": return Optgroup_El.create(insmod_x, tk_x);
      case "output": return Output_El.create(insmod_x, tk_x);
      case "picture": return Picture_El.create(insmod_x, tk_x);
      case "progress": return Progress_El.create(insmod_x, tk_x);
      case "q": return Q_El.create(insmod_x, tk_x);
      case "rp": return Rp_El.create(insmod_x, tk_x);
      case "rt": return Rt_El.create(insmod_x, tk_x);
      case "samp": return Samp_El.create(insmod_x, tk_x);
      case "selectedcontent": return Selectedcontent_El.create(insmod_x, tk_x);
      case "slot": return Slot_El.create(insmod_x, tk_x);
      case "span": return Span_El.create(insmod_x, tk_x);
      case "sub": return Sub_El.create(insmod_x, tk_x);
      case "sup": return Sup_El.create(insmod_x, tk_x);
      case "time": return Time_El.create(insmod_x, tk_x);
      case "var": return Var_El.create(insmod_x, tk_x);
      case "video": return Video_El.create(insmod_x, tk_x);
      
      /* 2 OrdinaryForeignEl ("void") */
      case "svg animate": return Animate_SVG.create(insmod_x, tk_x);
      case "svg animatemotion": return AnimateMotion_SVG.create(insmod_x, tk_x);
      case "svg animatetransform": return AnimateTransform_SVG.create(insmod_x, tk_x);
      case "svg circle": return Circle_SVG.create(insmod_x, tk_x);
      case "svg ellipse": return Ellipse_SVG.create(insmod_x, tk_x);
      case "svg line": return Line_SVG.create(insmod_x, tk_x);
      case "svg feblend": return FeBlend_SVG.create(insmod_x, tk_x);
      case "svg fecolormatrix": return FeColorMatrix_SVG.create(insmod_x, tk_x);
      case "svg fecomposite": return FeComposite_SVG.create(insmod_x, tk_x);
      case "svg feconvolvematrix": return FeConvolveMatrix_SVG.create(insmod_x, tk_x);
      case "svg fedisplacementmap": return FeDisplacementMap_SVG.create(insmod_x, tk_x);
      case "svg fedistantlight": return FeDistantLight_SVG.create(insmod_x, tk_x);
      case "svg fedropshadow": return FeDropShadow_SVG.create(insmod_x, tk_x);
      case "svg feflood": return FeFlood_SVG.create(insmod_x, tk_x);
      case "svg fegaussianblur": return FeGaussianBlur_SVG.create(insmod_x, tk_x);
      case "svg feimage": return FeImage_SVG.create(insmod_x, tk_x);
      case "svg femergenode": return FeMergeNode_SVG.create(insmod_x, tk_x);
      case "svg femorphology": return FeMorphology_SVG.create(insmod_x, tk_x);
      case "svg feoffset": return FeOffset_SVG.create(insmod_x, tk_x);
      case "svg fepointlight": return FePointLight_SVG.create(insmod_x, tk_x);
      case "svg fespotlight": return FeSpotLight_SVG.create(insmod_x, tk_x);
      case "svg fetile": return FeTile_SVG.create(insmod_x, tk_x);
      case "svg feturbulence": return FeTurbulence_SVG.create(insmod_x, tk_x);
      case "svg image": return Image_SVG.create(insmod_x, tk_x);
      case "svg mpath": return Mpath_SVG.create(insmod_x, tk_x);
      case "svg path": return Path_SVG.create(insmod_x, tk_x);
      case "svg polygon": return Polygon_SVG.create(insmod_x, tk_x);
      case "svg polyline": return Polyline_SVG.create(insmod_x, tk_x);
      case "svg rect": return Rect_SVG.create(insmod_x, tk_x);
      case "svg set": return Set_SVG.create(insmod_x, tk_x);
      case "svg stop": return Stop_SVG.create(insmod_x, tk_x);
      case "svg use": return Use_SVG.create(insmod_x, tk_x);
      case "svg view": return View_SVG.create(insmod_x, tk_x);
      /* 2 ~ */

      /* 2 OrdinaryForeignEl */
      case "svg a": return A_SVG.create(insmod_x, tk_x);
      case "svg clippath": return ClipPath_SVG.create(insmod_x, tk_x);
      case "svg defs": return Defs_SVG.create(insmod_x, tk_x);
      case "svg fecomponenttransfer": return FeComponentTransfer_SVG.create(insmod_x, tk_x);
      case "svg fediffuselighting": return FeDiffuseLighting_SVG.create(insmod_x, tk_x);
      case "svg fefunca": return FeFuncA_SVG.create(insmod_x, tk_x);
      case "svg fefuncb": return FeFuncB_SVG.create(insmod_x, tk_x);
      case "svg fefuncg": return FeFuncG_SVG.create(insmod_x, tk_x);
      case "svg fefuncr": return FeFuncR_SVG.create(insmod_x, tk_x);
      case "svg femerge": return FeMerge_SVG.create(insmod_x, tk_x);
      case "svg fespecularlighting": return FeSpecularLighting_SVG.create(insmod_x, tk_x);
      case "svg filter": return Filter_SVG.create(insmod_x, tk_x);
      case "svg g": return G_SVG.create(insmod_x, tk_x);
      case "svg lineargradient": return LinearGradient_SVG.create(insmod_x, tk_x);
      case "svg marker": return Marker_SVG.create(insmod_x, tk_x);
      case "svg mask": return Mask_SVG.create(insmod_x, tk_x);
      case "svg metadata": return Metadata_SVG.create(insmod_x, tk_x);
      case "svg pattern": return Pattern_SVG.create(insmod_x, tk_x);
      case "svg radialgradient": return RadialGradient_SVG.create(insmod_x, tk_x);
      case "svg script": return Script_SVG.create(insmod_x, tk_x);
      case "svg style": return Style_SVG.create(insmod_x, tk_x);
      case "svg svg": return Svg_SVG.create(insmod_x, tk_x);
      case "svg switch": return Switch_SVG.create(insmod_x, tk_x);
      case "svg symbol": return Symbol_SVG.create(insmod_x, tk_x);
      case "svg text": return Text_SVG.create(insmod_x, tk_x);
      case "svg textpath": return TextPath_SVG.create(insmod_x, tk_x);
      case "svg tspan": return Tspan_SVG.create(insmod_x, tk_x);

      case "math annotation": return Annotation_MathML.create(insmod_x, tk_x);
      case "math merror": return Error_MathML.create(insmod_x, tk_x);
      case "math mfrac": return Frac_MathML.create(insmod_x, tk_x);
      case "math math": return Math_MathML.create(insmod_x, tk_x);
      case "math mmultiscripts": return Multiscripts_MathML.create(insmod_x, tk_x);
      case "math mover": return Over_MathML.create(insmod_x, tk_x);
      case "math mpadded": return Padded_MathML.create(insmod_x, tk_x);
      case "math mphantom": return Phantom_MathML.create(insmod_x, tk_x);
      case "math mprescripts": return Prescripts_MathML.create(insmod_x, tk_x);
      case "math mroot": return Root_MathML.create(insmod_x, tk_x);
      case "math mrow": return Row_MathML.create(insmod_x, tk_x);
      case "math semantics": return Semantics_MathML.create(insmod_x, tk_x);
      case "math mspace": return Space_MathML.create(insmod_x, tk_x);
      case "math msqrt": return Sqrt_MathML.create(insmod_x, tk_x);
      case "math mstyle": return Style_MathML.create(insmod_x, tk_x);
      case "math msub": return Sub_MathML.create(insmod_x, tk_x);
      case "math msubsup": return Subsup_MathML.create(insmod_x, tk_x);
      case "math msup": return Sup_MathML.create(insmod_x, tk_x);
      case "math mtable": return Table_MathML.create(insmod_x, tk_x);
      case "math mtd": return Td_MathML.create(insmod_x, tk_x);
      case "math mtr": return Tr_MathML.create(insmod_x, tk_x);
      case "math munder": return Under_MathML.create(insmod_x, tk_x);
      case "math munderover": return Underover_MathML.create(insmod_x, tk_x);
      /* 2 ~ */
      /* ~ */

      default: return Unknown_El.create(insmod_x,(tk_x.lexdInfo as Tag_LI).tagname_s, tk_x);
    }
  //jjjj TOCLEANUP
  // return /*#static*/ DEBUG ? fail("Should not run here!") : Elment.mock(tk_x);
};
/*80--------------------------------------------------------------------------*/
