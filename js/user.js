var GUI;
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/components/dash-appearance/appearance.jsx"
/*!*******************************************************!*\
  !*** ./src/components/dash-appearance/appearance.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _containers_modal_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../containers/modal.jsx */ "./src/containers/modal.jsx");
/* harmony import */ var _lib_dash_api__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/dash-api */ "./src/lib/dash-api.js");
/* harmony import */ var _lib_gradient_maker__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/gradient-maker */ "./src/lib/gradient-maker.js");
/* harmony import */ var _dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../dash-framed-avatar/framed-avatar.jsx */ "./src/components/dash-framed-avatar/framed-avatar.jsx");
/* harmony import */ var _appearance_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./appearance.css */ "./src/components/dash-appearance/appearance.css");
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;








const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_3__.defineMessages)({
  title: {
    "id": "dash.appearance.title",
    "defaultMessage": "Appearance"
  },
  point: {
    "id": "dash.appearance.point",
    "defaultMessage": "Color stop {number}"
  }
});
const initialParts = gradient => gradient ? gradient.stops.map(stop => ({
  c: stop.color.length === 4 ? "#".concat(stop.color.slice(1).split('').map(char => char + char).join('')) : stop.color,
  p: parseFloat(stop.position)
})) : [{
  c: '#855cd6',
  p: 0
}, {
  c: '#ffab19',
  p: 100
}];
const makeGradient = _ref => {
  let custom = _ref.custom,
    dir = _ref.dir,
    parts = _ref.parts;
  return custom ? {
    type: 'linear',
    angle: dir,
    stops: (0,_lib_gradient_maker__WEBPACK_IMPORTED_MODULE_6__.sortedParts)(parts).map(_ref2 => {
      let c = _ref2.c,
        p = _ref2.p;
      return {
        color: c,
        position: "".concat(p, "%")
      };
    })
  } : null;
};
const frameName = frame => {
  switch (frame) {
    case frame.id === 'blocks':
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        id: "dash.appearance.blocks",
        defaultMessage: "Blocks"
      });
    case frame.id === 'dashy':
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        id: "dash.appearance.dashy",
        defaultMessage: "Dashy"
      });
    case frame.id === 'thorny-core':
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        id: "dash.appearance.thorny",
        defaultMessage: "Thorny Core"
      });
    case frame.id === 'costume-editor':
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        id: "dash.appearance.costumeEditor",
        defaultMessage: "Costume Editor"
      }), ' (', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        defaultMessage: "by {author}",
        id: "tw.studioview.authorAttribution",
        values: {
          author: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
            href: "user#".concat(frame.author.id),
            target: "_blank",
            rel: "noreferrer"
          }, frame.author.username)
        }
      }), ')');
    case frame.id === 'googly-eyes':
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        id: "dash.appearance.googlyEyes",
        defaultMessage: "Googly Eyes"
      }), ' (', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        defaultMessage: "by {author}",
        id: "tw.studioview.authorAttribution",
        values: {
          author: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
            href: "user#".concat(frame.author.id),
            target: "_blank",
            rel: "noreferrer"
          }, frame.author.username)
        }
      }), ')');
    case frame.id === 'card':
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        id: "dash.appearance.card",
        defaultMessage: "Card"
      }), ' (', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        defaultMessage: "by {author}",
        id: "tw.studioview.authorAttribution",
        values: {
          author: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
            href: "user#".concat(frame.author.id),
            target: "_blank",
            rel: "noreferrer"
          }, frame.author.username)
        }
      }), ')');
    default:
      return frame.name || frame.id.replace(/[-_]+/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
  }
};
class Appearance extends react__WEBPACK_IMPORTED_MODULE_2__.Component {
  constructor(props) {
    super(props);
    const _props$user$profile = props.user.profile,
      gradient = _props$user$profile.gradient,
      avatarFrame = _props$user$profile.avatarFrame;
    this.state = {
      custom: Boolean(gradient),
      dir: gradient ? gradient.angle : 90,
      parts: initialParts(gradient),
      selected: 0,
      frame: avatarFrame || null,
      frames: [],
      listStatus: 'loading',
      error: null,
      saving: false
    };
    this.savedGradient = JSON.stringify(makeGradient(this.state));
    this.savedFrame = avatarFrame || null;
    this.rail = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createRef();
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleLoadFrames', 'handleToggleCustom', 'handleSelectFrame', 'handleSelectPoint', 'handleDragStart', 'handleDragMove', 'handleSetColor', 'handleSetPosition', 'handleSetAngle', 'handleAddPoint', 'handleRemovePoint', 'handleClose', 'handleSave']);
  }
  componentDidMount() {
    this.mounted = true;
    this.handleLoadFrames();
  }
  componentWillUnmount() {
    this.mounted = false;
    this.catalog.abort();
  }
  async handleLoadFrames() {
    if (this.catalog) this.catalog.abort();
    this.catalog = new AbortController();
    this.setState({
      listStatus: 'loading'
    });
    try {
      const frames = [];
      let total;
      do {
        const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_5__.requestDashApi)("/avatar-frames?limit=40&offset=".concat(frames.length), {
          signal: this.catalog.signal
        });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (!data.ok || !Array.isArray(data.avatarFrames)) throw new Error();
        frames.push(...data.avatarFrames);
        total = data.total;
        if (!data.avatarFrames.length) break;
      } while (frames.length < total);
      if (this.mounted) this.setState({
        frames,
        listStatus: 'ready'
      });
    } catch (error) {
      if (this.mounted && error.name !== 'AbortError') this.setState({
        listStatus: 'error'
      });
    }
  }
  handleToggleCustom(event) {
    this.setState({
      custom: event.target.checked
    });
  }
  handleSelectFrame(event) {
    this.setState({
      frame: event.currentTarget.value || null
    });
  }
  isFrameAuthor(frameId) {
    const frame = this.state.frames.find(option => String(option.id) === String(frameId));
    return Boolean(frame && frame.author && frame.author.id === this.props.user.id);
  }
  handleSelectPoint(event) {
    this.setState({
      selected: Number(event.currentTarget.dataset.index)
    });
  }
  handleDragStart(event) {
    if (event.button !== 0 || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    this.handleSelectPoint(event);
  }
  handleDragMove(event) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const _this$rail$current$ge = this.rail.current.getBoundingClientRect(),
      left = _this$rail$current$ge.left,
      width = _this$rail$current$ge.width;
    if (width) {
      this.editPart(Number(event.currentTarget.dataset.index), {
        p: Math.round((0,_lib_gradient_maker__WEBPACK_IMPORTED_MODULE_6__.pointerPercent)(event.clientX, left, width))
      });
    }
  }
  editPart(index, change) {
    this.setState(previous => ({
      parts: previous.parts.map((part, i) => i === index ? _objectSpread(_objectSpread({}, part), change) : part)
    }));
  }
  handleSetColor(event) {
    this.editPart(this.state.selected, {
      c: event.target.value
    });
  }
  handleSetPosition(event) {
    this.editPart(this.state.selected, {
      p: Number(event.target.value)
    });
  }
  handleSetAngle(event) {
    this.setState({
      dir: Number(event.target.value)
    });
  }
  handleAddPoint() {
    this.setState(_ref3 => {
      let parts = _ref3.parts,
        selected = _ref3.selected;
      if (parts.length >= 6) return null;
      const positions = [0, ...(0,_lib_gradient_maker__WEBPACK_IMPORTED_MODULE_6__.sortedParts)(parts).map(part => part.p), 100];
      let gap = 0;
      for (let i = 1; i < positions.length - 1; i++) {
        if (positions[i + 1] - positions[i] > positions[gap + 1] - positions[gap]) gap = i;
      }
      const p = Math.round((positions[gap] + positions[gap + 1]) / 2);
      return {
        parts: [...parts, {
          c: parts[selected].c,
          p
        }],
        selected: parts.length
      };
    });
  }
  handleRemovePoint() {
    this.setState(_ref4 => {
      let parts = _ref4.parts,
        selected = _ref4.selected;
      return parts.length > 2 ? {
        parts: parts.filter((part, index) => index !== selected),
        selected: Math.max(0, selected - 1)
      } : null;
    });
  }
  handleClose() {
    if (!this.inFlight) this.props.onClose();
  }
  async handleSave() {
    const frame = this.state.frame;
    const canSaveFrame = this.props.canSave || this.isFrameAuthor(frame);
    const frameChanged = frame !== this.savedFrame;
    const gradient = makeGradient(this.state);
    const gradientChanged = JSON.stringify(gradient) !== this.savedGradient;
    if (this.inFlight || !this.props.canSave && (!canSaveFrame || !frameChanged)) return;
    this.inFlight = true;
    this.setState({
      saving: true,
      error: null
    });
    const changes = [];
    if (this.props.canSave && gradientChanged) changes.push(['set-gradient', {
      gradient
    }]);
    if (canSaveFrame && frameChanged) changes.push(['set-avatar-frame', {
      avatarFrame: frame
    }]);
    let applied = 0;
    try {
      for (const _ref5 of changes) {
        var _data$user;
        var _ref6 = _slicedToArray(_ref5, 2);
        const endpoint = _ref6[0];
        const body = _ref6[1];
        const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_5__.requestDashApi)("/users/".concat(endpoint), {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        });
        const data = await response.json();
        if (!response.ok || !data.ok || String((_data$user = data.user) === null || _data$user === void 0 ? void 0 : _data$user.id) !== String(this.props.user.id)) throw new Error();
        if (!this.mounted) return;
        if (endpoint === 'set-gradient') this.savedGradient = JSON.stringify(gradient);else this.savedFrame = frame;
        this.props.onSaved(data.user);
        applied++;
      }
      if (this.mounted) {
        if (!this.props.canSave && gradientChanged) {
          this.setState({
            error: 'frame-saved-gradient-requires-support'
          });
        } else {
          this.props.onClose();
        }
      }
    } catch (_unused) {
      if (this.mounted) this.setState({
        error: applied ? 'partial' : 'failed'
      });
    } finally {
      this.inFlight = false;
      if (this.mounted) this.setState({
        saving: false
      });
    }
  }
  render() {
    const _this$props = this.props,
      avatarBackground = _this$props.avatarBackground,
      avatarSrc = _this$props.avatarSrc,
      intl = _this$props.intl,
      user = _this$props.user;
    const _this$state = this.state,
      custom = _this$state.custom,
      dir = _this$state.dir,
      error = _this$state.error,
      frame = _this$state.frame,
      frames = _this$state.frames,
      listStatus = _this$state.listStatus,
      parts = _this$state.parts,
      saving = _this$state.saving,
      selected = _this$state.selected;
    const frameChanged = this.savedFrame !== frame;
    const gradientChanged = this.savedGradient !== JSON.stringify(makeGradient(this.state));
    const canSaveFrame = this.props.canSave || this.isFrameAuthor(frame);
    const canSaveChanges = this.props.canSave && gradientChanged || canSaveFrame && frameChanged;
    const background = custom ? (0,_lib_gradient_maker__WEBPACK_IMPORTED_MODULE_6__.profileBackground)(makeGradient(this.state)) : avatarBackground;
    const options = [{
      id: ''
    }, ...frames];
    if (this.savedFrame && !options.some(option => option.id === this.savedFrame)) {
      options.push({
        id: this.savedFrame
      });
    }
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_modal_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      id: "dashAppearance",
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.modal,
      contentLabel: intl.formatMessage(messages.title),
      onRequestClose: this.handleClose
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.body
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.preview,
      style: {
        backgroundImage: background
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      avatarClassName: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.avatar,
      avatarSrc: avatarSrc,
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.largeAvatar,
      frameId: frame
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("strong", null, user.username)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("fieldset", {
      disabled: saving
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("legend", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.gradient",
      defaultMessage: "Profile gradient"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("label", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.toggle
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
      checked: custom,
      type: "checkbox",
      onChange: this.handleToggleCustom
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.custom",
      defaultMessage: "Use a custom gradient"
    })), custom && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.editor
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      ref: this.rail,
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.rail,
      style: {
        backgroundImage: (0,_lib_gradient_maker__WEBPACK_IMPORTED_MODULE_6__.encodeGradHTML)({
          type: 'Linear',
          dir: 90,
          parts
        })
      }
    }, parts.map((part, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      key: index,
      "aria-label": intl.formatMessage(messages.point, {
        number: index + 1
      }),
      "aria-pressed": selected === index,
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.handle,
      "data-index": index,
      style: {
        left: "".concat(part.p, "%"),
        backgroundColor: part.c
      },
      type: "button",
      onClick: this.handleSelectPoint,
      onPointerDown: this.handleDragStart,
      onPointerMove: this.handleDragMove
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.row
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.color",
      defaultMessage: "Color"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
      type: "color",
      value: parts[selected].c,
      onChange: this.handleSetColor
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.position",
      defaultMessage: "Position: {position}%",
      values: {
        position: parts[selected].p
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
      max: 100,
      min: 0,
      type: "range",
      value: parts[selected].p,
      onChange: this.handleSetPosition
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("label", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.angle",
      defaultMessage: "Angle: {angle}\xB0",
      values: {
        angle: dir
      }
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
      max: 360,
      min: 0,
      type: "range",
      value: dir,
      onChange: this.handleSetAngle
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.row
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      disabled: parts.length >= 6,
      type: "button",
      onClick: this.handleAddPoint
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.add",
      defaultMessage: "Add color stop"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      disabled: parts.length <= 2,
      type: "button",
      onClick: this.handleRemovePoint
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.remove",
      defaultMessage: "Remove color stop"
    }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("fieldset", {
      disabled: saving
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("legend", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.frames",
      defaultMessage: "Avatar frame"
    })), listStatus === 'loading' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", {
      role: "status"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.loading",
      defaultMessage: "Loading frames\u2026"
    })), listStatus === 'error' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      type: "button",
      onClick: this.handleLoadFrames
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.retry",
      defaultMessage: "Could not load frames. Try again"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.frames
    }, options.map(option => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("label", {
      key: option.id,
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.frameCard
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
      checked: option.id === (frame || ''),
      name: "appearance-frame",
      type: "radio",
      value: option.id,
      onChange: this.handleSelectFrame
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.tile
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      avatarClassName: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.avatar,
      avatarSrc: avatarSrc,
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.smallAvatar,
      frameId: option.id || null
    }), option.id ? frameName(option) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.none",
      defaultMessage: "No frame"
    })))))), error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", {
      role: "alert"
    }, error === 'frame-saved-gradient-requires-support' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.frameSavedGradientRequiresSupport",
      defaultMessage: "Your frame was saved. Support Dash to save your gradient."
    }) : error === 'partial' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.partial",
      defaultMessage: "Gradient saved. The frame could not be saved. Try again."
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.failed",
      defaultMessage: "Could not save your appearance. Try again."
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.actions
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      disabled: saving,
      type: "button",
      onClick: this.handleClose
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.cancel",
      defaultMessage: "Cancel"
    })), this.props.canSave || canSaveFrame && frameChanged ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
      disabled: saving || !canSaveChanges,
      type: "button",
      onClick: this.handleSave
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.save",
      defaultMessage: "Save"
    })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
      className: _appearance_css__WEBPACK_IMPORTED_MODULE_8__.supportButton,
      href: "./support"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      id: "dash.appearance.support",
      defaultMessage: "Support to level up your look"
    })))));
  }
}
Appearance.propTypes = {
  avatarBackground: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
  avatarSrc: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string).isRequired,
  canSave: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_3__.intlShape,
  onClose: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired,
  onSaved: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired,
  user: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_3__.injectIntl)(Appearance));

/***/ },

/***/ "./src/components/menu-bar/lazy-menu-bar.jsx"
/*!***************************************************!*\
  !*** ./src/components/menu-bar/lazy-menu-bar.jsx ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! redux */ "./node_modules/redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _button_button_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _coming_soon_coming_soon_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../coming-soon/coming-soon.jsx */ "./src/components/coming-soon/coming-soon.jsx");
/* harmony import */ var _divider_divider_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../divider/divider.jsx */ "./src/components/divider/divider.jsx");
/* harmony import */ var _menu_menu_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../menu/menu.jsx */ "./src/components/menu/menu.jsx");
/* harmony import */ var _containers_menu_bar_hoc_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../containers/menu-bar-hoc.jsx */ "./src/containers/menu-bar-hoc.jsx");
/* harmony import */ var _containers_tw_theme_manager_hoc_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../containers/tw-theme-manager-hoc.jsx */ "./src/containers/tw-theme-manager-hoc.jsx");
/* harmony import */ var _lazy_settings_menu_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./lazy-settings-menu.jsx */ "./src/components/menu-bar/lazy-settings-menu.jsx");
/* harmony import */ var _containers_account_nav_jsx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../containers/account-nav.jsx */ "./src/containers/account-nav.jsx");
/* harmony import */ var _tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./tw-news.jsx */ "./src/components/menu-bar/tw-news.jsx");
/* harmony import */ var _components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../components/dash-new-year-mode/new-year-mode.jsx */ "./src/components/dash-new-year-mode/new-year-mode.jsx");
/* harmony import */ var _reducers_dash__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../reducers/dash */ "./src/reducers/dash.js");
/* harmony import */ var _lib_dash_api_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../lib/dash-api.js */ "./src/lib/dash-api.js");
/* harmony import */ var _reducers_menus__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../reducers/menus */ "./src/reducers/menus.js");
/* harmony import */ var _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./menu-bar.css */ "./src/components/menu-bar/menu-bar.css");
/* harmony import */ var _icon_messages_png__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./icon--messages.png */ "./src/components/menu-bar/icon--messages.png");
/* harmony import */ var _icon_messages_png__WEBPACK_IMPORTED_MODULE_22___default = /*#__PURE__*/__webpack_require__.n(_icon_messages_png__WEBPACK_IMPORTED_MODULE_22__);
/* harmony import */ var _icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./icon--mystuff.png */ "./src/components/menu-bar/icon--mystuff.png");
/* harmony import */ var _icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(_icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23__);
/* harmony import */ var _dash_png__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./dash.png */ "./src/components/menu-bar/dash.png");
/* harmony import */ var _dash_png__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(_dash_png__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var _dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./dash-new-year.svg */ "./src/components/menu-bar/dash-new-year.svg");
/* harmony import */ var _dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(_dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var _dash_zippr_collab_logo_svg__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./dash-zippr-collab-logo.svg */ "./src/components/menu-bar/dash-zippr-collab-logo.svg");
/* harmony import */ var _icon_search_png__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./icon--search.png */ "./src/components/menu-bar/icon--search.png");
/* harmony import */ var _icon_search_png__WEBPACK_IMPORTED_MODULE_27___default = /*#__PURE__*/__webpack_require__.n(_icon_search_png__WEBPACK_IMPORTED_MODULE_27__);
/* harmony import */ var _lib_isScratchDesktop_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../lib/isScratchDesktop.js */ "./src/lib/isScratchDesktop.js");
/* harmony import */ var _lib_brand_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../lib/brand.js */ "./src/lib/brand.js");


























