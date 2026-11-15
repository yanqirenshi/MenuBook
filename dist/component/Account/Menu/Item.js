"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = Item;
var React = _interopRequireWildcard(require("react"));
var _Box = _interopRequireDefault(require("@mui/material/Box"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// 選択中とホバー中の白い枠の周りの縁取りの太さ (px)。
var ITEM_BORDER = 4;
function Item(props) {
  var item = props.data;
  var is_selected = props.selected;
  var _onClick = props.onClick;
  var theme_color = props.theme_color;
  var _React$useState = React.useState(false),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    is_hover = _React$useState2[0],
    setIsHover = _React$useState2[1];
  var is_expanded = is_hover || is_selected;
  return /*#__PURE__*/React.createElement(_Box["default"], {
    title: item.label,
    sx: {
      width: boxWidth(is_hover, is_selected, 33),
      // 利用側の box-sizing に左右されないように、border-box に固定する。
      boxSizing: 'border-box',
      // 選択中とホバー中は、白い枠を 33px にし、その周りに 4px の縁取り (外の枠の背景) を付ける。
      // そのぶん外の枠を上下に 4px ずつ広げ (41px)、上下の margin -4px で打ち消して、
      // 1 行の高さは 33px のままにする (ホバーしても、並びがずれない)。
      // 上下に広げず 33px の中に padding 4px を取ると、白い枠が 25px になり、文字の上下の余白がほぼ 0 になる。
      height: is_expanded ? 33 + ITEM_BORDER * 2 : 33,
      // margin は、数値で渡すと MUI の spacing (8px 単位) になるので、px の文字列で渡す。
      marginTop: is_expanded ? "-".concat(ITEM_BORDER, "px") : 0,
      marginBottom: is_expanded ? "-".concat(ITEM_BORDER, "px") : 0,
      padding: "".concat(ITEM_BORDER, "px"),
      background: "rgba(".concat(theme_color.r, ", ").concat(theme_color.g, ", ").concat(theme_color.b, ", 1.0)"),
      borderRadius: '5px',
      marginLeft: 'auto',
      marginRight: 'auto'
    },
    onClick: function onClick() {
      return _onClick(item);
    },
    onMouseEnter: function onMouseEnter() {
      return setIsHover(true);
    },
    onMouseLeave: function onMouseLeave() {
      return setIsHover(false);
    }
  }, /*#__PURE__*/React.createElement(_Box["default"], {
    sx: {
      background: background(is_hover, is_selected, theme_color),
      width: boxWidth(is_hover, is_selected, '100%'),
      height: '100%',
      boxSizing: 'border-box',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: item.icon && is_expanded ? '8px' : 0,
      borderRadius: '4px',
      padding: is_expanded ? '0px 11px 0px 11px' : 0,
      color: color(is_hover, is_selected, theme_color),
      whiteSpace: 'nowrap',
      fontWeight: 'bold'
    }
  }, item.icon && /*#__PURE__*/React.createElement("img", {
    src: item.icon,
    alt: item.label,
    style: {
      width: 18,
      height: 18,
      // 利用側のリセット CSS (img { max-width: 100% } など) で
      // アイコンが縮んだり、幅の計算から外れたりしないようにする。
      maxWidth: 'none',
      flexShrink: 0,
      display: 'block',
      // 背景が紫(未選択)のときは白っぽく、白背景(選択中)のときは元の色に
      filter: is_selected ? 'none' : 'invert(1) brightness(1.5)'
    }
  }), item.icon ? is_expanded && item.label : is_expanded ? item.label : item.label.substring(0, 1)));
}

// 選択中とホバー中は、中身(アイコン・文字・padding)がちょうど収まる幅にする。
// fit-content だと、メニューの幅で頭を抑えられたときに最小幅まで縮み、
// 足りないぶんが左右の padding から削られる。
function boxWidth(is_hover, is_selected, normal) {
  return is_hover || is_selected ? 'max-content' : normal;
}
function color(is_hover, is_selected, theme_color) {
  if (is_selected) return "rgba(".concat(theme_color.r, ", ").concat(theme_color.g, ", ").concat(theme_color.b, ", 1.0)");
  return '#ffffff';
}
function background(is_hover, is_selected, theme_color) {
  if (is_selected) return '#ffffff';
  return "rgba(".concat(theme_color.r, ", ").concat(theme_color.g, ", ").concat(theme_color.b, ", 1.0)");
}