// eslint-disable-next-line no-unused-vars




const MenuBarItemTooltip = _ref => {
  let children = _ref.children,
    className = _ref.className,
    enable = _ref.enable,
    id = _ref.id,
    _ref$place = _ref.place,
    place = _ref$place === void 0 ? 'bottom' : _ref$place;
  if (enable) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, children);
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_coming_soon_coming_soon_jsx__WEBPACK_IMPORTED_MODULE_9__.ComingSoonTooltip, {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoon, className),
    place: place,
    tooltipClassName: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoonTooltip,
    tooltipId: id
  }, children);
};
MenuBarItemTooltip.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  enable: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  id: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  place: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOf(['top', 'bottom', 'left', 'right'])
};
const MenuItemTooltip = _ref2 => {
  let id = _ref2.id,
    isRtl = _ref2.isRtl,
    children = _ref2.children,
    className = _ref2.className;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_coming_soon_coming_soon_jsx__WEBPACK_IMPORTED_MODULE_9__.ComingSoonTooltip, {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoon, className),
    isRtl: isRtl,
    place: isRtl ? 'left' : 'right',
    tooltipClassName: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoonTooltip,
    tooltipId: id
  }, children);
};
MenuItemTooltip.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  id: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool)
};
const searchMessages = (0,react_intl__WEBPACK_IMPORTED_MODULE_3__.defineMessages)({
  searchPlaceholder: {
    "id": "dash.menuBar.searchPlaceholder",
    "defaultMessage": "Search"
  }
});

// Unlike <MenuItem href="">, this uses an actual <a>
const MenuItemLink = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
  href: props.href,
  rel: "noreferrer",
  target: "_blank",
  className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuItemLink
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_menu_menu_jsx__WEBPACK_IMPORTED_MODULE_11__.MenuItem, null, props.children));
MenuItemLink.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node).isRequired,
  href: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired
};
class LazyMenuBar extends react__WEBPACK_IMPORTED_MODULE_6__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_5___default()(this, ['handleClickLogOut']);
  }
  async handleClickLogOut() {
    try {
      const response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_19__.requestDashApi)('/auth/logout', {
        credentials: 'include'
      });
      const data = await response.json();
      // eslint-disable-next-line no-alert
      if (!data.ok) return alert('Sign out failed');
      this.props.setSession({});
      window.location.reload();
    } catch (error) {
      console.warn((error === null || error === void 0 ? void 0 : error.message) || error);
      // eslint-disable-next-line no-alert
      alert('Sign out failed');
    }
  }
  handleSearchSubmit(e) {
    var _e$currentTarget$quer, _e$currentTarget$quer2;
    e.preventDefault();
    const query = (_e$currentTarget$quer = e.currentTarget.querySelector('input')) === null || _e$currentTarget$quer === void 0 ? void 0 : (_e$currentTarget$quer2 = _e$currentTarget$quer.value) === null || _e$currentTarget$quer2 === void 0 ? void 0 : _e$currentTarget$quer2.trim();
    if (!query) return;
    const encodedQuery = encodeURIComponent(query);
    window.open("search?q=".concat(encodedQuery), '_blank');
  }
  render() {
    var _this$props$session, _this$props$session2, _this$props$session3;
    const searchPlaceholder = this.props.intl.formatMessage(searchMessages.searchPlaceholder);
    const searchValue = new URLSearchParams(window.location.search).get('q');
    const menuBar = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(this.props.className, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBar, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.centered)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.settingsMenu
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.settingsGroup
    }, (this.props.canChangeTheme || this.props.canChangeLanguage) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_lazy_settings_menu_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.settingsGroup,
      canChangeLanguage: this.props.canChangeLanguage,
      canChangeTheme: this.props.canChangeTheme,
      isRtl: this.props.isRtl,
      onClickDesktopSettings: this.props.onClickDesktopSettings && this.handleClickDesktopSettings
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onOpenCustomSettings: this.props.onClickAddonSettings && this.props.onClickAddonSettings.bind(null, 'editor-theme3'),
      onRequestClose: this.props.onRequestCloseSettings,
      onRequestOpen: this.props.onClickSettings,
      settingsMenuOpen: this.props.settingsMenuOpen
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.mainMenu
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
      href: "/",
      rel: "noreferrer",
      target: "_blank"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.dashLogo,
      src: (0,_components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_17__.isNewYearMode)() ? (_dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25___default()) : (_dash_png__WEBPACK_IMPORTED_MODULE_24___default()),
      draggable: false
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_divider_divider_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.divider
    }), !(0,_lib_isScratchDesktop_js__WEBPACK_IMPORTED_MODULE_28__["default"])() && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.editorButton)
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => window.open('./editor', '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Editor",
      id: "dash.editor"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("form", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearch,
      onSubmit: this.handleSearchSubmit
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("input", {
      type: "search",
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearchInput,
      placeholder: searchPlaceholder,
      "aria-label": searchPlaceholder,
      defaultValue: searchValue
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("button", {
      type: "submit",
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearchButton,
      "aria-label": searchPlaceholder
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearchIcon,
      src: (_icon_search_png__WEBPACK_IMPORTED_MODULE_27___default()),
      alt: ""
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.accountInfoGroup
    }, this.props.sessionExists && (_this$props$session = this.props.session) !== null && _this$props$session !== void 0 && _this$props$session.username ?
    /*#__PURE__*/
    // User is logged in
    react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
      href: "messages"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesButton)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("span", {
      className: ((_this$props$session2 = this.props.session) === null || _this$props$session2 === void 0 ? void 0 : _this$props$session2.profile.unreadMessages) > 0 ? _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesCountVisible : _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesCount
    }, (_this$props$session3 = this.props.session) === null || _this$props$session3 === void 0 ? void 0 : _this$props$session3.profile.unreadMessages), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesIcon,
      src: (_icon_messages_png__WEBPACK_IMPORTED_MODULE_22___default())
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
      href: "mystuff"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.mystuffButton)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.mystuffIcon,
      src: (_icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23___default())
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_containers_account_nav_jsx__WEBPACK_IMPORTED_MODULE_15__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, {
        [_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.active]: this.props.accountMenuOpen
      }),
      isOpen: this.props.accountMenuOpen,
      isRtl: this.props.isRtl,
      menuBarMenuClassName: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarMenu),
      onClick: this.props.onClickAccount,
      onClose: this.props.onRequestCloseAccount,
      onLogOut: this.handleClickLogOut
    })) :
    /*#__PURE__*/
    // User not logged in
    react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable),
      key: "join"
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onMouseUp: () => window.open('./register', '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Join Dash",
      id: "dash.menuBar.joinDash"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable),
      key: "login"
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onMouseUp: () => window.open('./login', '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Sign in",
      id: "dash.menuBar.signIn"
    })))));
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      dir: this.props.isRtl ? 'rtl' : 'ltr'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, menuBar, window.location.href.startsWith('https://dashblocks.org/scratch-gui') && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
      item: "dash:news2",
      id: "dev-version"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
      item: "dash:news3",
      id: "new-year"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
      item: "dash:news4",
      id: "support"
    })));
  }
}
LazyMenuBar.propTypes = {
  accountMenuOpen: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  canChangeLanguage: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  canChangeTheme: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_3__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  onClickAccount: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onClickAddonSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onClickSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onClickDesktopSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onRequestCloseAccount: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onRequestCloseSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  session: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object),
  sessionExists: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  settingsMenuOpen: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  setSession: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func)
};
LazyMenuBar.defaultProps = {
  canChangeLanguage: true,
  canChangeTheme: true
};
const mapStateToProps = state => {
  const session = state.scratchGui.dash.session;
  return {
    accountMenuOpen: (0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.accountMenuOpen)(state),
    currentLocale: state.locales.locale,
    isRtl: state.locales.isRtl,
    locale: state.locales.locale,
    sessionExists: typeof session === 'object' && session !== null,
    settingsMenuOpen: (0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.settingsMenuOpen)(state),
    session: session || null,
    vm: state.scratchGui.vm
  };
};
const mapDispatchToProps = dispatch => ({
  onClickAccount: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.openAccountMenu)()),
  onRequestCloseAccount: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.closeAccountMenu)()),
  onClickSettings: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.openSettingsMenu)()),
  onRequestCloseSettings: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.closeSettingsMenu)()),
  setSession: session => dispatch((0,_reducers_dash__WEBPACK_IMPORTED_MODULE_18__.setSession)(session))
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,redux__WEBPACK_IMPORTED_MODULE_2__.compose)(react_intl__WEBPACK_IMPORTED_MODULE_3__.injectIntl, _containers_menu_bar_hoc_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], _containers_tw_theme_manager_hoc_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], (0,react_redux__WEBPACK_IMPORTED_MODULE_1__.connect)(mapStateToProps, mapDispatchToProps))(LazyMenuBar));

/***/ },

/***/ "./src/components/menu-bar/lazy-settings-menu.jsx"
/*!********************************************************!*\
  !*** ./src/components/menu-bar/lazy-settings-menu.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _language_menu_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./language-menu.jsx */ "./src/components/menu-bar/language-menu.jsx");
/* harmony import */ var _menu_bar_menu_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./menu-bar-menu.jsx */ "./src/components/menu-bar/menu-bar-menu.jsx");
/* harmony import */ var _menu_menu_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../menu/menu.jsx */ "./src/components/menu/menu.jsx");
/* harmony import */ var _tw_menu_label_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./tw-menu-label.jsx */ "./src/components/menu-bar/tw-menu-label.jsx");
/* harmony import */ var _tw_theme_accent_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./tw-theme-accent.jsx */ "./src/components/menu-bar/tw-theme-accent.jsx");
/* harmony import */ var _tw_theme_gui_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./tw-theme-gui.jsx */ "./src/components/menu-bar/tw-theme-gui.jsx");
/* harmony import */ var _dash_theme_font_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./dash-theme-font.jsx */ "./src/components/menu-bar/dash-theme-font.jsx");
/* harmony import */ var _tw_desktop_settings_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./tw-desktop-settings.jsx */ "./src/components/menu-bar/tw-desktop-settings.jsx");
/* harmony import */ var _menu_bar_css__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./menu-bar.css */ "./src/components/menu-bar/menu-bar.css");
/* harmony import */ var _settings_menu_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./settings-menu.css */ "./src/components/menu-bar/settings-menu.css");
/* harmony import */ var _dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./dropdown-caret.svg */ "./src/components/menu-bar/dropdown-caret.svg");
/* harmony import */ var _dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(_dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var _icon_settings_svg__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./icon--settings.svg */ "./src/components/menu-bar/icon--settings.svg");
/* harmony import */ var _icon_settings_svg__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(_icon_settings_svg__WEBPACK_IMPORTED_MODULE_14__);















const LazySettingsMenu = _ref => {
  let canChangeLanguage = _ref.canChangeLanguage,
    canChangeTheme = _ref.canChangeTheme,
    isRtl = _ref.isRtl,
    onClickDesktopSettings = _ref.onClickDesktopSettings,
    onRequestClose = _ref.onRequestClose,
    onRequestOpen = _ref.onRequestOpen,
    settingsMenuOpen = _ref.settingsMenuOpen;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_menu_label_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
    open: settingsMenuOpen,
    onOpen: onRequestOpen,
    onClose: onRequestClose
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    src: (_icon_settings_svg__WEBPACK_IMPORTED_MODULE_14___default()),
    draggable: false,
    width: 20,
    height: 20
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: _settings_menu_css__WEBPACK_IMPORTED_MODULE_12__.dropdownLabel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Settings",
    id: "gui.menuBar.settings"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    src: (_dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13___default()),
    draggable: false,
    width: 8,
    height: 5
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_menu_bar_menu_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_11__.menuBarMenu,
    open: settingsMenuOpen,
    place: isRtl ? 'left' : 'right'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_menu_menu_jsx__WEBPACK_IMPORTED_MODULE_5__.MenuSection, null, canChangeLanguage && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_language_menu_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    onRequestCloseSettings: onRequestClose
  }), canChangeTheme && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_theme_gui_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_theme_accent_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dash_theme_font_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], null)), onClickDesktopSettings && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_desktop_settings_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
    onClick: onClickDesktopSettings
  }))));
};
LazySettingsMenu.propTypes = {
  canChangeLanguage: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool),
  canChangeTheme: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool),
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool),
  onClickDesktopSettings: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  onRequestOpen: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  settingsMenuOpen: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LazySettingsMenu);

/***/ },

/***/ "./src/lib/gradient-maker.js"
/*!***********************************!*\
  !*** ./src/lib/gradient-maker.js ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   encodeGradHTML: () => (/* binding */ encodeGradHTML),
/* harmony export */   pointerPercent: () => (/* binding */ pointerPercent),
/* harmony export */   profileBackground: () => (/* binding */ profileBackground),
/* harmony export */   sortedParts: () => (/* binding */ sortedParts)
/* harmony export */ });
const sortedParts = parts => [...parts].sort((a, b) => a.p - b.p);
const encodeGradHTML = _ref => {
  let type = _ref.type,
    dir = _ref.dir,
    parts = _ref.parts;
  const stops = sortedParts(parts).map(part => "".concat(part.c, " ").concat(part.p, "%")).join(', ');
  return type === 'Linear' ? "linear-gradient(".concat(dir, "deg, ").concat(stops, ")") : "radial-gradient(".concat(stops, ")");
};
const pointerPercent = (clientX, left, width) => Math.min(100, Math.max(0, (clientX - left) / width * 100));
const profileBackground = gradient => {
  if (!gradient || !gradient.stops.length) return null;
  return encodeGradHTML({
    type: 'Linear',
    dir: gradient.angle,
    parts: gradient.stops.map(stop => ({
      p: parseFloat(stop.position),
      c: "color-mix(in srgb, ".concat(stop.color, ", var(--ui-white) 60%)")
    }))
  });
};


/***/ },

/***/ "./src/playground/user/use-hash-id.jsx"
/*!*********************************************!*\
  !*** ./src/playground/user/use-hash-id.jsx ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
;
const getHashId = () => window.location.hash.replace(/^#/, '');
const useHashId = () => {
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(getHashId()),
    _useState2 = _slicedToArray(_useState, 2),
    id = _useState2[0],
    setId = _useState2[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handleHashChange = () => {
      setId(getHashId());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  return id;
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useHashId);

/***/ },

/***/ "./src/playground/user/user.jsx"
/*!**************************************!*\
  !*** ./src/playground/user/user.jsx ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _use_hash_id_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./use-hash-id.jsx */ "./src/playground/user/use-hash-id.jsx");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/app-state-hoc.jsx */ "./src/lib/app-state-hoc.jsx");
/* harmony import */ var _app_target__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../app-target */ "./src/playground/app-target.js");
/* harmony import */ var _user_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./user.css */ "./src/playground/user/user.css");
/* harmony import */ var _lib_brand__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/brand */ "./src/lib/brand.js");
/* harmony import */ var _components_dash_comments_comments_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/dash-comments/comments.jsx */ "./src/components/dash-comments/comments.jsx");
/* harmony import */ var _render_interface_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../render-interface.jsx */ "./src/playground/render-interface.jsx");
/* harmony import */ var _lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../lib/decorate-text.jsx */ "./src/lib/decorate-text.jsx");
/* harmony import */ var _components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../components/menu-bar/lazy-menu-bar.jsx */ "./src/components/menu-bar/lazy-menu-bar.jsx");
/* harmony import */ var _lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../lib/themes/guiHelpers */ "./src/lib/themes/guiHelpers.js");
/* harmony import */ var _lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/themes/themePersistance */ "./src/lib/themes/themePersistance.js");
/* harmony import */ var _lib_dash_api__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../lib/dash-api */ "./src/lib/dash-api.js");
/* harmony import */ var _components_button_button_jsx__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../components/button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../components/spinner/spinner.jsx */ "./src/components/spinner/spinner.jsx");
/* harmony import */ var _components_forms_buffered_input_hoc_jsx__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../components/forms/buffered-input-hoc.jsx */ "./src/components/forms/buffered-input-hoc.jsx");
/* harmony import */ var _components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../components/forms/input.jsx */ "./src/components/forms/input.jsx");
/* harmony import */ var _components_dash_appearance_appearance_jsx__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../components/dash-appearance/appearance.jsx */ "./src/components/dash-appearance/appearance.jsx");
/* harmony import */ var _lib_gradient_maker__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../lib/gradient-maker */ "./src/lib/gradient-maker.js");
/* harmony import */ var _reducers_dash__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../reducers/dash */ "./src/reducers/dash.js");
/* harmony import */ var _components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../components/dash-framed-avatar/framed-avatar.jsx */ "./src/components/dash-framed-avatar/framed-avatar.jsx");
/* harmony import */ var _icon_link_svg__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./icon--link.svg */ "./src/playground/user/icon--link.svg");
/* harmony import */ var _icon_link_svg__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(_icon_link_svg__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var _icon_edit_svg__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./icon--edit.svg */ "./src/playground/user/icon--edit.svg");
/* harmony import */ var _icon_edit_svg__WEBPACK_IMPORTED_MODULE_26___default = /*#__PURE__*/__webpack_require__.n(_icon_edit_svg__WEBPACK_IMPORTED_MODULE_26__);
/* harmony import */ var _icon_delete_svg__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./icon--delete.svg */ "./src/playground/user/icon--delete.svg");
/* harmony import */ var _icon_delete_svg__WEBPACK_IMPORTED_MODULE_27___default = /*#__PURE__*/__webpack_require__.n(_icon_delete_svg__WEBPACK_IMPORTED_MODULE_27__);
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
;




















const BufferedInput = (0,_components_forms_buffered_input_hoc_jsx__WEBPACK_IMPORTED_MODULE_19__["default"])(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_20__["default"]);








/* eslint-disable react/jsx-no-literals, no-alert, no-catch-shadow, no-shadow, require-jsdoc, func-style */

const theme = (0,_lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_15__.detectTheme)();
(0,_lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_14__.applyGuiColors)(theme);

// Browser support is not perfect yet
const relativeTimeSupported = () => typeof Intl !== 'undefined' && typeof Intl.RelativeTimeFormat !== 'undefined';
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_5__.defineMessages)({
  // New Dasher is "Dasher" and Dasher is "Dasher+" is backend
  dasherRole: {
    "id": "dash.user.role.dasher",
    "defaultMessage": "New Dasher"
  },
  dasherPlusRole: {
    "id": "dash.user.role.dasherPlus",
    "defaultMessage": "Dasher"
  },
  dashSupporterRole: {
    "id": "dash.user.role.dashSupporter",
    "defaultMessage": "Dash Supporter"
  },
  dashTeamModeratorRole: {
    "id": "dash.user.role.dashTeamModerator",
    "defaultMessage": "DT: Moderator"
  },
  dashTeamDeveloperRole: {
    "id": "dash.user.role.dashTeamDeveloper",
    "defaultMessage": "DT: Developer"
  },
  hoverText: {
    "id": "tw.studioview.hoverText",
    "defaultMessage": "{title} by {author}"
  },
  descriptionPlaceholder: {
    "id": "dash.user.description.placeholder",
    "defaultMessage": "This user is kinda quiet..."
  },
  descriptionInputPlaceholder: {
    "id": "dash.user.description.inputPlaceholder",
    "defaultMessage": "Who are you? What are you working on? ..."
  },
  descriptionInputPlaceholderForDasher: {
    "id": "dash.user.description.inputPlaceholderForDasher",
    "defaultMessage": "Descriptions are available only for Dasher role and higher. Come back later!"
  }
});
const User = props => {
  var _userData$profile2, _userData$profile$rec, _userData$profile$rec2;
  const id = (0,_use_hash_id_jsx__WEBPACK_IMPORTED_MODULE_3__["default"])();
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    userData = _useState2[0],
    setUserData = _useState2[1];
  const _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(Date.now()),
    _useState4 = _slicedToArray(_useState3, 2),
    avatarCacheBuster = _useState4[0],
    setAvatarCacheBuster = _useState4[1];
  const _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState6 = _slicedToArray(_useState5, 2),
    isFollowing = _useState6[0],
    setIsFollowing = _useState6[1];
  const _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState8 = _slicedToArray(_useState7, 2),
    followButtonDisabled = _useState8[0],
    setFollowButtonDisabled = _useState8[1];
  const _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState0 = _slicedToArray(_useState9, 2),
    descriptionDisabled = _useState0[0],
    setDescriptionDisabled = _useState0[1];
  const _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState10 = _slicedToArray(_useState1, 2),
    recommendProjectButtonDisabled = _useState10[0],
    setRecommendProjectButtonDisabled = _useState10[1];
  const _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState12 = _slicedToArray(_useState11, 2),
    projects = _useState12[0],
    setProjects = _useState12[1];
  const _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState14 = _slicedToArray(_useState13, 2),
    studios = _useState14[0],
    setStudios = _useState14[1];
  const _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState16 = _slicedToArray(_useState15, 2),
    links = _useState16[0],
    setLinks = _useState16[1];
  const _useState17 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState18 = _slicedToArray(_useState17, 2),
    linksActionDisabled = _useState18[0],
    setLinksActionDisabled = _useState18[1];
  const _useState19 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState20 = _slicedToArray(_useState19, 2),
    achievements = _useState20[0],
    setAchievements = _useState20[1];
  const _useState21 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState22 = _slicedToArray(_useState21, 2),
    followers = _useState22[0],
    setFollowers = _useState22[1];
  const _useState23 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState24 = _slicedToArray(_useState23, 2),
    following = _useState24[0],
    setFollowing = _useState24[1];
  const _useState25 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState26 = _slicedToArray(_useState25, 2),
    actions = _useState26[0],
    setActions = _useState26[1];
  const _useState27 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState28 = _slicedToArray(_useState27, 2),
    hasMoreActions = _useState28[0],
    setHasMoreActions = _useState28[1];
  const _useState29 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(0),
    _useState30 = _slicedToArray(_useState29, 2),
    actionsOffset = _useState30[0],
    setActionsOffset = _useState30[1];
  const _useState31 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState32 = _slicedToArray(_useState31, 2),
    actionsLoading = _useState32[0],
    setActionsLoading = _useState32[1];
  const _useState33 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(null),
    _useState34 = _slicedToArray(_useState33, 2),
    avatarBackground = _useState34[0],
    setAvatarBackground = _useState34[1];
  const _useState35 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState36 = _slicedToArray(_useState35, 2),
    appearanceOpen = _useState36[0],
    setAppearanceOpen = _useState36[1];
  const _useState37 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState38 = _slicedToArray(_useState37, 2),
    isMyProfile = _useState38[0],
    setIsMyProfile = _useState38[1];
  const _useState39 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(null),
    _useState40 = _slicedToArray(_useState39, 2),
    session = _useState40[0],
    setSession = _useState40[1];
  const _useState41 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(true),
    _useState42 = _slicedToArray(_useState41, 2),
    loading = _useState42[0],
    setLoading = _useState42[1];
  const _useState43 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(null),
    _useState44 = _slicedToArray(_useState43, 2),
    error = _useState44[0],
    setError = _useState44[1];
  const fileInputRef = (0,react__WEBPACK_IMPORTED_MODULE_2__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    setAppearanceOpen(false);
    const fetchFullProfile = async () => {
      setLoading(true);
      setError(null);
      let user;
      try {
        var _currentSession$id, _currentSession$usern;
        const currentSession = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__["default"])();
        const isCurrentUser = (currentSession === null || currentSession === void 0 ? void 0 : (_currentSession$id = currentSession.id) === null || _currentSession$id === void 0 ? void 0 : _currentSession$id.toString()) === id || (currentSession === null || currentSession === void 0 ? void 0 : (_currentSession$usern = currentSession.username) === null || _currentSession$usern === void 0 ? void 0 : _currentSession$usern.toLowerCase()) === (id === null || id === void 0 ? void 0 : id.toLowerCase());
        setIsMyProfile(isCurrentUser);
        setSession(currentSession);
        const userRes = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id), {
          credentials: 'include'
        });
        user = await userRes.json();
        if (!user.ok) throw new Error(user.error);
        document.title = "".concat(user.user.username, " - ").concat(_lib_brand__WEBPACK_IMPORTED_MODULE_9__.APP_NAME);
        // Only Dasher+ or higher can do this
        if (user.user.role === 'dasher') setDescriptionDisabled(true);
        setUserData(user.user);
        setIsFollowing(user.user.isFollowing);
        setAchievements(user.user.profile.achievements);
        setLinks(user.user.profile.links);
        const projectsRes = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id, "/projects?limit=20&offset=0"));
        const projectsData = await projectsRes.json();
        setProjects(projectsData.projects);
        const studiosRes = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id, "/studios?limit=20&offset=0"));
        const studiosData = await studiosRes.json();
        setStudios(studiosData.studios);
        const followersRes = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id, "/followers?limit=20&offset=0"));
        const followersData = await followersRes.json();
        setFollowers(followersData.followers);
        const followingRes = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id, "/following?limit=20&offset=0"));
        const followingData = await followingRes.json();
        setFollowing(followingData.following);
        const actionsRes = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id, "/actions?limit=20&offset=0"));
        const actionsData = await actionsRes.json();
        setActions(actionsData.actions);
        setHasMoreActions(actionsData.actions.length === 20);
        setActionsOffset(actionsData.actions.length);
      } catch (caughtError) {
        setError(caughtError.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFullProfile();
  }, [id]);
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    var _userData$profile;
    const avgGradientByImgSections = async (src, sections, points) => {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.src = src;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, img.width, img.height).data;
      const avgCssColors = [];
      for (let section = 0; section < sections; section++) {
        const colors = [];
        for (let x = 0; x < points; x++) {
          for (let y = 0; y < points * sections; y++) {
            const realX = Math.round((section * points + x) * img.width / (sections * points - 1));
            const realY = Math.round(y * img.height / (sections * points - 1));
            const i = (realY * img.width + realX) * 4;
            // Check that the color isn't completely transparent
            if (imgData[i + 3] > 0) {
              colors.push([imgData[i], imgData[i + 1], imgData[i + 2], imgData[i + 3]]);
            }
          }
        }
        if (colors.length > 0) {
          const _colors$reduce$map = colors.reduce((_ref, _ref2) => {
              let _ref3 = _slicedToArray(_ref, 4),
                r1 = _ref3[0],
                g1 = _ref3[1],
                b1 = _ref3[2],
                a1 = _ref3[3];
              let _ref4 = _slicedToArray(_ref2, 4),
                r2 = _ref4[0],
                g2 = _ref4[1],
                b2 = _ref4[2],
                a2 = _ref4[3];
              return [r1 + r2, g1 + g2, b1 + b2, a1 + a2];
            }, [0, 0, 0, 0]).map(v => v / colors.length),
            _colors$reduce$map2 = _slicedToArray(_colors$reduce$map, 4),
            r = _colors$reduce$map2[0],
            g = _colors$reduce$map2[1],
            b = _colors$reduce$map2[2],
            a = _colors$reduce$map2[3];
          const backgroundMix = 60 + (a - 255) / 2.55 * 0.4;
          avgCssColors.push("color-mix(in srgb, rgb(".concat(r, ", ").concat(g, ", ").concat(b, "), var(--ui-white) ").concat(backgroundMix, "%)"));
        } else {
          avgCssColors.push('var(--ui-white)');
        }
      }
      return {
        type: 'linear',
        angle: 90,
        stops: avgCssColors.map((color, i) => ({
          color: color,
          position: avgCssColors.length === 1 ? '0%' : "".concat(i / (avgCssColors.length - 1) * 100, "%")
        }))
      };
    };
    let active = true;
    setAvatarBackground(null);
    if (userData !== null && userData !== void 0 && (_userData$profile = userData.profile) !== null && _userData$profile !== void 0 && _userData$profile.avatarId) {
      avgGradientByImgSections("https://api.dashblocks.org/users/avatars/".concat(userData.profile.avatarId, "?t=").concat(avatarCacheBuster), 5, 2).then(result => {
        if (active) {
          setAvatarBackground("linear-gradient(".concat(result.angle, "deg, ").concat(result.stops.map(stop => "".concat(stop.color, " ").concat(stop.position)).join(', '), ")"));
        }
      }).catch(() => {});
    }
    return () => {
      active = false;
    };
  }, [userData === null || userData === void 0 ? void 0 : (_userData$profile2 = userData.profile) === null || _userData$profile2 === void 0 ? void 0 : _userData$profile2.avatarId, avatarCacheBuster]);
  const getAchievement = achievement => {
    switch (achievement.type) {
      case 'reached-projects-count':
      case 'first-project':
        {
          if (!achievement.count || achievement.count === 1) {
            return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
              defaultMessage: "First Project",
              id: "dash.user.achievements.firstProject.title"
            })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage
            // eslint-disable-next-line max-len
            , {
              defaultMessage: "Created the first project \"{firstProject}\" on Dash."
              // eslint-disable-next-line max-len
              ,

              id: "dash.user.achievements.firstProject.info",
              values: {
                firstProject: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
                  href: "./#".concat(achievement.project.id),
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, achievement.project.name)
              }
            }));
          }
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
            defaultMessage: "{count} Projects Reached",
            id: "dash.user.achievements.reachedProjectsCount.title",
            values: {
              count: achievement.count
            }
          })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
            defaultMessage: "Reached {count} projects on Dash.",
            id: "dash.user.achievements.reachedProjectsCount.info",
            values: {
              count: achievement.count
            }
          }));
        }
      case 'reached-followers-count':
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
          defaultMessage: "{count} Followers Reached",
          id: "dash.user.achievements.reachedFollowersCount.title",
          values: {
            count: achievement.count
          }
        })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
          defaultMessage: "Reached {count} followers on Dash.",
          id: "dash.user.achievements.reachedFollowersCount.info",
          values: {
            count: achievement.count
          }
        }));
      default:
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
          defaultMessage: "Unknown achievement.",
          id: "dash.user.achievements.unknown"
        });
    }
  };
  const handleChangeAvatar = async function handleChangeAvatar(e) {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('avatar', file);
    const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)('/users/upload-avatar', {
      method: 'POST',
      body: formData,
      credentials: 'include'
    });
    const data = await response.json();
    if (data.ok) {
      setUserData(prev => _objectSpread(_objectSpread({}, prev), {}, {
        profile: _objectSpread(_objectSpread({}, prev.profile), {}, {
          avatarId: data.avatarId
        })
      }));
      setAvatarCacheBuster(Date.now());
    } else {
      alert(data.error);
    }
  };
  const handleAvatarClick = () => {
    if (isMyProfile && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  const handleClickFollowButton = async function handleClickFollowButton() {
    setFollowButtonDisabled(true);
    if (!session || !session.id) {
      window.open('./login', '_blank');
      setFollowButtonDisabled(false);
      return;
    }
    const endpoint = isFollowing ? 'unfollow' : 'follow';
    try {
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id, "/").concat(endpoint), {
        method: 'POST',
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.ok) {
        throw new Error(data.error);
      }
      setIsFollowing(prev => !prev);
      const userRes = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id), {
        credentials: 'include'
      });
      const user = await userRes.json();
      if (!user.ok) throw new Error(user.error);
      // Only Dasher+ or higher can do this
      if (user.user.role === 'dasher') setDescriptionDisabled(true);
      setUserData(user.user);
      const followersRes = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id, "/followers?limit=20&offset=0"));
      const followersData = await followersRes.json();
      setFollowers(followersData.followers);
    } catch (caughtError) {
      alert(caughtError.message);
    } finally {
      setFollowButtonDisabled(false);
    }
  };
  const handleChangeDescription = async function handleChangeDescription(description) {
    if (typeof description !== 'string') return;
    const prevDescription = userData.profile.description;
    setDescriptionDisabled(true);
    setUserData(prev => _objectSpread(_objectSpread({}, prev), {}, {
      profile: _objectSpread(_objectSpread({}, prev.profile), {}, {
        description
      })
    }));
    try {
      let response;
      if (((session === null || session === void 0 ? void 0 : session.role) === 'dashteam' || (session === null || session === void 0 ? void 0 : session.role) === 'dt-moderator') && !isMyProfile) {
        response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/set-description?target=".concat(userData.username), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            description
          }),
          credentials: 'include'
        });
      } else {
        response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)('/users/set-description', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            description
          }),
          credentials: 'include'
        });
      }
      const data = await response.json();
      if (!data.ok) {
        throw new Error(data.error);
      }
    } catch (caughtError) {
      setUserData(prev => _objectSpread(_objectSpread({}, prev), {}, {
        profile: _objectSpread(_objectSpread({}, prev.profile), {}, {
          description: prevDescription
        })
      }));
      alert(caughtError.message);
    } finally {
      setDescriptionDisabled(false);
    }
  };
  const handleSetRecommendedProject = async function handleSetRecommendedProject() {
    // TODO: Project selector instead of prompt
    const projectId = Number(prompt('Project ID:'));
    if (!projectId) return;
    const prevRecommendedProject = userData.profile.recommendedProject;
    setRecommendProjectButtonDisabled(true);
    try {
      var _await$await$requestD;
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)('/users/set-recommended-project', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          projectId
        }),
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.ok) {
        throw new Error(data.error);
      }
      const projectData = (_await$await$requestD = await (await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/projects/".concat(projectId))).json()) === null || _await$await$requestD === void 0 ? void 0 : _await$await$requestD.project;
      setUserData(prev => _objectSpread(_objectSpread({}, prev), {}, {
        profile: _objectSpread(_objectSpread({}, prev.profile), {}, {
          recommendedProject: {
            id: projectId,
            name: (projectData === null || projectData === void 0 ? void 0 : projectData.name) || 'Unknown',
            thumbnailId: (projectData === null || projectData === void 0 ? void 0 : projectData.thumbnailId) || 1
          }
        })
      }));
    } catch (caughtError) {
      setUserData(prev => _objectSpread(_objectSpread({}, prev), {}, {
        profile: _objectSpread(_objectSpread({}, prev.profile), {}, {
          recommendedProject: prevRecommendedProject
        })
      }));
      alert(caughtError.message);
    } finally {
      setRecommendProjectButtonDisabled(false);
    }
  };
  const handleAddLink = async function handleAddLink() {
    const label = prompt('Label (optional):');
    const link = prompt('Link (must start with http:// or https://):');
    if (!link) return;
    setLinksActionDisabled(true);
    try {
      var _data$user$profile;
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)('/users/add-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          label,
          link
        }),
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.ok) return alert(data.error || 'Failed to add link');
      setUserData(data.user);
      setLinks(((_data$user$profile = data.user.profile) === null || _data$user$profile === void 0 ? void 0 : _data$user$profile.links) || data.user.links || []);
    } catch (caughtError) {
      alert(caughtError.message);
    } finally {
      setLinksActionDisabled(false);
    }
  };
  const handleUpdateLink = async function handleUpdateLink(index) {
    const prev = links[index] || {};
    const label = prompt('Label (optional):', prev.label);
    const link = prompt('Link (must start with http:// or https://):', prev.link);
    if (!link) return;
    setLinksActionDisabled(true);
    try {
      var _data$user$profile2;
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)('/users/update-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          linkIndex: index,
          label,
          link
        }),
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.ok) return alert(data.error || 'Failed to update link');
      setUserData(data.user);
      setLinks(((_data$user$profile2 = data.user.profile) === null || _data$user$profile2 === void 0 ? void 0 : _data$user$profile2.links) || data.user.links || []);
    } catch (caughtError) {
      alert(caughtError.message);
    } finally {
      setLinksActionDisabled(false);
    }
  };
  const handleRemoveLink = async function handleRemoveLink(index) {
    if (!confirm('Remove this link?')) return;
    setLinksActionDisabled(true);
    try {
      var _data$user$profile3;
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)('/users/remove-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          linkIndex: index
        }),
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.ok) return alert(data.error || 'Failed to remove link');
      setUserData(data.user);
      setLinks(((_data$user$profile3 = data.user.profile) === null || _data$user$profile3 === void 0 ? void 0 : _data$user$profile3.links) || data.user.links || []);
    } catch (caughtError) {
      alert(caughtError.message);
    } finally {
      setLinksActionDisabled(false);
    }
  };
  const getActionContent = action => {
    switch (action.type) {
      case 'shared-project':
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
          defaultMessage: "{user} shared project {project}",
          id: "dash.home.whatsHappening.sharedProject",
          values: {
            user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("b", null, userData.username),
            project: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "/#".concat(action.project.id)
            }, action.project.name)
          }
        });
      case 'fired-project':
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
          defaultMessage: "{user} fired project {project}",
          id: "dash.home.whatsHappening.firedProject",
          values: {
            user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("b", null, userData.username),
            project: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "/#".concat(action.project.id)
            }, action.project.name)
          }
        });
      case 'followed-user':
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
          defaultMessage: "{user} followed {target}",
          id: "dash.home.whatsHappening.followedUser",
          values: {
            user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("b", null, userData.username),
            target: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "user#".concat(action.user.id)
            }, action.user.username)
          }
        });
      default:
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
          defaultMessage: "Unknown action type",
          id: "dash.home.whatsHappening.unknown"
        });
    }
  };
  const handleLoadMoreActions = async () => {
    setActionsLoading(true);
    try {
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_16__.requestDashApi)("/users/profiles/".concat(id, "/actions?limit=20&offset=").concat(actionsOffset));
      const data = await response.json();
      if (!data.ok) throw new Error(data.error);
      setActions(prev => [...prev, ...data.actions]);
      setHasMoreActions(data.actions.length === 20);
      setActionsOffset(prev => prev + data.actions.length);
    } catch (caughtError) {
      alert(caughtError.message);
    } finally {
      setActionsLoading(false);
    }
  };
  if (loading) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _user_css__WEBPACK_IMPORTED_MODULE_8__.spinner
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_18__["default"], {
      level: 'primary',
      showLazyMessages: true,
      large: true
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_11__.Footer, null));
  }
  if (error) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, "Error: ", error), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_11__.Footer, null));
  }
  if (!userData) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, "Failed to load user data"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_11__.Footer, null));
  }
  const canOpenAppearance = isMyProfile && Boolean(session === null || session === void 0 ? void 0 : session.id) && String(session.id) === String(userData.id);
  const applyAppearance = updated => {
    if (String(updated.id) !== String(userData.id)) return;
    const changes = {
      gradient: updated.profile.gradient,
      avatarFrame: updated.profile.avatarFrame
    };
    setUserData(previous => _objectSpread(_objectSpread({}, previous), {}, {
      profile: _objectSpread(_objectSpread({}, previous.profile), changes)
    }));
    const nextSession = _objectSpread(_objectSpread({}, session), {}, {
      profile: _objectSpread(_objectSpread({}, session.profile), changes)
    });
    setSession(nextSession);
    props.updateSession(nextSession);
  };
  const joinDate = userData.joinedAt ? new Date(userData.joinedAt) : null;
  const lastActiveDate = userData.lastActive ? new Date(userData.lastActive) : null;

  /* eslint-disable max-len, react/jsx-no-bind */
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.container,
    dir: props.isRtl ? 'rtl' : 'ltr'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userAboutWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userAbout
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_user_css__WEBPACK_IMPORTED_MODULE_8__.section, _user_css__WEBPACK_IMPORTED_MODULE_8__.userHeader),
    style: {
      backgroundImage: (0,_lib_gradient_maker__WEBPACK_IMPORTED_MODULE_22__.profileBackground)(userData.profile.gradient) || avatarBackground
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("input", {
    type: "file",
    accept: ".png,.jpg,.jpeg,.img,.gif",
    ref: fileInputRef,
    onChange: handleChangeAvatar,
    style: {
      display: 'none'
    }
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_24__["default"]
  // eslint-disable-next-line max-len
  , {
    avatarSrc: "https://api.dashblocks.org/users/avatars/".concat(userData.profile.avatarId, "?t=").concat(avatarCacheBuster),
    avatarClassName: _user_css__WEBPACK_IMPORTED_MODULE_8__.avatar,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.avatarContainer,
    frameId: userData.profile.avatarFrame,
    onClick: handleAvatarClick,
    style: isMyProfile ? {
      cursor: 'pointer'
    } : null
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userInfo
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userInfoRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, userData.username), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userId
  }, "#", userData.id), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_user_css__WEBPACK_IMPORTED_MODULE_8__.roleBadge, {
      [_user_css__WEBPACK_IMPORTED_MODULE_8__.dashSupporterRoleBadge]: userData.role === 'dash-supporter'
    })
  }, userData.role === 'dashteam' ? props.intl.formatMessage(messages.dashTeamDeveloperRole) : userData.role === 'dt-moderator' ? props.intl.formatMessage(messages.dashTeamModeratorRole) : userData.role === 'dasher+' ? props.intl.formatMessage(messages.dasherPlusRole) : userData.role === 'dash-supporter' ? props.intl.formatMessage(messages.dashSupporterRole) : props.intl.formatMessage(messages.dasherRole))), canOpenAppearance && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_user_css__WEBPACK_IMPORTED_MODULE_8__.followButton, _user_css__WEBPACK_IMPORTED_MODULE_8__.appearanceButton),
    type: "button",
    onClick: () => setAppearanceOpen(true)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    id: "dash.appearance.title",
    defaultMessage: "Appearance"
  })), canOpenAppearance && appearanceOpen && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_appearance_appearance_jsx__WEBPACK_IMPORTED_MODULE_21__["default"], {
    key: userData.id,
    avatarBackground: avatarBackground,
    avatarSrc: "https://api.dashblocks.org/users/avatars/".concat(userData.profile.avatarId, "?t=").concat(avatarCacheBuster),
    canSave: ['dash-supporter', 'dt-moderator', 'dashteam'].includes(session.role),
    user: userData,
    onClose: () => setAppearanceOpen(false),
    onSaved: applyAppearance
  }), !isMyProfile && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_17__["default"], {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.followButton,
    disabled: followButtonDisabled,
    onClick: handleClickFollowButton
  }, followButtonDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_18__["default"], {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.spinner,
    small: true
  }) : isFollowing ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Unfollow",
    id: "dash.user.unfollow"
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Follow",
    id: "dash.user.follow"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userInfoRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Joined: {date}",
    id: "dash.user.joinedAt",
    values: {
      date: joinDate ? relativeTimeSupported() ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
        title: "".concat(props.intl.formatDate(joinDate), ", ").concat(props.intl.formatTime(joinDate))
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedRelative, {
        value: joinDate
      })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedDate, {
        value: joinDate
      }) : '?'
    }
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Last Active: {date}",
    id: "dash.user.lastActive",
    values: {
      date: lastActiveDate ? relativeTimeSupported() ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
        title: "".concat(props.intl.formatDate(lastActiveDate), ", ").concat(props.intl.formatTime(lastActiveDate))
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedRelative, {
        value: lastActiveDate
      })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedDate, {
        value: lastActiveDate
      }) : '?'
    }
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Description",
    id: "dash.home.tab.description"
  })), isMyProfile || (session === null || session === void 0 ? void 0 : session.role) === 'dashteam' || (session === null || session === void 0 ? void 0 : session.role) === 'dt-moderator' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(BufferedInput, {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.descriptionField,
    maxLength: "1000",
    multiline: true
    // eslint-disable-next-line max-len
    ,
    placeholder: props.intl.formatMessage(userData.role === 'dasher' ? messages.descriptionInputPlaceholderForDasher : messages.descriptionInputPlaceholder),
    tabIndex: "0",
    value: userData.profile.description,
    onSubmit: handleChangeDescription,
    disabled: descriptionDisabled
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.description
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, userData.profile.description ? (0,_lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_12__["default"])(userData.profile.description, true) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("i", null, props.intl.formatMessage(messages.descriptionPlaceholder))))), (session === null || session === void 0 ? void 0 : session.role) !== 'dasher' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section
  }, links.map((link, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    key: index,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userLinkItem
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userLinkIcon,
    draggable: false,
    src: (_icon_link_svg__WEBPACK_IMPORTED_MODULE_25___default())
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
    href: link.link,
    target: "_blank",
    rel: "noopener noreferrer"
  }, link.label || 'Link'), isMyProfile && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userLinkButton
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => handleUpdateLink(index),
    disabled: linksActionDisabled
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
    src: (_icon_edit_svg__WEBPACK_IMPORTED_MODULE_26___default()),
    alt: "Update link",
    draggable: false
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("button", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userLinkButton
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => handleRemoveLink(index),
    disabled: linksActionDisabled
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
    src: (_icon_delete_svg__WEBPACK_IMPORTED_MODULE_27___default()),
    alt: "Remove",
    draggable: false
  }))))), isMyProfile && links.length < 5 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userLinkItem
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userLinkIcon,
    draggable: false,
    src: (_icon_link_svg__WEBPACK_IMPORTED_MODULE_25___default())
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_17__["default"], {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.setRecommendedProjectButton,
    disabled: linksActionDisabled,
    onClick: handleAddLink
  }, linksActionDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_18__["default"], {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Add link",
    id: "dash.user.myLinks.add"
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Achievements",
    id: "dash.user.achievements"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.achievements
  }, achievements.length > 0 ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.achievementList
  }, achievements.map((achievement, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.achievement,
    key: index
  }, getAchievement(achievement), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.achievementDate
  }, achievement.date ? relativeTimeSupported() ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
    title: "".concat(props.intl.formatDate(new Date(achievement.date)), ", ").concat(props.intl.formatTime(new Date(achievement.date)))
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedRelative, {
    value: new Date(achievement.date)
  })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedDate, {
    value: new Date(achievement.date)
  }) : '?')))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "The user has no achievements",
    id: "dash.user.achievements.placeholder"
  }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userMain
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.userRecommendedAndActions
  }, (((_userData$profile$rec = userData.profile.recommendedProject) === null || _userData$profile$rec === void 0 ? void 0 : _userData$profile$rec.id) || isMyProfile) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Recommended Project",
    id: "dash.user.recommendedProject"
  })), ((_userData$profile$rec2 = userData.profile.recommendedProject) === null || _userData$profile$rec2 === void 0 ? void 0 : _userData$profile$rec2.id) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.recommendedProject,
    title: props.intl.formatMessage(messages.hoverText, {
      author: userData.username,
      title: userData.profile.recommendedProject.name || 'Unknown'
    })
    // eslint-disable-next-line react/jsx-no-bind, max-len
    ,
    onClick: () => window.open("./#".concat(userData.profile.recommendedProject.id), '_blank')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
    draggable: false,
    src: "https://api.dashblocks.org/projects/thumbnails/".concat(userData.profile.recommendedProject.thumbnailId || 1),
    alt: userData.profile.recommendedProject.id
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, userData.profile.recommendedProject.name || 'Unknown')), isMyProfile && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_17__["default"], {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.setRecommendedProjectButton,
    disabled: recommendProjectButtonDisabled,
    onClick: handleSetRecommendedProject
  }, recommendProjectButtonDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_18__["default"], {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Set recommended project",
    id: "dash.user.recommendedProject.set"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "What I've Been Doing",
    id: "dash.user.recentActions"
  })), actions.length > 0 ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.actionsGrid
  }, actions.map((action, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    key: index,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.actionContent
  }, getActionContent(action), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.actionDate
  }, action.date ? relativeTimeSupported() ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
    title: "".concat(props.intl.formatDate(new Date(action.date)), ", ").concat(props.intl.formatTime(new Date(action.date)))
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedRelative, {
    value: new Date(action.date)
  })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedDate, {
    value: new Date(action.date)
  }) : '?'))), hasMoreActions && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_17__["default"], {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.loadMoreButton,
    onClick: handleLoadMoreActions,
    disabled: actionsLoading
  }, actionsLoading ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_18__["default"], {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Load more",
    id: "dash.messages.loadMore"
  }))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "This user has no recent actions",
    id: "dash.user.recentActions.placeholder"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.sectionHeader
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Projects ({projectsCount})",
    id: "dash.user.projects",
    values: {
      projectsCount: userData.profile.stats.projects
    }
  })), projects.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
    onClick: () => window.open("./search?q=author%3A".concat(encodeURIComponent(userData.username)), '_blank'),
    target: "_blank",
    rel: "noopener noreferrer",
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.viewAllLink
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "View all",
    id: "dash.user.viewAll"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.projectGrid
  }, projects.length > 0 ? projects.map(project => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    key: project.id,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.projectCard,
    title: props.intl.formatMessage(messages.hoverText, {
      author: userData.username,
      title: project.name
    })
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => window.open("./#".concat(project.id), '_blank')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.thumbWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
    draggable: false,
    src: "https://api.dashblocks.org/projects/thumbnails/".concat(project.thumbnailId || 1),
    alt: project.id
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.projectInfo
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, project.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "by {author}",
    id: "tw.studioview.authorAttribution",
    values: {
      author: userData.username
    }
  }))))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "This user has no projects",
    id: "dash.user.projects.placeholder"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.sectionHeader
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Studios ({studiosCount})",
    id: "dash.user.studios",
    values: {
      studiosCount: userData.profile.stats.studios
    }
  })), studios.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
    onClick: () => window.open("./search?q=owner%3A".concat(encodeURIComponent(userData.username), "&type=studios"), '_blank'),
    target: "_blank",
    rel: "noopener noreferrer",
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.viewAllLink
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "View all",
    id: "dash.user.viewAll"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.studioGrid
  }, studios.length > 0 ? studios.map(studio => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    key: studio.id,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.studioCard,
    title: props.intl.formatMessage(messages.hoverText, {
      author: studio.owner.username,
      title: studio.name
    })
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => window.open("./studio#".concat(studio.id), '_blank')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.studioThumbWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
    draggable: false,
    src: "https://api.dashblocks.org/studios/thumbnails/".concat(studio.thumbnailId || 1),
    alt: studio.id
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.studioInfo
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, studio.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "by {author}",
    id: "tw.studioview.authorAttribution",
    values: {
      author: studio.owner.username
    }
  }))))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "This user has no studios",
    id: "dash.user.studios.placeholder"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.sectionHeader
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Followers ({followersCount})",
    id: "dash.user.followers",
    values: {
      followersCount: userData.profile.stats.followers
    }
  })), followers.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
    onClick: () => window.open("./user-followers#".concat(userData.username), '_blank'),
    target: "_blank",
    rel: "noopener noreferrer",
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.viewAllLink
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "View all",
    id: "dash.user.viewAll"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.followList
  }, followers.length > 0 ? followers.map(follower => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    key: follower.id,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.followCard
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => window.open("./user#".concat(follower.id), '_blank')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_24__["default"], {
    avatarSrc: "https://api.dashblocks.org/users/avatars/".concat(follower.profile.avatarId),
    avatarClassName: _user_css__WEBPACK_IMPORTED_MODULE_8__.followAvatar,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.followAvatarContainer,
    frameId: follower.profile.avatarFrame
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.followUsername
  }, follower.username))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "This user has no followers",
    id: "dash.user.followers.placeholder"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.sectionHeader
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Following ({followingCount})",
    id: "dash.user.following",
    values: {
      followingCount: userData.profile.stats.following
    }
  })), following.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
    onClick: () => window.open("./user-following#".concat(userData.username), '_blank'),
    target: "_blank",
    rel: "noopener noreferrer",
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.viewAllLink
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "View all",
    id: "dash.user.viewAll"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.followList
  }, following.length > 0 ? following.map(followed => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    key: followed.id,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.followCard
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => window.open("./user#".concat(followed.id), '_blank')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_24__["default"], {
    avatarSrc: "https://api.dashblocks.org/users/avatars/".concat(followed.profile.avatarId),
    avatarClassName: _user_css__WEBPACK_IMPORTED_MODULE_8__.followAvatar,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.followAvatarContainer,
    frameId: followed.profile.avatarFrame
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.followUsername
  }, followed.username))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "This user is not following anyone",
    id: "dash.user.following.placeholder"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_comments_comments_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
    key: userData.id,
    className: _user_css__WEBPACK_IMPORTED_MODULE_8__.section,
    headerClassName: _user_css__WEBPACK_IMPORTED_MODULE_8__.sectionHeader,
    scope: "users",
    session: session,
    targetId: String(userData.id)
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_11__.Footer, null)));
  /* eslint-enable react/jsx-no-bind, max-len */
};
User.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_5__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  updateSession: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired
};
const mapStateToProps = state => ({
  isRtl: state.locales.isRtl
});
const mapDispatchToProps = dispatch => ({
  updateSession: session => dispatch((0,_reducers_dash__WEBPACK_IMPORTED_MODULE_23__.setSession)(session))
});
const ConnectedUser = (0,react_intl__WEBPACK_IMPORTED_MODULE_5__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_4__.connect)(mapStateToProps, mapDispatchToProps)(User));
const WrappedUser = (0,_lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_6__["default"])(ConnectedUser);
(0,_app_target__WEBPACK_IMPORTED_MODULE_7__["default"])(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(WrappedUser, null));

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-appearance/appearance.css"
/*!******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-appearance/appearance.css ***!
  \******************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   actions: () => (/* binding */ actions),
/* harmony export */   avatar: () => (/* binding */ avatar),
/* harmony export */   body: () => (/* binding */ body),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   editor: () => (/* binding */ editor),
/* harmony export */   "frame-card": () => (/* binding */ _4),
/* harmony export */   frameCard: () => (/* binding */ frameCard),
/* harmony export */   frames: () => (/* binding */ frames),
/* harmony export */   handle: () => (/* binding */ handle),
/* harmony export */   "large-avatar": () => (/* binding */ _1),
/* harmony export */   largeAvatar: () => (/* binding */ largeAvatar),
/* harmony export */   modal: () => (/* binding */ modal),
/* harmony export */   preview: () => (/* binding */ preview),
/* harmony export */   rail: () => (/* binding */ rail),
/* harmony export */   row: () => (/* binding */ row),
/* harmony export */   "small-avatar": () => (/* binding */ _2),
/* harmony export */   smallAvatar: () => (/* binding */ smallAvatar),
/* harmony export */   "support-button": () => (/* binding */ _3),
/* harmony export */   supportButton: () => (/* binding */ supportButton),
/* harmony export */   tile: () => (/* binding */ tile),
/* harmony export */   toggle: () => (/* binding */ toggle)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* overridden by src/lib/themes/guiHelpers.js */

/* make sure to keep these in sync with other constants,
e.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */

/* layout contants from \`layout-constants.js\` */

.appearance_modal_re2rw.appearance_modal_re2rw {
    width: min(36rem, calc(100vw - 1.5rem));
    margin: min(8vh, 4rem) auto;
}

.appearance_body_RUoFO {
    padding: clamp(0.875rem, 4vw, 2rem);
    max-height: calc(84vh - 3.5rem);
    overflow: auto;
    background: var(--ui-modal-background);
    color: var(--ui-modal-foreground);
}

.appearance_preview_qlcyY, .appearance_row_nVgTS, .appearance_toggle_Tdmkl, .appearance_actions_GcbW0 {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.appearance_preview_qlcyY {
    padding: 1rem 1.25rem;
    overflow-wrap: anywhere;
    background-color: var(--ui-tertiary);
    border: 1px solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    font-size: 1.125rem;
}

.appearance_large-avatar_Oi5r7, .appearance_small-avatar_eVxeT {
    flex-shrink: 0;
    width: 4.5rem;
    height: 4.5rem;
}

.appearance_small-avatar_eVxeT {
    width: 3rem;
    height: 3rem;
}

.appearance_avatar_ei2ej {
    border-radius: 0.5rem;
    object-fit: cover;
}

.appearance_body_RUoFO fieldset {
    min-width: 0;
    margin: 1.25rem 0 0;
    padding: 0;
    border: 0;
}

.appearance_body_RUoFO legend {
    margin-bottom: 0.65rem;
    padding: 0;
    font-weight: bold;
}

.appearance_toggle_Tdmkl, .appearance_row_nVgTS label, .appearance_tile_E5zj_ {
    font-size: 0.875rem;
}

.appearance_editor_iX4ER {
    padding: 0.75rem;
    margin-top: 0.5rem;
    border: 1px solid var(--ui-black-transparent);
    border-radius: 0.5rem;
}

.appearance_rail_GEg_F {
    position: relative;
    height: 2.25rem;
    margin: 0.35rem 0.65rem 1.2rem;
    border-radius: 0.25rem;
}

.appearance_body_RUoFO button,
.appearance_support-button_S9iJ9 {
    padding: 0.5rem 0.75rem;
    font: inherit;
    font-size: 0.875rem;
    font-weight: bold;
    border: 1px solid var(--ui-black-transparent);
    border-radius: 0.25rem;
    background: var(--ui-tertiary);
    color: var(--text-primary);
    cursor: pointer;
}

.appearance_body_RUoFO button.appearance_handle_muTSL {
    position: absolute;
    bottom: -0.55rem;
    width: 1.35rem;
    height: 1.35rem;
    padding: 0;
    transform: translateX(-50%);
    border: 2px solid white;
    box-shadow: 0 0 0 1px var(--ui-black-transparent);
    touch-action: none;
    cursor: ew-resize;
}

.appearance_handle_muTSL[aria-pressed="true"] {
    z-index: 1;
    outline: 2px solid var(--looks-secondary);
}

.appearance_row_nVgTS {
    flex-wrap: wrap;
    margin-top: 0.65rem;
}

.appearance_row_nVgTS label {
    display: grid;
    flex: 1 1 5.5rem;
    min-width: 0;
    gap: 0.25rem;
}

.appearance_row_nVgTS input {
    width: 100%;
    accent-color: var(--looks-secondary);
}

.appearance_frames_EvDp8 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
    gap: 0.5rem;
}

.appearance_frame-card_zFNAq {
    position: relative;
    cursor: pointer;
}

.appearance_frame-card_zFNAq input {
    position: absolute;
    opacity: 0;
}

.appearance_tile_E5zj_ {
    display: flex;
    height: 100%;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 0.25rem;
    text-align: center;
    overflow-wrap: anywhere;
    border: 2px solid var(--ui-black-transparent);
    border-radius: 0.5rem;
}

.appearance_frame-card_zFNAq input:checked + .appearance_tile_E5zj_ {
    border-color: var(--looks-secondary);
    background: var(--ui-tertiary);
}

.appearance_frame-card_zFNAq input:focus-visible + .appearance_tile_E5zj_,
.appearance_body_RUoFO button:focus-visible,
.appearance_support-button_S9iJ9:focus-visible {
    outline: 2px solid var(--looks-secondary);
    outline-offset: 2px;
}

.appearance_actions_GcbW0 {
    justify-content: flex-end;
    margin-top: 1.25rem;
}

.appearance_actions_GcbW0 button:last-child,
.appearance_actions_GcbW0 .appearance_support-button_S9iJ9 {
    background: var(--looks-secondary);
    color: white;
}

.appearance_support-button_S9iJ9 {
    text-align: center;
    text-decoration: none;
}

.appearance_body_RUoFO button:disabled {
    cursor: default;
    opacity: 0.55;
}
`, "",{"version":3,"sources":["webpack://./src/components/dash-appearance/appearance.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;sDACsD;;AAEtD,+CAA+C;;AAE/C;IACI,uCAAuC;IACvC,2BAA2B;AAC/B;;AAEA;IACI,mCAAmC;IACnC,+BAA+B;IAC/B,cAAc;IACd,sCAAsC;IACtC,iCAAiC;AACrC;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,YAAY;AAChB;;AAEA;IACI,qBAAqB;IACrB,uBAAuB;IACvB,oCAAoC;IACpC,6CAA6C;IAC7C,qBAAqB;IACrB,mBAAmB;AACvB;;AAEA;IACI,cAAc;IACd,aAAa;IACb,cAAc;AAClB;;AAEA;IACI,WAAW;IACX,YAAY;AAChB;;AAEA;IACI,qBAAqB;IACrB,iBAAiB;AACrB;;AAEA;IACI,YAAY;IACZ,mBAAmB;IACnB,UAAU;IACV,SAAS;AACb;;AAEA;IACI,sBAAsB;IACtB,UAAU;IACV,iBAAiB;AACrB;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,gBAAgB;IAChB,kBAAkB;IAClB,6CAA6C;IAC7C,qBAAqB;AACzB;;AAEA;IACI,kBAAkB;IAClB,eAAe;IACf,8BAA8B;IAC9B,sBAAsB;AAC1B;;AAEA;;IAEI,uBAAuB;IACvB,aAAa;IACb,mBAAmB;IACnB,iBAAiB;IACjB,6CAA6C;IAC7C,sBAAsB;IACtB,8BAA8B;IAC9B,0BAA0B;IAC1B,eAAe;AACnB;;AAEA;IACI,kBAAkB;IAClB,gBAAgB;IAChB,cAAc;IACd,eAAe;IACf,UAAU;IACV,2BAA2B;IAC3B,uBAAuB;IACvB,iDAAiD;IACjD,kBAAkB;IAClB,iBAAiB;AACrB;;AAEA;IACI,UAAU;IACV,yCAAyC;AAC7C;;AAEA;IACI,eAAe;IACf,mBAAmB;AACvB;;AAEA;IACI,aAAa;IACb,gBAAgB;IAChB,YAAY;IACZ,YAAY;AAChB;;AAEA;IACI,WAAW;IACX,oCAAoC;AACxC;;AAEA;IACI,aAAa;IACb,4DAA4D;IAC5D,WAAW;AACf;;AAEA;IACI,kBAAkB;IAClB,eAAe;AACnB;;AAEA;IACI,kBAAkB;IAClB,UAAU;AACd;;AAEA;IACI,aAAa;IACb,YAAY;IACZ,sBAAsB;IACtB,mBAAmB;IACnB,uBAAuB;IACvB,WAAW;IACX,wBAAwB;IACxB,kBAAkB;IAClB,uBAAuB;IACvB,6CAA6C;IAC7C,qBAAqB;AACzB;;AAEA;IACI,oCAAoC;IACpC,8BAA8B;AAClC;;AAEA;;;IAGI,yCAAyC;IACzC,mBAAmB;AACvB;;AAEA;IACI,yBAAyB;IACzB,mBAAmB;AACvB;;AAEA;;IAEI,kCAAkC;IAClC,YAAY;AAChB;;AAEA;IACI,kBAAkB;IAClB,qBAAqB;AACzB;;AAEA;IACI,eAAe;IACf,aAAa;AACjB","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n.modal.modal {\n    width: min(36rem, calc(100vw - 1.5rem));\n    margin: min(8vh, 4rem) auto;\n}\n\n.body {\n    padding: clamp(0.875rem, 4vw, 2rem);\n    max-height: calc(84vh - 3.5rem);\n    overflow: auto;\n    background: var(--ui-modal-background);\n    color: var(--ui-modal-foreground);\n}\n\n.preview, .row, .toggle, .actions {\n    display: flex;\n    align-items: center;\n    gap: 0.75rem;\n}\n\n.preview {\n    padding: 1rem 1.25rem;\n    overflow-wrap: anywhere;\n    background-color: var(--ui-tertiary);\n    border: 1px solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    font-size: 1.125rem;\n}\n\n.large-avatar, .small-avatar {\n    flex-shrink: 0;\n    width: 4.5rem;\n    height: 4.5rem;\n}\n\n.small-avatar {\n    width: 3rem;\n    height: 3rem;\n}\n\n.avatar {\n    border-radius: 0.5rem;\n    object-fit: cover;\n}\n\n.body fieldset {\n    min-width: 0;\n    margin: 1.25rem 0 0;\n    padding: 0;\n    border: 0;\n}\n\n.body legend {\n    margin-bottom: 0.65rem;\n    padding: 0;\n    font-weight: bold;\n}\n\n.toggle, .row label, .tile {\n    font-size: 0.875rem;\n}\n\n.editor {\n    padding: 0.75rem;\n    margin-top: 0.5rem;\n    border: 1px solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n}\n\n.rail {\n    position: relative;\n    height: 2.25rem;\n    margin: 0.35rem 0.65rem 1.2rem;\n    border-radius: 0.25rem;\n}\n\n.body button,\n.support-button {\n    padding: 0.5rem 0.75rem;\n    font: inherit;\n    font-size: 0.875rem;\n    font-weight: bold;\n    border: 1px solid var(--ui-black-transparent);\n    border-radius: 0.25rem;\n    background: var(--ui-tertiary);\n    color: var(--text-primary);\n    cursor: pointer;\n}\n\n.body button.handle {\n    position: absolute;\n    bottom: -0.55rem;\n    width: 1.35rem;\n    height: 1.35rem;\n    padding: 0;\n    transform: translateX(-50%);\n    border: 2px solid white;\n    box-shadow: 0 0 0 1px var(--ui-black-transparent);\n    touch-action: none;\n    cursor: ew-resize;\n}\n\n.handle[aria-pressed=\"true\"] {\n    z-index: 1;\n    outline: 2px solid var(--looks-secondary);\n}\n\n.row {\n    flex-wrap: wrap;\n    margin-top: 0.65rem;\n}\n\n.row label {\n    display: grid;\n    flex: 1 1 5.5rem;\n    min-width: 0;\n    gap: 0.25rem;\n}\n\n.row input {\n    width: 100%;\n    accent-color: var(--looks-secondary);\n}\n\n.frames {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));\n    gap: 0.5rem;\n}\n\n.frame-card {\n    position: relative;\n    cursor: pointer;\n}\n\n.frame-card input {\n    position: absolute;\n    opacity: 0;\n}\n\n.tile {\n    display: flex;\n    height: 100%;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 0.5rem;\n    padding: 0.75rem 0.25rem;\n    text-align: center;\n    overflow-wrap: anywhere;\n    border: 2px solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n}\n\n.frame-card input:checked + .tile {\n    border-color: var(--looks-secondary);\n    background: var(--ui-tertiary);\n}\n\n.frame-card input:focus-visible + .tile,\n.body button:focus-visible,\n.support-button:focus-visible {\n    outline: 2px solid var(--looks-secondary);\n    outline-offset: 2px;\n}\n\n.actions {\n    justify-content: flex-end;\n    margin-top: 1.25rem;\n}\n\n.actions button:last-child,\n.actions .support-button {\n    background: var(--looks-secondary);\n    color: white;\n}\n\n.support-button {\n    text-align: center;\n    text-decoration: none;\n}\n\n.body button:disabled {\n    cursor: default;\n    opacity: 0.55;\n}\n"],"sourceRoot":""}]);
// Exports
var modal = `appearance_modal_re2rw`;
var body = `appearance_body_RUoFO`;
var preview = `appearance_preview_qlcyY`;
var row = `appearance_row_nVgTS`;
var toggle = `appearance_toggle_Tdmkl`;
var actions = `appearance_actions_GcbW0`;
var _1 = `appearance_large-avatar_Oi5r7`;

var largeAvatar = `appearance_large-avatar_Oi5r7`;
var _2 = `appearance_small-avatar_eVxeT`;

var smallAvatar = `appearance_small-avatar_eVxeT`;
var avatar = `appearance_avatar_ei2ej`;
var tile = `appearance_tile_E5zj_`;
var editor = `appearance_editor_iX4ER`;
var rail = `appearance_rail_GEg_F`;
var _3 = `appearance_support-button_S9iJ9`;

var supportButton = `appearance_support-button_S9iJ9`;
var handle = `appearance_handle_muTSL`;
var frames = `appearance_frames_EvDp8`;
var _4 = `appearance_frame-card_zFNAq`;

var frameCard = `appearance_frame-card_zFNAq`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/user/user.css"
/*!*************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/user/user.css ***!
  \*************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "action-content": () => (/* binding */ _1f),
/* harmony export */   "action-date": () => (/* binding */ _20),
/* harmony export */   actionContent: () => (/* binding */ actionContent),
/* harmony export */   actionDate: () => (/* binding */ actionDate),
/* harmony export */   "actions-grid": () => (/* binding */ _1e),
/* harmony export */   actionsGrid: () => (/* binding */ actionsGrid),
/* harmony export */   "appearance-button": () => (/* binding */ _27),
/* harmony export */   appearanceButton: () => (/* binding */ appearanceButton),
/* harmony export */   avatar: () => (/* binding */ avatar),
/* harmony export */   "avatar-container": () => (/* binding */ _5),
/* harmony export */   avatarContainer: () => (/* binding */ avatarContainer),
/* harmony export */   container: () => (/* binding */ container),
/* harmony export */   "dash-supporter-role-badge": () => (/* binding */ _9),
/* harmony export */   "dash-supporter-role-badge-anim": () => (/* binding */ _a),
/* harmony export */   dashSupporterRoleBadge: () => (/* binding */ dashSupporterRoleBadge),
/* harmony export */   dashSupporterRoleBadgeAnim: () => (/* binding */ dashSupporterRoleBadgeAnim),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   description: () => (/* binding */ description),
/* harmony export */   "description-field": () => (/* binding */ _c),
/* harmony export */   descriptionField: () => (/* binding */ descriptionField),
/* harmony export */   "follow-avatar": () => (/* binding */ _25),
/* harmony export */   "follow-avatar-container": () => (/* binding */ _24),
/* harmony export */   "follow-button": () => (/* binding */ _b),
/* harmony export */   "follow-card": () => (/* binding */ _23),
/* harmony export */   "follow-list": () => (/* binding */ _22),
/* harmony export */   "follow-username": () => (/* binding */ _26),
/* harmony export */   followAvatar: () => (/* binding */ followAvatar),
/* harmony export */   followAvatarContainer: () => (/* binding */ followAvatarContainer),
/* harmony export */   followButton: () => (/* binding */ followButton),
/* harmony export */   followCard: () => (/* binding */ followCard),
/* harmony export */   followList: () => (/* binding */ followList),
/* harmony export */   followUsername: () => (/* binding */ followUsername),
/* harmony export */   "load-more-button": () => (/* binding */ _21),
/* harmony export */   loadMoreButton: () => (/* binding */ loadMoreButton),
/* harmony export */   "project-card": () => (/* binding */ _17),
/* harmony export */   "project-grid": () => (/* binding */ _15),
/* harmony export */   "project-info": () => (/* binding */ _1b),
/* harmony export */   projectCard: () => (/* binding */ projectCard),
/* harmony export */   projectGrid: () => (/* binding */ projectGrid),
/* harmony export */   projectInfo: () => (/* binding */ projectInfo),
/* harmony export */   "recommended-project": () => (/* binding */ _1c),
/* harmony export */   recommendedProject: () => (/* binding */ recommendedProject),
/* harmony export */   "role-badge": () => (/* binding */ _8),
/* harmony export */   roleBadge: () => (/* binding */ roleBadge),
/* harmony export */   section: () => (/* binding */ section),
/* harmony export */   "section-header": () => (/* binding */ _12),
/* harmony export */   sectionHeader: () => (/* binding */ sectionHeader),
/* harmony export */   "set-recommended-project-button": () => (/* binding */ _1d),
/* harmony export */   setRecommendedProjectButton: () => (/* binding */ setRecommendedProjectButton),
/* harmony export */   spinner: () => (/* binding */ spinner),
/* harmony export */   "studio-card": () => (/* binding */ _16),
/* harmony export */   "studio-grid": () => (/* binding */ _14),
/* harmony export */   "studio-info": () => (/* binding */ _1a),
/* harmony export */   "studio-thumb-wrapper": () => (/* binding */ _19),
/* harmony export */   studioCard: () => (/* binding */ studioCard),
/* harmony export */   studioGrid: () => (/* binding */ studioGrid),
/* harmony export */   studioInfo: () => (/* binding */ studioInfo),
/* harmony export */   studioThumbWrapper: () => (/* binding */ studioThumbWrapper),
/* harmony export */   "thumb-wrapper": () => (/* binding */ _18),
/* harmony export */   thumbWrapper: () => (/* binding */ thumbWrapper),
/* harmony export */   "user-about": () => (/* binding */ _4),
/* harmony export */   "user-about-wrapper": () => (/* binding */ _3),
/* harmony export */   "user-header": () => (/* binding */ _2),
/* harmony export */   "user-info": () => (/* binding */ _6),
/* harmony export */   "user-info-row": () => (/* binding */ _7),
/* harmony export */   "user-link-button": () => (/* binding */ _f),
/* harmony export */   "user-link-icon": () => (/* binding */ _e),
/* harmony export */   "user-link-item": () => (/* binding */ _d),
/* harmony export */   "user-main": () => (/* binding */ _10),
/* harmony export */   "user-recommended-and-actions": () => (/* binding */ _11),
/* harmony export */   "user-wrapper": () => (/* binding */ _1),
/* harmony export */   userAbout: () => (/* binding */ userAbout),
/* harmony export */   userAboutWrapper: () => (/* binding */ userAboutWrapper),
/* harmony export */   userHeader: () => (/* binding */ userHeader),
/* harmony export */   userInfo: () => (/* binding */ userInfo),
/* harmony export */   userInfoRow: () => (/* binding */ userInfoRow),
/* harmony export */   userLinkButton: () => (/* binding */ userLinkButton),
/* harmony export */   userLinkIcon: () => (/* binding */ userLinkIcon),
/* harmony export */   userLinkItem: () => (/* binding */ userLinkItem),
/* harmony export */   userMain: () => (/* binding */ userMain),
/* harmony export */   userRecommendedAndActions: () => (/* binding */ userRecommendedAndActions),
/* harmony export */   userWrapper: () => (/* binding */ userWrapper),
/* harmony export */   "view-all-link": () => (/* binding */ _13),
/* harmony export */   viewAllLink: () => (/* binding */ viewAllLink)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* overridden by src/lib/themes/guiHelpers.js */

/* make sure to keep these in sync with other constants,
e.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */

/* layout contants from \`layout-constants.js\` */

/*
    Contains constants for the z-index values of elements that are part of the global stack context.
    In other words, z-index values that are "inside" a component are not added here.
    This prevents conflicts between identical z-index values in different components.
*/

/* Toolbox z-index: 40; set in scratch-blocks */

/* tooltips should go over add buttons if they overlap */

/* monitors go over add buttons */

/* "ask" block text input goes above monitors */

/* menu-bar should go over monitors, alerts and tutorials */

/* behind menu-bar */

/* Block drag z-index: 1000; default 50 is overriden in blocks.css */

/* so it is draggable into other panes */

/* behind modals */

/* behind modals */

/* in most interfaces, the context menu is always on top */

/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */

h1,
h2,
h3,
h4,
h5,
p {
    margin: 0;
    padding: 0;
    border: 0;
}

h1,
h2,
h3,
h4,
h5 {
    font-weight: bold;
    line-height: 1.7em;
}

h1 {
    font-weight: 2.5rem;
}

h2 {
    font-weight: 2rem;
}

h3 {
    font-size: 1.4rem;
}

h4 {
    font-size: 1rem;
}

a {
    color: var(--link-color);
    cursor: pointer;
    text-decoration: underline;
}

* {
    box-sizing: border-box;
}

body {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    margin: 0px;
}

.user_container_ym3HA {
    position: absolute;
    left: 0;
    width: 100%;
    max-width: 100%;
    background: var(--page-background);
    color: var(--page-foreground);
}

.user_user-wrapper_P8m_W {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    background: var(--ui-primary);
    margin: 0px;
    padding: 0.5rem;
    width: 100%;
}

.user_section_lOmTA {
    width: 100%;
    background: var(--ui-white);
    margin: 0px;
    padding: 0.5rem;
    border-radius: 0.5rem;
    border: 0.0625rem solid var(--ui-black-transparent);
}

.user_user-header__qOMO {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: calc(2 * 0.5rem);
    background-size: cover;
    background-position: center;
    position: relative;
    width: 100%;
}

.user_user-about-wrapper_G1j3w {
    flex: 1 20rem;
}

.user_user-about_rzfLB {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    position: -webkit-sticky;
    position: sticky;
    top: 0.5rem;
    width: 100%;
    margin: 0px;
}

.user_avatar-container_ibvAH {
    width: 5rem;
    height: 5rem;
    min-width: 5rem;
    min-height: 5rem;
}

.user_avatar__n3GU {
    border-radius: 0.5rem;
}

.user_user-info_AcJm8 {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.user_user-info-row_OHZqx {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
}

.user_role-badge_X_4KF {
    background-color: var(--motion-tertiary);
    color: var(--ui-white);
    border: 1px solid var(--ui-black-transparent);
    padding: 0.25rem 0.5rem;
    border-radius: 1rem;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
}

.user_dash-supporter-role-badge_M6hn6 {
    background: linear-gradient(to right, #ff884c, #ff574d, #ffa74d, #f4654a);
    background-size: 200%;
    animation: user_dash-supporter-role-badge-anim_HAKCC ease-in-out 6s infinite;
}

@keyframes user_dash-supporter-role-badge-anim_HAKCC {
    0%, 100% {
        background-position-x: 0;
    }
    50% {
        background-position-x: 100%;
    }
}

.user_follow-button_Ym0tj {
    display: inline-block;
    background-color: var(--looks-secondary);
    color: var(--ui-white); 
    margin-left: auto;
    margin-right: 0.5rem;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
    margin: 0;
}

.user_spinner_UJelm {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 10vh;
}

.user_description_QAhsi {
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    height: 10rem;
    overflow-y: auto;
    padding: 0.5rem;

    white-space: pre-wrap;
    word-wrap: break-word;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 0.8rem;
    color: var(--text-primary);
    background-color: var(--input-background);
}

.user_description-field_qPijY {
    width: 100% !important;
    height: 10rem !important;
    resize: none !important;
    white-space: pre-wrap !important;
    word-wrap: break-word !important;
    border: 0.0625rem dashed var(--ui-black-transparent) !important;
    border-radius: 0.5rem !important;
    background-color: var(--project-title-inactive) !important;
    background-clip: padding-box;
    padding: 0.5rem !important;
}

.user_description-field_qPijY {
    color: var(--text-primary) !important;
    font-weight: bold !important;
    font-size: .8rem !important;
}

.user_description-field_qPijY::-ms-input-placeholder {
    color: var(--text-primary) !important;
    opacity: 0.8 !important;
    font-weight: normal !important;
    font-size: .8rem !important;
    font-style: italic !important;
}

.user_description-field_qPijY::placeholder {
    color: var(--text-primary) !important;
    opacity: 0.8 !important;
    font-weight: normal !important;
    font-size: .8rem !important;
    font-style: italic !important;
}

.user_description-field_qPijY:hover {
    background-color: var(--project-title-hover) !important;
    border-color: var(--ui-black-transparent) !important; /* dont use hover border from custom input */
}

.user_user-link-item_r7w1f {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.user_user-link-icon_iZUOp {
    width: 1.25rem;
    height: 1.25rem;
    filter: var(--filter-icon-gray);
}

.user_user-link-button_LQTWq {
    -webkit-appearance: none;
       -moz-appearance: none;
            appearance: none;
    background: none;
    border: none;
    border-radius: 100%;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.user_user-link-button_LQTWq[disabled] {
    opacity: 0.5;
}

.user_user-link-button_LQTWq img {
    display: block;
    width: 75%;
    height: 75%;
    filter: var(--filter-icon-gray);
}

.user_user-link-button_LQTWq:not([disabled]):hover {
    background-color: var(--ui-black-transparent);
}

.user_user-main_Hx5ce {
    display: flex;
    flex-direction: column;
    flex: 5 25rem;
    gap: 0.5rem;
    min-width: 0; /* don't allow width to fit inner content */
    margin: 0px;
}

.user_user-recommended-and-actions_ShwyW {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.5rem;
    width: 100%;
    margin: 0px;
}

.user_user-recommended-and-actions_ShwyW > :nth-child(1) {
    flex: 1 10rem;
}

.user_user-recommended-and-actions_ShwyW > :nth-child(2) {
    flex: 1 20rem;
}

.user_section-header_g4Tfg {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.user_view-all-link_EGYlr {
    display: inline-block;
    color: var(--link-color);
    cursor: pointer;
    text-decoration: underline;
    margin: 0;
}

.user_studio-grid_tBZ59,
.user_project-grid_UuTI1 {
    display: flex;
    overflow-x: auto;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
}

.user_studio-card_d4bLt {
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    overflow: hidden;
    cursor: pointer;
    background-color: var(--ui-secondary);
    width: 14rem;
    min-width: 14rem;
    min-height: 12rem;
}

.user_project-card_fk18t {
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    overflow: hidden;
    cursor: pointer;
    background-color: var(--ui-secondary);
    width: 12rem;
    min-width: 12rem;
    min-height: 12rem;
}

.user_thumb-wrapper_rTBiA img {
    aspect-ratio: 4 / 3;
    width: 100%;
    background: #f3f4f6;
}

.user_studio-thumb-wrapper_F3Nnr img {
    aspect-ratio: 3 / 2;
    width: 100%;
    background: #f3f4f6;
}

.user_studio-info_lQqWC,
.user_project-info_fzr0w {
    padding: 0.75rem;
}

.user_studio-info_lQqWC h4,
.user_project-info_fzr0w h4 {
    margin: 0 0 0.5rem 0;
}

.user_studio-info_lQqWC p,
.user_project-info_fzr0w p {
    font-size: 0.85rem;
    color: #4b5563;
    margin: 0;
}

.user_recommended-project_U9Xv0 {
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    min-width: 12rem;
    max-width: 18rem;
}

.user_recommended-project_U9Xv0 img {
    aspect-ratio: 4 / 3;
    width: 100%;
    background: #f3f4f6;
}

.user_spinner_UJelm {
    vertical-align: middle;
}

.user_set-recommended-project-button_pXgQ6 {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: var(--ui-white);
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
}

.user_actions-grid_nFZK6 {
    display: flex;
    flex-direction: column;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
    height: 12rem;
    overflow-y: auto;
}

.user_action-content_v_vHC {
    display: flex;
    align-items: flex-start;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
}

.user_action-date_dxfk_ {
    margin-left: auto;
    font-size: 0.875rem;
}

.user_load-more-button_lfibD {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: var(--ui-white);
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    display: flex;
    justify-content: center;
}

.user_follow-list_K2_sQ {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
}

.user_follow-card_XUJO5 {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 0.5rem;
    width: 4rem;
    margin-left: 1rem;
    margin-right: 1rem;
    cursor: pointer;
}

.user_follow-avatar-container_Ql_Za {
    width: 5rem;
    height: 5rem;
}

.user_follow-avatar_Vo0AL {
    border-radius: 0.5rem;
}

.user_follow-username_nIn3A {
    font-size: 0.8rem;
    text-align: left;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: block;
}

.user_appearance-button_bFOHk {
    border-radius: 0.25rem;
    cursor: pointer;
}
`, "",{"version":3,"sources":["webpack://./src/playground/user/user.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;sDACsD;;AAEtD,+CAA+C;;AAE/C;;;;CAIC;;AAED,+CAA+C;;AAE/C,wDAAwD;;AAExD,iCAAiC;;AAEjC,+CAA+C;;AAE/C,2DAA2D;;AAE3D,oBAAoB;;AAEpB,oEAAoE;;AAEpE,wCAAwC;;AAExC,kBAAkB;;AAElB,kBAAkB;;AAElB,0DAA0D;;AAE1D,8FAA8F;;AAE9F;;;;;;IAMI,SAAS;IACT,UAAU;IACV,SAAS;AACb;;AAEA;;;;;IAKI,iBAAiB;IACjB,kBAAkB;AACtB;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,eAAe;AACnB;;AAEA;IACI,wBAAwB;IACxB,eAAe;IACf,0BAA0B;AAC9B;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,2DAA2D;IAC3D,WAAW;AACf;;AAEA;IACI,kBAAkB;IAClB,OAAO;IACP,WAAW;IACX,eAAe;IACf,kCAAkC;IAClC,6BAA6B;AACjC;;AAEA;IACI,aAAa;IACb,eAAe;IACf,WAAW;IACX,6BAA6B;IAC7B,WAAW;IACX,eAAe;IACf,WAAW;AACf;;AAEA;IACI,WAAW;IACX,2BAA2B;IAC3B,WAAW;IACX,eAAe;IACf,qBAAqB;IACrB,mDAAmD;AACvD;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,mBAAmB;IACnB,qBAAqB;IACrB,sBAAsB;IACtB,2BAA2B;IAC3B,kBAAkB;IAClB,WAAW;AACf;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,WAAW;IACX,wBAAwB;IACxB,gBAAgB;IAChB,WAAW;IACX,WAAW;IACX,WAAW;AACf;;AAEA;IACI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,gBAAgB;AACpB;;AAEA;IACI,qBAAqB;AACzB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,WAAW;AACf;;AAEA;IACI,aAAa;IACb,eAAe;IACf,mBAAmB;IACnB,WAAW;AACf;;AAEA;IACI,wCAAwC;IACxC,sBAAsB;IACtB,6CAA6C;IAC7C,uBAAuB;IACvB,mBAAmB;IACnB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,yEAAyE;IACzE,qBAAqB;IACrB,4EAAiE;AACrE;;AAEA;IACI;QACI,wBAAwB;IAC5B;IACA;QACI,2BAA2B;IAC/B;AACJ;;AAEA;IACI,qBAAqB;IACrB,wCAAwC;IACxC,sBAAsB;IACtB,iBAAiB;IACjB,oBAAoB;IACpB,2DAA2D;IAC3D,qBAAqB;IACrB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;IAClB,SAAS;AACb;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mBAAmB;IACnB,YAAY;AAChB;;AAEA;IACI,mDAAmD;IACnD,qBAAqB;IACrB,aAAa;IACb,gBAAgB;IAChB,eAAe;;IAEf,qBAAqB;IACrB,qBAAqB;IACrB,2DAA2D;IAC3D,iBAAiB;IACjB,0BAA0B;IAC1B,yCAAyC;AAC7C;;AAEA;IACI,sBAAsB;IACtB,wBAAwB;IACxB,uBAAuB;IACvB,gCAAgC;IAChC,gCAAgC;IAChC,+DAA+D;IAC/D,gCAAgC;IAChC,0DAA0D;IAC1D,4BAA4B;IAC5B,0BAA0B;AAC9B;;AAEA;IACI,qCAAqC;IACrC,4BAA4B;IAC5B,2BAA2B;AAC/B;;AAEA;IACI,qCAAqC;IACrC,uBAAuB;IACvB,8BAA8B;IAC9B,2BAA2B;IAC3B,6BAA6B;AACjC;;AAEA;IACI,qCAAqC;IACrC,uBAAuB;IACvB,8BAA8B;IAC9B,2BAA2B;IAC3B,6BAA6B;AACjC;;AAEA;IACI,uDAAuD;IACvD,oDAAoD,EAAE,4CAA4C;AACtG;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,WAAW;AACf;;AAEA;IACI,cAAc;IACd,eAAe;IACf,+BAA+B;AACnC;;AAEA;IACI,wBAAwB;OACrB,qBAAqB;YAChB,gBAAgB;IACxB,gBAAgB;IAChB,YAAY;IACZ,mBAAmB;IACnB,WAAW;IACX,YAAY;IACZ,aAAa;IACb,mBAAmB;IACnB,uBAAuB;AAC3B;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,cAAc;IACd,UAAU;IACV,WAAW;IACX,+BAA+B;AACnC;;AAEA;IACI,6CAA6C;AACjD;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,aAAa;IACb,WAAW;IACX,YAAY,EAAE,2CAA2C;IACzD,WAAW;AACf;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,eAAe;IACf,WAAW;IACX,WAAW;IACX,WAAW;AACf;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,aAAa;IACb,8BAA8B;IAC9B,mBAAmB;IACnB,WAAW;AACf;;AAEA;IACI,qBAAqB;IACrB,wBAAwB;IACxB,eAAe;IACf,0BAA0B;IAC1B,SAAS;AACb;;AAEA;;IAEI,aAAa;IACb,gBAAgB;IAChB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;AACf;;AAEA;IACI,mDAAmD;IACnD,qBAAqB;IACrB,gBAAgB;IAChB,eAAe;IACf,qCAAqC;IACrC,YAAY;IACZ,gBAAgB;IAChB,iBAAiB;AACrB;;AAEA;IACI,mDAAmD;IACnD,qBAAqB;IACrB,gBAAgB;IAChB,eAAe;IACf,qCAAqC;IACrC,YAAY;IACZ,gBAAgB;IAChB,iBAAiB;AACrB;;AAEA;IACI,mBAAmB;IACnB,WAAW;IACX,mBAAmB;AACvB;;AAEA;IACI,mBAAmB;IACnB,WAAW;IACX,mBAAmB;AACvB;;AAEA;;IAEI,gBAAgB;AACpB;;AAEA;;IAEI,oBAAoB;AACxB;;AAEA;;IAEI,kBAAkB;IAClB,cAAc;IACd,SAAS;AACb;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,gBAAgB;IAChB,gBAAgB;AACpB;;AAEA;IACI,mBAAmB;IACnB,WAAW;IACX,mBAAmB;AACvB;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;IACX,aAAa;IACb,gBAAgB;AACpB;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;AACf;;AAEA;IACI,iBAAiB;IACjB,mBAAmB;AACvB;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,aAAa;IACb,uBAAuB;AAC3B;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,iBAAiB;IACjB,gBAAgB;IAChB,kBAAkB;IAClB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;AACnB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,2BAA2B;IAC3B,WAAW;IACX,WAAW;IACX,iBAAiB;IACjB,kBAAkB;IAClB,eAAe;AACnB;;AAEA;IACI,WAAW;IACX,YAAY;AAChB;;AAEA;IACI,qBAAqB;AACzB;;AAEA;IACI,iBAAiB;IACjB,gBAAgB;IAChB,WAAW;IACX,mBAAmB;IACnB,gBAAgB;IAChB,uBAAuB;IACvB,cAAc;AAClB;;AAEA;IACI,sBAAsB;IACtB,eAAe;AACnB","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n\n/* tooltips should go over add buttons if they overlap */\n\n/* monitors go over add buttons */\n\n/* \"ask\" block text input goes above monitors */\n\n/* menu-bar should go over monitors, alerts and tutorials */\n\n/* behind menu-bar */\n\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n\n/* so it is draggable into other panes */\n\n/* behind modals */\n\n/* behind modals */\n\n/* in most interfaces, the context menu is always on top */\n\n/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */\n\nh1,\nh2,\nh3,\nh4,\nh5,\np {\n    margin: 0;\n    padding: 0;\n    border: 0;\n}\n\nh1,\nh2,\nh3,\nh4,\nh5 {\n    font-weight: bold;\n    line-height: 1.7em;\n}\n\nh1 {\n    font-weight: 2.5rem;\n}\n\nh2 {\n    font-weight: 2rem;\n}\n\nh3 {\n    font-size: 1.4rem;\n}\n\nh4 {\n    font-size: 1rem;\n}\n\na {\n    color: var(--link-color);\n    cursor: pointer;\n    text-decoration: underline;\n}\n\n* {\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    margin: 0px;\n}\n\n.container {\n    position: absolute;\n    left: 0;\n    width: 100%;\n    max-width: 100%;\n    background: var(--page-background);\n    color: var(--page-foreground);\n}\n\n.user-wrapper {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem;\n    background: var(--ui-primary);\n    margin: 0px;\n    padding: 0.5rem;\n    width: 100%;\n}\n\n.section {\n    width: 100%;\n    background: var(--ui-white);\n    margin: 0px;\n    padding: 0.5rem;\n    border-radius: 0.5rem;\n    border: 0.0625rem solid var(--ui-black-transparent);\n}\n\n.user-header {\n    display: flex;\n    flex-direction: row;\n    align-items: center;\n    gap: calc(2 * 0.5rem);\n    background-size: cover;\n    background-position: center;\n    position: relative;\n    width: 100%;\n}\n\n.user-about-wrapper {\n    flex: 1 20rem;\n}\n\n.user-about {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    position: -webkit-sticky;\n    position: sticky;\n    top: 0.5rem;\n    width: 100%;\n    margin: 0px;\n}\n\n.avatar-container {\n    width: 5rem;\n    height: 5rem;\n    min-width: 5rem;\n    min-height: 5rem;\n}\n\n.avatar {\n    border-radius: 0.5rem;\n}\n\n.user-info {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.user-info-row {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.5rem;\n}\n\n.role-badge {\n    background-color: var(--motion-tertiary);\n    color: var(--ui-white);\n    border: 1px solid var(--ui-black-transparent);\n    padding: 0.25rem 0.5rem;\n    border-radius: 1rem;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.dash-supporter-role-badge {\n    background: linear-gradient(to right, #ff884c, #ff574d, #ffa74d, #f4654a);\n    background-size: 200%;\n    animation: dash-supporter-role-badge-anim ease-in-out 6s infinite;\n}\n\n@keyframes dash-supporter-role-badge-anim {\n    0%, 100% {\n        background-position-x: 0;\n    }\n    50% {\n        background-position-x: 100%;\n    }\n}\n\n.follow-button {\n    display: inline-block;\n    background-color: var(--looks-secondary);\n    color: var(--ui-white); \n    margin-left: auto;\n    margin-right: 0.5rem;\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n    margin: 0;\n}\n\n.spinner {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 10vh;\n}\n\n.description {\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    height: 10rem;\n    overflow-y: auto;\n    padding: 0.5rem;\n\n    white-space: pre-wrap;\n    word-wrap: break-word;\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    font-size: 0.8rem;\n    color: var(--text-primary);\n    background-color: var(--input-background);\n}\n\n.description-field {\n    width: 100% !important;\n    height: 10rem !important;\n    resize: none !important;\n    white-space: pre-wrap !important;\n    word-wrap: break-word !important;\n    border: 0.0625rem dashed var(--ui-black-transparent) !important;\n    border-radius: 0.5rem !important;\n    background-color: var(--project-title-inactive) !important;\n    background-clip: padding-box;\n    padding: 0.5rem !important;\n}\n\n.description-field {\n    color: var(--text-primary) !important;\n    font-weight: bold !important;\n    font-size: .8rem !important;\n}\n\n.description-field::-ms-input-placeholder {\n    color: var(--text-primary) !important;\n    opacity: 0.8 !important;\n    font-weight: normal !important;\n    font-size: .8rem !important;\n    font-style: italic !important;\n}\n\n.description-field::placeholder {\n    color: var(--text-primary) !important;\n    opacity: 0.8 !important;\n    font-weight: normal !important;\n    font-size: .8rem !important;\n    font-style: italic !important;\n}\n\n.description-field:hover {\n    background-color: var(--project-title-hover) !important;\n    border-color: var(--ui-black-transparent) !important; /* dont use hover border from custom input */\n}\n\n.user-link-item {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n}\n\n.user-link-icon {\n    width: 1.25rem;\n    height: 1.25rem;\n    filter: var(--filter-icon-gray);\n}\n\n.user-link-button {\n    -webkit-appearance: none;\n       -moz-appearance: none;\n            appearance: none;\n    background: none;\n    border: none;\n    border-radius: 100%;\n    width: 2rem;\n    height: 2rem;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.user-link-button[disabled] {\n    opacity: 0.5;\n}\n\n.user-link-button img {\n    display: block;\n    width: 75%;\n    height: 75%;\n    filter: var(--filter-icon-gray);\n}\n\n.user-link-button:not([disabled]):hover {\n    background-color: var(--ui-black-transparent);\n}\n\n.user-main {\n    display: flex;\n    flex-direction: column;\n    flex: 5 25rem;\n    gap: 0.5rem;\n    min-width: 0; /* don't allow width to fit inner content */\n    margin: 0px;\n}\n\n.user-recommended-and-actions {\n    display: flex;\n    flex-direction: row;\n    flex-wrap: wrap;\n    gap: 0.5rem;\n    width: 100%;\n    margin: 0px;\n}\n\n.user-recommended-and-actions > :nth-child(1) {\n    flex: 1 10rem;\n}\n\n.user-recommended-and-actions > :nth-child(2) {\n    flex: 1 20rem;\n}\n\n.section-header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    width: 100%;\n}\n\n.view-all-link {\n    display: inline-block;\n    color: var(--link-color);\n    cursor: pointer;\n    text-decoration: underline;\n    margin: 0;\n}\n\n.studio-grid,\n.project-grid {\n    display: flex;\n    overflow-x: auto;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n}\n\n.studio-card {\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    overflow: hidden;\n    cursor: pointer;\n    background-color: var(--ui-secondary);\n    width: 14rem;\n    min-width: 14rem;\n    min-height: 12rem;\n}\n\n.project-card {\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    overflow: hidden;\n    cursor: pointer;\n    background-color: var(--ui-secondary);\n    width: 12rem;\n    min-width: 12rem;\n    min-height: 12rem;\n}\n\n.thumb-wrapper img {\n    aspect-ratio: 4 / 3;\n    width: 100%;\n    background: #f3f4f6;\n}\n\n.studio-thumb-wrapper img {\n    aspect-ratio: 3 / 2;\n    width: 100%;\n    background: #f3f4f6;\n}\n\n.studio-info,\n.project-info {\n    padding: 0.75rem;\n}\n\n.studio-info h4,\n.project-info h4 {\n    margin: 0 0 0.5rem 0;\n}\n\n.studio-info p,\n.project-info p {\n    font-size: 0.85rem;\n    color: #4b5563;\n    margin: 0;\n}\n\n.recommended-project {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    min-width: 12rem;\n    max-width: 18rem;\n}\n\n.recommended-project img {\n    aspect-ratio: 4 / 3;\n    width: 100%;\n    background: #f3f4f6;\n}\n\n.spinner {\n    vertical-align: middle;\n}\n\n.set-recommended-project-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.actions-grid {\n    display: flex;\n    flex-direction: column;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n    height: 12rem;\n    overflow-y: auto;\n}\n\n.action-content {\n    display: flex;\n    align-items: flex-start;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n}\n\n.action-date {\n    margin-left: auto;\n    font-size: 0.875rem;\n}\n\n.load-more-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    display: flex;\n    justify-content: center;\n}\n\n.follow-list {\n    display: flex;\n    flex-direction: row;\n    flex-wrap: nowrap;\n    overflow-x: auto;\n    overflow-y: hidden;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n}\n\n.follow-card {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: flex-start;\n    gap: 0.5rem;\n    width: 4rem;\n    margin-left: 1rem;\n    margin-right: 1rem;\n    cursor: pointer;\n}\n\n.follow-avatar-container {\n    width: 5rem;\n    height: 5rem;\n}\n\n.follow-avatar {\n    border-radius: 0.5rem;\n}\n\n.follow-username {\n    font-size: 0.8rem;\n    text-align: left;\n    width: 100%;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    display: block;\n}\n\n.appearance-button {\n    border-radius: 0.25rem;\n    cursor: pointer;\n}\n"],"sourceRoot":""}]);
// Exports
var container = `user_container_ym3HA`;
var _1 = `user_user-wrapper_P8m_W`;

var userWrapper = `user_user-wrapper_P8m_W`;
var section = `user_section_lOmTA`;
var _2 = `user_user-header__qOMO`;

var userHeader = `user_user-header__qOMO`;
var _3 = `user_user-about-wrapper_G1j3w`;

var userAboutWrapper = `user_user-about-wrapper_G1j3w`;
var _4 = `user_user-about_rzfLB`;

var userAbout = `user_user-about_rzfLB`;
var _5 = `user_avatar-container_ibvAH`;

var avatarContainer = `user_avatar-container_ibvAH`;
var avatar = `user_avatar__n3GU`;
var _6 = `user_user-info_AcJm8`;

var userInfo = `user_user-info_AcJm8`;
var _7 = `user_user-info-row_OHZqx`;

var userInfoRow = `user_user-info-row_OHZqx`;
var _8 = `user_role-badge_X_4KF`;

var roleBadge = `user_role-badge_X_4KF`;
var _9 = `user_dash-supporter-role-badge_M6hn6`;

var dashSupporterRoleBadge = `user_dash-supporter-role-badge_M6hn6`;
var _a = `user_dash-supporter-role-badge-anim_HAKCC`;

var dashSupporterRoleBadgeAnim = `user_dash-supporter-role-badge-anim_HAKCC`;
var _b = `user_follow-button_Ym0tj`;

var followButton = `user_follow-button_Ym0tj`;
var spinner = `user_spinner_UJelm`;
var description = `user_description_QAhsi`;
var _c = `user_description-field_qPijY`;

var descriptionField = `user_description-field_qPijY`;
var _d = `user_user-link-item_r7w1f`;

var userLinkItem = `user_user-link-item_r7w1f`;
var _e = `user_user-link-icon_iZUOp`;

var userLinkIcon = `user_user-link-icon_iZUOp`;
var _f = `user_user-link-button_LQTWq`;

var userLinkButton = `user_user-link-button_LQTWq`;
var _10 = `user_user-main_Hx5ce`;

var userMain = `user_user-main_Hx5ce`;
var _11 = `user_user-recommended-and-actions_ShwyW`;

var userRecommendedAndActions = `user_user-recommended-and-actions_ShwyW`;
var _12 = `user_section-header_g4Tfg`;

var sectionHeader = `user_section-header_g4Tfg`;
var _13 = `user_view-all-link_EGYlr`;

var viewAllLink = `user_view-all-link_EGYlr`;
var _14 = `user_studio-grid_tBZ59`;

var studioGrid = `user_studio-grid_tBZ59`;
var _15 = `user_project-grid_UuTI1`;

var projectGrid = `user_project-grid_UuTI1`;
var _16 = `user_studio-card_d4bLt`;

var studioCard = `user_studio-card_d4bLt`;
var _17 = `user_project-card_fk18t`;

var projectCard = `user_project-card_fk18t`;
var _18 = `user_thumb-wrapper_rTBiA`;

var thumbWrapper = `user_thumb-wrapper_rTBiA`;
var _19 = `user_studio-thumb-wrapper_F3Nnr`;

var studioThumbWrapper = `user_studio-thumb-wrapper_F3Nnr`;
var _1a = `user_studio-info_lQqWC`;

var studioInfo = `user_studio-info_lQqWC`;
var _1b = `user_project-info_fzr0w`;

var projectInfo = `user_project-info_fzr0w`;
var _1c = `user_recommended-project_U9Xv0`;

var recommendedProject = `user_recommended-project_U9Xv0`;
var _1d = `user_set-recommended-project-button_pXgQ6`;

var setRecommendedProjectButton = `user_set-recommended-project-button_pXgQ6`;
var _1e = `user_actions-grid_nFZK6`;

var actionsGrid = `user_actions-grid_nFZK6`;
var _1f = `user_action-content_v_vHC`;

var actionContent = `user_action-content_v_vHC`;
var _20 = `user_action-date_dxfk_`;

var actionDate = `user_action-date_dxfk_`;
var _21 = `user_load-more-button_lfibD`;

var loadMoreButton = `user_load-more-button_lfibD`;
var _22 = `user_follow-list_K2_sQ`;

var followList = `user_follow-list_K2_sQ`;
var _23 = `user_follow-card_XUJO5`;

var followCard = `user_follow-card_XUJO5`;
var _24 = `user_follow-avatar-container_Ql_Za`;

var followAvatarContainer = `user_follow-avatar-container_Ql_Za`;
var _25 = `user_follow-avatar_Vo0AL`;

var followAvatar = `user_follow-avatar_Vo0AL`;
var _26 = `user_follow-username_nIn3A`;

var followUsername = `user_follow-username_nIn3A`;
var _27 = `user_appearance-button_bFOHk`;

var appearanceButton = `user_appearance-button_bFOHk`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./src/components/dash-appearance/appearance.css"
/*!*******************************************************!*\
  !*** ./src/components/dash-appearance/appearance.css ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   actions: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.actions),
/* harmony export */   avatar: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.avatar),
/* harmony export */   body: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.body),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   editor: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.editor),
/* harmony export */   "frame-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__["frame-card"]),
/* harmony export */   frameCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.frameCard),
/* harmony export */   frames: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.frames),
/* harmony export */   handle: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.handle),
/* harmony export */   "large-avatar": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__["large-avatar"]),
/* harmony export */   largeAvatar: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.largeAvatar),
/* harmony export */   modal: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.modal),
/* harmony export */   preview: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.preview),
/* harmony export */   rail: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.rail),
/* harmony export */   row: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.row),
/* harmony export */   "small-avatar": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__["small-avatar"]),
/* harmony export */   smallAvatar: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.smallAvatar),
/* harmony export */   "support-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__["support-button"]),
/* harmony export */   supportButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.supportButton),
/* harmony export */   tile: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.tile),
/* harmony export */   toggle: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__.toggle)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./appearance.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-appearance/appearance.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_appearance_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/playground/user/user.css"
/*!**************************************!*\
  !*** ./src/playground/user/user.css ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "action-content": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["action-content"]),
/* harmony export */   "action-date": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["action-date"]),
/* harmony export */   actionContent: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.actionContent),
/* harmony export */   actionDate: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.actionDate),
/* harmony export */   "actions-grid": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["actions-grid"]),
/* harmony export */   actionsGrid: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.actionsGrid),
/* harmony export */   "appearance-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["appearance-button"]),
/* harmony export */   appearanceButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.appearanceButton),
/* harmony export */   avatar: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.avatar),
/* harmony export */   "avatar-container": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["avatar-container"]),
/* harmony export */   avatarContainer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.avatarContainer),
/* harmony export */   container: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.container),
/* harmony export */   "dash-supporter-role-badge": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["dash-supporter-role-badge"]),
/* harmony export */   "dash-supporter-role-badge-anim": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["dash-supporter-role-badge-anim"]),
/* harmony export */   dashSupporterRoleBadge: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.dashSupporterRoleBadge),
/* harmony export */   dashSupporterRoleBadgeAnim: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.dashSupporterRoleBadgeAnim),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   description: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.description),
/* harmony export */   "description-field": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["description-field"]),
/* harmony export */   descriptionField: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.descriptionField),
/* harmony export */   "follow-avatar": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["follow-avatar"]),
/* harmony export */   "follow-avatar-container": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["follow-avatar-container"]),
/* harmony export */   "follow-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["follow-button"]),
/* harmony export */   "follow-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["follow-card"]),
/* harmony export */   "follow-list": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["follow-list"]),
/* harmony export */   "follow-username": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["follow-username"]),
/* harmony export */   followAvatar: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.followAvatar),
/* harmony export */   followAvatarContainer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.followAvatarContainer),
/* harmony export */   followButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.followButton),
/* harmony export */   followCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.followCard),
/* harmony export */   followList: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.followList),
/* harmony export */   followUsername: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.followUsername),
/* harmony export */   "load-more-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["load-more-button"]),
/* harmony export */   loadMoreButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.loadMoreButton),
/* harmony export */   "project-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["project-card"]),
/* harmony export */   "project-grid": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["project-grid"]),
/* harmony export */   "project-info": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["project-info"]),
/* harmony export */   projectCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.projectCard),
/* harmony export */   projectGrid: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.projectGrid),
/* harmony export */   projectInfo: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.projectInfo),
/* harmony export */   "recommended-project": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["recommended-project"]),
/* harmony export */   recommendedProject: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.recommendedProject),
/* harmony export */   "role-badge": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["role-badge"]),
/* harmony export */   roleBadge: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.roleBadge),
/* harmony export */   section: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.section),
/* harmony export */   "section-header": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["section-header"]),
/* harmony export */   sectionHeader: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.sectionHeader),
/* harmony export */   "set-recommended-project-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["set-recommended-project-button"]),
/* harmony export */   setRecommendedProjectButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.setRecommendedProjectButton),
/* harmony export */   spinner: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.spinner),
/* harmony export */   "studio-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["studio-card"]),
/* harmony export */   "studio-grid": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["studio-grid"]),
/* harmony export */   "studio-info": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["studio-info"]),
/* harmony export */   "studio-thumb-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["studio-thumb-wrapper"]),
/* harmony export */   studioCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.studioCard),
/* harmony export */   studioGrid: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.studioGrid),
/* harmony export */   studioInfo: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.studioInfo),
/* harmony export */   studioThumbWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.studioThumbWrapper),
/* harmony export */   "thumb-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["thumb-wrapper"]),
/* harmony export */   thumbWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.thumbWrapper),
/* harmony export */   "user-about": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-about"]),
/* harmony export */   "user-about-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-about-wrapper"]),
/* harmony export */   "user-header": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-header"]),
/* harmony export */   "user-info": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-info"]),
/* harmony export */   "user-info-row": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-info-row"]),
/* harmony export */   "user-link-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-link-button"]),
/* harmony export */   "user-link-icon": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-link-icon"]),
/* harmony export */   "user-link-item": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-link-item"]),
/* harmony export */   "user-main": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-main"]),
/* harmony export */   "user-recommended-and-actions": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-recommended-and-actions"]),
/* harmony export */   "user-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["user-wrapper"]),
/* harmony export */   userAbout: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userAbout),
/* harmony export */   userAboutWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userAboutWrapper),
/* harmony export */   userHeader: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userHeader),
/* harmony export */   userInfo: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userInfo),
/* harmony export */   userInfoRow: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userInfoRow),
/* harmony export */   userLinkButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userLinkButton),
/* harmony export */   userLinkIcon: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userLinkIcon),
/* harmony export */   userLinkItem: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userLinkItem),
/* harmony export */   userMain: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userMain),
/* harmony export */   userRecommendedAndActions: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userRecommendedAndActions),
/* harmony export */   userWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.userWrapper),
/* harmony export */   "view-all-link": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["view-all-link"]),
/* harmony export */   viewAllLink: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__.viewAllLink)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./user.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/user/user.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/menu-bar/dash-new-year.svg"
/*!***************************************************!*\
  !*** ./src/components/menu-bar/dash-new-year.svg ***!
  \***************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/6b7a81832fede6a938c2a1425f786d07.svg";

/***/ },

/***/ "./src/components/menu-bar/dash.png"
/*!******************************************!*\
  !*** ./src/components/menu-bar/dash.png ***!
  \******************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/8b6dbeced2aabdb7501ad6df8cba1464.png";

/***/ },

/***/ "./src/playground/user/icon--delete.svg"
/*!**********************************************!*\
  !*** ./src/playground/user/icon--delete.svg ***!
  \**********************************************/
(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDQuMjMzIDQuMjMzIj48cmVjdCB3aWR0aD0iLjU3IiBoZWlnaHQ9IjMuNyIgeD0iLTMuMjc4IiB5PSItMS44NSIgcnk9Ii4yODUiIHN0eWxlPSJmaWxsOiM1NzVlNzU7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOi4yMTAzODYiIHRyYW5zZm9ybT0icm90YXRlKC0xMzUpIi8+PHJlY3Qgd2lkdGg9Ii41NyIgaGVpZ2h0PSIzLjciIHg9Ii0uMjg1IiB5PSItNC44NDMiIHJ5PSIuMjg1IiBzdHlsZT0iZmlsbDojNTc1ZTc1O2ZpbGwtb3BhY2l0eToxO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDouMjEwMzg2IiB0cmFuc2Zvcm09InJvdGF0ZSgxMzUpIi8+PC9zdmc+Cg=="

/***/ },

/***/ "./src/playground/user/icon--edit.svg"
/*!********************************************!*\
  !*** ./src/playground/user/icon--edit.svg ***!
  \********************************************/
(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjEiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMSAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05LjY0NDY5IDE0LjUwN0M5LjU1ODYxIDE0LjU5MzEgOS40NjE0NSAxNC42NDg0IDkuMzQ1MjUgMTQuNzAwOEw3LjM3ODczIDE1LjUyNjZDNy4zMDcyOCAxNS4yODMgNy4xMzAzNCAxNC45NzM0IDYuODAzMjkgMTQuNjQ2M0M2LjQ4NzIxIDE0LjMzMDIgNi4xODg1MyAxNC4xNjQzIDUuOTUzNzggMTQuMDgxOUw2Ljc2OTc1IDEyLjEyNTNDNi44MTIxNyAxMS45OTkxIDYuODg4MjggMTEuOTAzMSA2Ljk3MzQ3IDExLjgxNzlDNi45OTMzIDExLjgxOCA3LjAxMjEzIDExLjc5OTIgNy4wMjIgMTEuNzg5M0w3LjA0OTc5IDExLjc2MTVDNy4xODI1MSAxMS42Mjg4IDcuMzY4OTYgMTEuNTQ4IDcuNTg3NDMgMTEuNTE5QzguMTQyNzggMTEuNDUwMiA4Ljc4NjU2IDExLjcxMzggOS4yNzIxNSAxMi4xOTk0QzkuNzU3NzMgMTIuNjg1IDEwLjAyMTMgMTMuMzI4OCA5Ljk0MTU4IDEzLjg3MzFDOS45MDk1NSAxNC4wNTI3IDkuODUwNDEgMTQuMjM3NSA5Ljc1NzU3IDE0LjM3NDJDOS43Mjk4OCAxNC40MjE5IDkuNjkyMjIgMTQuNDU5NSA5LjY1MzY2IDE0LjQ5ODFMOS42NDQ2OSAxNC41MDdaTTEyLjg2ODYgNS45NDI3NEMxMy4xNzUyIDUuNjM2MDYgMTMuNjQ1OCA1LjU3MDM2IDE0LjEyNzQgNS43MTQ4NkMxNC40MDY2IDUuNzk4NTkgMTQuNTIzMiA2LjE0NDcgMTQuMzMyMiA2LjMzNTdMOS43NTE3OSAxMC45MTYxQzkuNjQyMzkgMTEuMDI1NSA5LjQ2NDg4IDExLjA0MzUgOS4zMjEyMiAxMC45NTE4QzkuMTcyNzcgMTAuODU5IDkuMDE5MzQgMTAuNzc5MSA4Ljg2NDczIDEwLjcxMjNDOC42MTI1MiAxMC42MDM2IDguNTI0ODkgMTAuMjg2NCA4LjcwMTU0IDEwLjEwOThMMTIuODY4NiA1Ljk0Mjc0Wk0xNS41Mjg4IDguNjAyOTlMMTEuMzYyNyAxMi43NjkxQzExLjE4OTYgMTIuOTQyMiAxMC44NzEyIDEyLjg2NzcgMTAuNzY1NyAxMi42MjIzQzEwLjY5NzYgMTIuNDU5MSAxMC42MTI3IDEyLjMwMDcgMTAuNTE0OCAxMi4xNDcyQzEwLjQxODEgMTEuOTk2NyAxMC40NDIyIDExLjgwOTEgMTAuNTU2IDExLjY5NTJMMTUuMTI1NyA3LjEyNTZDMTUuMzE0OSA2LjkzNjM5IDE1LjY2MDkgNy4wNTEwNCAxNS43NDY1IDcuMzMwMzZDMTUuODk2IDcuODE3MDEgMTUuODM3MyA4LjI5NDUyIDE1LjUyODggOC42MDI5OVpNMTcuMzQ5NyA0LjEyMTgyQzE2LjE3ODEgMi45NTAyMyAxNC40ODgxIDIuNzM5NzkgMTMuNTc2MiAzLjY1MTc0TDYuMjIwNDQgMTEuMDA3NUM2LjA0MDIgMTEuMTg3NyA1Ljg4MDkgMTEuMzg4OSA1Ljc4NDQxIDExLjYzNDlMNC4yMzMxMiAxNS4zNTk5QzQuMDM4MDQgMTUuODMwMiA0LjE4OTA2IDE2LjQxNyA0LjYyMTggMTYuODQ5N0M1LjA1NDU0IDE3LjI4MjUgNS42NDEzNyAxNy40MzM1IDYuMTExNjUgMTcuMjM4NEw5LjgzNjYxIDE1LjY4NzFDMTAuMDgxNyAxNS41ODk2IDEwLjI4MjggMTUuNDMwMyAxMC40NjMxIDE1LjI1MDFMMTcuODE4OCA3Ljg5NDM4QzE4LjczMDggNi45ODI0MyAxOC41MjEzIDUuMjkzNDEgMTcuMzQ5NyA0LjEyMTgyWiIgZmlsbD0iIzU3NWU3NSIvPgo8L3N2Zz4K"

/***/ },

/***/ "./src/playground/user/icon--link.svg"
/*!********************************************!*\
  !*** ./src/playground/user/icon--link.svg ***!
  \********************************************/
(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZwogICB3aWR0aD0iMjAiCiAgIGhlaWdodD0iMjAiCiAgIHZpZXdCb3g9IjAgMCAyMCAyMC4wMDAwMDEiCiAgIHZlcnNpb249IjEuMSIKICAgaWQ9InN2ZzEiCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGRlZnMKICAgICBpZD0iZGVmczEiIC8+CiAgPHBhdGgKICAgICBpZD0icmVjdDEiCiAgICAgc3R5bGU9ImZpbGw6bm9uZTtzdHJva2U6IzU3NWU3NTtzdHJva2Utd2lkdGg6MjtzdHJva2UtbGluZWNhcDpyb3VuZCIKICAgICBkPSJtIDEwLjU2NzY0LDQuODkxMjQwNiAyLjI3MDU1OSwtMi4yNzA1NTk4IGMgMC44Mzg1OTUsLTAuODM4NTkzNCAyLjE4ODgyLC0wLjgzODU5MzQgMy4wMjc0MTMsMCBsIDEuNTEzNzA3LDEuNTEzNzA2NiBjIDAuODM4NTkzLDAuODM4NTkzNCAwLjgzODU5MywyLjE4ODgxOTUgMCwzLjAyNzQxMjkgbCAtNC41NDExMiw0LjU0MTExOTcgYyAtMC44Mzg1OTMsMC44Mzg1OTQgLTIuMTg4ODE4LDAuODM4NTk0IC0zLjAyNzQxMjEsMCBMIDkuMDUzOTMzNiwxMC45NDYwNjciIC8+CiAgPHBhdGgKICAgICBpZD0icGF0aDEiCiAgICAgc3R5bGU9ImZpbGw6bm9uZTtzdHJva2U6IzU3NWU3NTtzdHJva2Utd2lkdGg6MjtzdHJva2UtbGluZWNhcDpyb3VuZCIKICAgICBkPSJtIDkuNDMyMzYwMiwxNS4xMDg3NiAtMi4yNzA1NTk3LDIuMjcwNTU5IGMgLTAuODM4NTkzNCwwLjgzODU5NCAtMi4xODg4MTk1LDAuODM4NTk0IC0zLjAyNzQxMjksMCBMIDIuNjIwNjgxLDE1Ljg2NTYxMiBjIC0wLjgzODU5MzQsLTAuODM4NTkzIC0wLjgzODU5MzQsLTIuMTg4ODE4IDAsLTMuMDI3NDEzIEwgNy4xNjE4MDA0LDguMjk3MDgwMSBjIDAuODM4NTkzMywtMC44Mzg1OTM0IDIuMTg4ODE5NSwtMC44Mzg1OTM0IDMuMDI3NDEzNiwwIGwgMC43NTY4NTIsMC43NTY4NTMzIiAvPgo8L3N2Zz4K"

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			loaded: false,
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/amd define */
/******/ 	__webpack_require__.amdD = function () {
/******/ 		throw new Error('define cannot be used indirect');
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/amd options */
/******/ 	__webpack_require__.amdO = {};
/******/ 	
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		const getProto = Object.getPrototypeOf;
/******/ 		let leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			const ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			const def = Object.create(null);
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; (typeof current == 'object' || typeof current == 'function') && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	__webpack_require__.f = {};
/******/ 	// This file contains only the entry chunk.
/******/ 	// The chunk loading function for additional chunks
/******/ 	__webpack_require__.e = (chunkId) => {
/******/ 		const promises = [];
/******/ 		__webpack_require__.f.j(chunkId, promises);
/******/ 		return Promise.all(promises);
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	// This function allow to reference async chunks
/******/ 	__webpack_require__.u = (chunkId) => ("js/" + chunkId + ".js");
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/harmony module decorator */
/******/ 	__webpack_require__.hmd = (module) => {
/******/ 		module = Object.create(module);
/******/ 		if (!module.children) module.children = [];
/******/ 		Object.defineProperty(module, 'exports', {
/******/ 			enumerable: true,
/******/ 			set() {
/******/ 				throw new Error('ES Modules may not assign module.exports or exports.*, Use ESM export syntax, instead: ' + module.id);
/******/ 			}
/******/ 		});
/******/ 		return module;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		const inProgress = {};
/******/ 		const dataWebpackPrefix = "GUI:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			let script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					const s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			const onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				const doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			const timeout = setTimeout(onScriptComplete.bind(0, 0, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(0, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(0, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/node module decorator */
/******/ 	__webpack_require__.nmd = (module) => {
/******/ 		module.paths = [];
/******/ 		if (!module.children) module.children = [];
/******/ 		return module;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	__webpack_require__.p = "";
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"user": 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				let installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							const promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							const error = new Error();
/******/ 							const loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										const errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										const realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										error.event = event;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(__webpack_require__.p + __webpack_require__.u(chunkId), loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = Array.isArray(self["webpackChunkGUI"]) ? self["webpackChunkGUI"] : (self["webpackChunkGUI"] = []);
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors-node_modules_classnames_index_js-node_modules_css-loader_dist_runtime_api_js-node_mod-a64886","vendors-node_modules_microbit_microbit-universal-hex_dist_esm5_universal-hex_js-node_modules_-b8081a","src_addons_settings-store-singleton_js","src_components_tw-fancy-checkbox_checkbox_jsx-src_lib_brand_js-src_lib_detect-locale_js-src_l-7e08ad","src_addons_entry_js-src_lib_app-state-hoc_jsx-src_lib_tw-state-manager-hoc_jsx-src_playground-50f80e","src_playground_render-interface_jsx"], () => (__webpack_require__("./src/playground/user/user.jsx")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	GUI = __webpack_exports__;
/******/ 	
/******/ })()
;
//# sourceMappingURL=user.js.map