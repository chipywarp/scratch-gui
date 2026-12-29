(Array.isArray(self["webpackChunkGUI"]) ? self["webpackChunkGUI"] : (self["webpackChunkGUI"] = [])).push([["src_playground_render-interface_jsx"],{

/***/ "./src/addons/channels.js"
/*!********************************!*\
  !*** ./src/addons/channels.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
let changeChannel;
let reloadChannel;
if (typeof BroadcastChannel !== 'undefined') {
  changeChannel = new BroadcastChannel('addons-change');
  reloadChannel = new BroadcastChannel('addons-reload');
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  changeChannel,
  reloadChannel
});

/***/ },

/***/ "./src/components/dash-comments/comments.jsx"
/*!***************************************************!*\
  !*** ./src/components/dash-comments/comments.jsx ***!
  \***************************************************/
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
/* harmony import */ var _lib_dash_api__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/dash-api */ "./src/lib/dash-api.js");
/* harmony import */ var _lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/decorate-text.jsx */ "./src/lib/decorate-text.jsx");
/* harmony import */ var _dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../dash-framed-avatar/framed-avatar.jsx */ "./src/components/dash-framed-avatar/framed-avatar.jsx");
/* harmony import */ var _comments_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./comments.css */ "./src/components/dash-comments/comments.css");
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






const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_2__.defineMessages)({
  placeholder: {
    "id": "dash.comments.placeholder",
    "defaultMessage": "Leave a comment"
  }
});
const mergeReplies = (current, added) => [...current, ...added.filter(reply => !current.some(entry => entry.id === reply.id))].sort((a, b) => a.id - b.id);
const Comments = _ref => {
  var _session$profile, _session$profile2;
  let className = _ref.className,
    headerClassName = _ref.headerClassName,
    intl = _ref.intl,
    targetId = _ref.targetId,
    scope = _ref.scope,
    session = _ref.session,
    onTotalChange = _ref.onTotalChange;
  const endpoint = "/".concat(scope, "/").concat(encodeURIComponent(targetId), "/comments");
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    ownerId = _useState2[0],
    setOwnerId = _useState2[1];
  const _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState4 = _slicedToArray(_useState3, 2),
    replyTo = _useState4[0],
    setReplyTo = _useState4[1];
  const _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState6 = _slicedToArray(_useState5, 2),
    replyDraft = _useState6[0],
    setReplyDraft = _useState6[1];
  const _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]),
    _useState8 = _slicedToArray(_useState7, 2),
    comments = _useState8[0],
    setComments = _useState8[1];
  const _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0),
    _useState0 = _slicedToArray(_useState9, 2),
    total = _useState0[0],
    setTotal = _useState0[1];
  const _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState10 = _slicedToArray(_useState1, 2),
    nextCursor = _useState10[0],
    setNextCursor = _useState10[1];
  const _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true),
    _useState12 = _slicedToArray(_useState11, 2),
    enabled = _useState12[0],
    setEnabled = _useState12[1];
  const _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState14 = _slicedToArray(_useState13, 2),
    loaded = _useState14[0],
    setLoaded = _useState14[1];
  const _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState16 = _slicedToArray(_useState15, 2),
    loading = _useState16[0],
    setLoading = _useState16[1];
  const _useState17 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState18 = _slicedToArray(_useState17, 2),
    sending = _useState18[0],
    setSending = _useState18[1];
  const _useState19 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState20 = _slicedToArray(_useState19, 2),
    deleting = _useState20[0],
    setDeleting = _useState20[1];
  const _useState21 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState22 = _slicedToArray(_useState21, 2),
    deleteError = _useState22[0],
    setDeleteError = _useState22[1];
  const _useState23 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState24 = _slicedToArray(_useState23, 2),
    rootDraft = _useState24[0],
    setRootDraft = _useState24[1];
  const draft = replyTo ? replyDraft : rootDraft;
  const setDraft = replyTo ? setReplyDraft : setRootDraft;
  const _useState25 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState26 = _slicedToArray(_useState25, 2),
    loadError = _useState26[0],
    setLoadError = _useState26[1];
  const _useState27 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState28 = _slicedToArray(_useState27, 2),
    postError = _useState28[0],
    setPostError = _useState28[1];
  const _useState29 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0),
    _useState30 = _slicedToArray(_useState29, 2),
    retryAfter = _useState30[0],
    setRetryAfter = _useState30[1];
  const pending = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const active = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(true);
  const controller = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const input = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const previousUser = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(session && session.id);
  const release = () => {
    pending.current = false;
  };
  const load = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(async function () {
    let before = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
    if (pending.current) return;
    pending.current = true;
    setLoading(true);
    setLoadError(false);
    controller.current = new AbortController();
    try {
      const suffix = before === null ? '' : "&before=".concat(before);
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_3__.requestDashApi)("".concat(endpoint, "?limit=20").concat(suffix), {
        signal: controller.current.signal
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error('Could not load comments');
      if (!active.current) return;
      setComments(previous => before === null ? data.comments : [...previous, ...data.comments.filter(comment => !previous.some(item => item.id === comment.id))]);
      setTotal(data.total);
      setNextCursor(data.nextCursor);
      setEnabled(data.enabled);
      setOwnerId(data.projectOwnerId);
      setLoaded(true);
    } catch (error) {
      if (active.current && error.name !== 'AbortError') setLoadError(true);
    } finally {
      if (active.current) {
        release();
        setLoading(false);
      }
    }
  }, [endpoint]);
  const refresh = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    setReplyTo(null);
    setReplyDraft('');
    setPostError(null);
    load();
  }, [load]);
  const loadMore = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => load(nextCursor), [load, nextCursor]);
  const changeDraft = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(event => setDraft(event.target.value), [setDraft]);
  const cancel = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    setDraft('');
    setReplyTo(null);
    setPostError(null);
  }, [setDraft]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    active.current = true;
    load();
    return () => {
      active.current = false;
      if (controller.current) controller.current.abort();
    };
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (previousUser.current !== (session && session.id)) {
      previousUser.current = session && session.id;
      setRootDraft('');
      setReplyDraft('');
      setReplyTo(null);
      setPostError(null);
    }
  }, [session && session.id]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (loaded && onTotalChange) onTotalChange(total);
  }, [total, loaded, onTotalChange]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (replyTo && input.current) input.current.focus();
  }, [replyTo]);
  const startReply = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(event => {
    if (pending.current) return;
    const _event$currentTarget$ = event.currentTarget.dataset,
      commentId = _event$currentTarget$.commentId,
      username = _event$currentTarget$.username;
    setReplyTo({
      id: Number(commentId),
      username
    });
    setReplyDraft('');
    setPostError(null);
  }, []);
  const loadReplies = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(async event => {
    if (pending.current) return;
    const _event$currentTarget$2 = event.currentTarget.dataset,
      thread = _event$currentTarget$2.thread,
      after = _event$currentTarget$2.after;
    pending.current = true;
    setLoading(true);
    setLoadError(false);
    controller.current = new AbortController();
    try {
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_3__.requestDashApi)("".concat(endpoint, "?thread=").concat(thread, "&after=").concat(after, "&limit=20"), {
        signal: controller.current.signal
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error('Could not load replies');
      if (active.current) {
        setComments(previous => previous.map(root => root.id === Number(thread) ? _objectSpread(_objectSpread({}, root), {}, {
          replies: mergeReplies(root.replies, data.replies),
          nextReplyCursor: data.nextCursor
        }) : root));
      }
    } catch (error) {
      if (active.current && error.name !== 'AbortError') setLoadError(true);
    } finally {
      if (active.current) {
        release();
        setLoading(false);
      }
    }
  }, [endpoint]);
  const publish = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(async event => {
    event.preventDefault();
    if (pending.current || !enabled || !loaded || !session || !session.id || !draft.trim()) return;
    pending.current = true;
    setSending(true);
    setPostError(null);
    controller.current = new AbortController();
    try {
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_3__.requestDashApi)(endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: draft,
          replyToId: replyTo === null || replyTo === void 0 ? void 0 : replyTo.id
        }),
        signal: controller.current.signal
      });
      const data = await response.json();
      if (!active.current) return;
      if (!response.ok || !data.ok) {
        if (data.code === 'COMMENTS_DISABLED') {
          setEnabled(false);
        } else if (response.status === 429) {
          setPostError('wait');
          setRetryAfter(data.retryAfter || 10);
        } else {
          setPostError('postError');
        }
        return;
      }
      const entry = data.comment;
      setComments(previous => entry.threadId ? previous.map(root => root.id === entry.threadId ? _objectSpread(_objectSpread({}, root), {}, {
        replies: mergeReplies(root.replies, [entry])
      }) : root) : [_objectSpread(_objectSpread({}, entry), {}, {
        replies: [],
        nextReplyCursor: null
      }), ...previous]);
      setReplyTo(null);
      setTotal(data.total);
      setDraft('');
    } catch (error) {
      if (active.current && error.name !== 'AbortError') setPostError('postError');
    } finally {
      if (active.current) {
        release();
        setSending(false);
        if (input.current) input.current.focus();
      }
    }
  }, [enabled, loaded, session, draft, endpoint, replyTo, setDraft]);
  const removeComment = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(async event => {
    if (pending.current || !(session !== null && session !== void 0 && session.id)) return;
    const commentId = Number(event.currentTarget.dataset.commentId);
    if (!Number.isSafeInteger(commentId) || commentId < 1) return;
    pending.current = true;
    setDeleting(commentId);
    setDeleteError(false);
    controller.current = new AbortController();
    try {
      const response = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_3__.requestDashApi)("".concat(endpoint, "/").concat(commentId), {
        method: 'DELETE',
        credentials: 'include',
        signal: controller.current.signal
      });
      const data = await response.json();
      if (!active.current) return;
      if (!response.ok || !data.ok) {
        setDeleteError(true);
        return;
      }
      const removed = new Set(data.removedIds || [commentId]);
      setComments(previous => previous.filter(root => !removed.has(root.id)).map(root => _objectSpread(_objectSpread({}, root), {}, {
        replies: root.replies.filter(reply => !removed.has(reply.id))
      })));
      if (removed.has(replyTo === null || replyTo === void 0 ? void 0 : replyTo.id)) {
        setReplyTo(null);
        setReplyDraft('');
      }
      setTotal(data.total);
    } catch (error) {
      if (active.current && error.name !== 'AbortError') setDeleteError(true);
    } finally {
      if (active.current) {
        release();
        setDeleting(null);
      }
    }
  }, [endpoint, session, replyTo]);
  const commentPlaceholder = intl.formatMessage(messages.placeholder);
  const busy = loading || sending || deleting !== null;
  const canDelete = comment => (session === null || session === void 0 ? void 0 : session.id) && (session.role === 'dashteam' || session.role === 'dt-moderator' || String(session.id) === String(comment.author.id) || scope === 'projects' && String(session.id) === String(ownerId));
  const composer = enabled && session !== null && session !== void 0 && session.id ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("form", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.compose,
    onSubmit: publish
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    avatarClassName: _comments_css__WEBPACK_IMPORTED_MODULE_6__.avatar,
    avatarSrc: "".concat(_lib_dash_api__WEBPACK_IMPORTED_MODULE_3__.API_ORIGIN, "/users/avatars/").concat(((_session$profile = session.profile) === null || _session$profile === void 0 ? void 0 : _session$profile.avatarId) || session.id),
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.avatarContainer,
    frameId: (_session$profile2 = session.profile) === null || _session$profile2 === void 0 ? void 0 : _session$profile2.avatarFrame
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.body
  }, replyTo && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.replyLabel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.replyingTo",
    defaultMessage: "Reply to @{username}",
    values: {
      username: replyTo.username
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("textarea", {
    ref: input,
    "aria-label": commentPlaceholder,
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.input,
    disabled: !loaded || sending,
    maxLength: 500,
    placeholder: commentPlaceholder,
    rows: 3,
    value: draft,
    onChange: changeDraft
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.actions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.button,
    disabled: !loaded || loading || sending || deleting !== null || !draft.trim(),
    type: "submit"
  }, sending ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.posting",
    defaultMessage: "Posting..."
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.post",
    defaultMessage: "Post"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.secondaryButton,
    disabled: sending || !replyTo && !draft,
    type: "button",
    onClick: cancel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.cancel",
    defaultMessage: "Cancel"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.counter
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.count",
    defaultMessage: "{count} / 500",
    values: {
      count: draft.length
    }
  }))), postError && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    role: "alert"
  }, postError === 'wait' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.wait",
    defaultMessage: "Please wait {seconds} seconds before commenting again.",
    values: {
      seconds: retryAfter
    }
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.postError",
    defaultMessage: "Could not publish your comment."
  })))) : null;
  const renderComment = comment => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.comment,
    "data-deleting": deleting === comment.id
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    avatarClassName: _comments_css__WEBPACK_IMPORTED_MODULE_6__.avatar,
    avatarSrc: "".concat(_lib_dash_api__WEBPACK_IMPORTED_MODULE_3__.API_ORIGIN, "/users/avatars/").concat(comment.author.avatarId),
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.avatarContainer,
    frameId: comment.author.avatarFrame
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.body
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.metadata
  }, comment.author.id ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
    href: "./user#".concat(comment.author.id)
  }, comment.author.username) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, comment.author.username), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("time", {
    dateTime: comment.createdAt
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedDate, {
    value: comment.createdAt
  }), ' ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedTime, {
    value: comment.createdAt
  })), canDelete(comment) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.commentActions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.deleteButton,
    "data-comment-id": comment.id,
    disabled: loading || sending || deleting !== null,
    type: "button",
    onClick: removeComment
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    "aria-hidden": "true",
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.deleteIcon
  }), deleting === comment.id ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.deleting",
    defaultMessage: "Deleting..."
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.delete",
    defaultMessage: "Delete"
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.bubble,
    dir: "auto"
  }, comment.replyTo && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
    href: "./user#".concat(comment.replyTo.authorId)
  }, "@".concat(comment.replyTo.username)), ' '), (0,_lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_4__["default"])(comment.content, true)), enabled && (session === null || session === void 0 ? void 0 : session.id) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.replyButton,
    "data-comment-id": comment.id,
    "data-username": comment.author.username,
    disabled: busy,
    type: "button",
    onClick: startReply
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.reply",
    defaultMessage: "Reply"
  }))));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("section", {
    className: className
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: headerClassName
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.title",
    defaultMessage: "Comments ({count})",
    values: {
      count: total
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.secondaryButton,
    disabled: loading || sending || deleting !== null,
    type: "button",
    onClick: refresh
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.refresh",
    defaultMessage: "Refresh"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.content
  }, !enabled && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    role: "status"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.disabled",
    defaultMessage: "The Dash Team has temporarily disabled posting comments."
  })), enabled && !(session && session.id) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.login",
    defaultMessage: "Sign in to leave a comment."
  })), !replyTo && composer, loadError && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    role: "alert"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.loadError",
    defaultMessage: "Could not load comments. Try refreshing."
  })), deleteError && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    role: "alert"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.deleteError",
    defaultMessage: "Could not delete the comment. Try again."
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("ul", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.list
  }, comments.map(comment => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("li", {
    key: comment.id
  }, renderComment(comment), (replyTo === null || replyTo === void 0 ? void 0 : replyTo.id) === comment.id && composer, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("ul", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.replies
  }, comment.replies.map(reply => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("li", {
    key: reply.id
  }, renderComment(reply), (replyTo === null || replyTo === void 0 ? void 0 : replyTo.id) === reply.id && composer))), comment.nextReplyCursor && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.secondaryButton,
    "data-after": comment.nextReplyCursor,
    "data-thread": comment.id,
    disabled: busy,
    type: "button",
    onClick: loadReplies
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.moreReplies",
    defaultMessage: "Show more replies"
  }))))), loading && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    role: "status"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.loading",
    defaultMessage: "Loading..."
  })), loaded && total === 0 && !loading && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.empty",
    defaultMessage: "No comments yet."
  })), nextCursor !== null && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    className: _comments_css__WEBPACK_IMPORTED_MODULE_6__.secondaryButton,
    disabled: loading || sending || deleting !== null,
    type: "button",
    onClick: loadMore
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    id: "dash.comments.more",
    defaultMessage: "Load more"
  }))));
};
Comments.propTypes = {
  className: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().string).isRequired,
  headerClassName: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().string).isRequired,
  intl: react_intl__WEBPACK_IMPORTED_MODULE_2__.intlShape,
  onTotalChange: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  scope: prop_types__WEBPACK_IMPORTED_MODULE_0___default().oneOf(['projects', 'users', 'studios']).isRequired,
  targetId: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().string).isRequired,
  session: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().object)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_2__.injectIntl)(Comments));

/***/ },

/***/ "./src/components/dash-featured-projects/featured-projects-view.jsx"
/*!**************************************************************************!*\
  !*** ./src/components/dash-featured-projects/featured-projects-view.jsx ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _featured_projects__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./featured-projects */ "./src/components/dash-featured-projects/featured-projects.js");
/* harmony import */ var _featured_projects_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./featured-projects.css */ "./src/components/dash-featured-projects/featured-projects.css");







const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.defineMessages)({
  authorAttribution: {
    "id": "tw.studioview.authorAttribution",
    "defaultMessage": "by {author}"
  },
  hoverText: {
    "id": "tw.studioview.hoverText",
    "defaultMessage": "{title} by {author}"
  },
  error: {
    "id": "tw.studioview.error",
    "defaultMessage": "There was an error loading the next page of projects."
  }
});
class FeaturedProjectsViewComponent extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_2___default()(this, ['handleSelect', 'ref']);
  }
  componentDidMount() {
    this.featuredProjects = new _featured_projects__WEBPACK_IMPORTED_MODULE_5__["default"]();
    this.featuredProjects.messages.AUTHOR_ATTRIBUTION = this.props.intl.formatMessage(messages.authorAttribution, {
      // featured-projects uses $-based variables
      author: '$author'
    });
    this.featuredProjects.messages.PROJECT_HOVER_TEXT = this.props.intl.formatMessage(messages.hoverText, {
      // featured-projects uses $-based variables
      author: '$author',
      title: '$title'
    });
    this.featuredProjects.messages.LOAD_ERROR = this.props.intl.formatMessage(messages.error);
    if (this.props.placeholder) {
      this.featuredProjects.addPlaceholders();
    } else {
      this.featuredProjects.loadNextPage();
    }
    this.featuredProjects.onselect = this.handleSelect;
    this.el.appendChild(this.featuredProjects.root);
  }
  componentDidUpdate(prevProps) {
    if (prevProps.placeholder && !this.props.placeholder) {
      this.featuredProjects.loadNextPage();
    }
  }
  handleSelect(id) {
    this.props.onSelect(id);
  }
  ref(el) {
    this.el = el;
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_3___default()(_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.wrapper),
      ref: this.ref
    });
  }
}
FeaturedProjectsViewComponent.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_4__.intlShape.isRequired,
  placeholder: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  onSelect: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func).isRequired
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_4__.injectIntl)(FeaturedProjectsViewComponent));

/***/ },

/***/ "./src/components/dash-featured-projects/featured-projects.js"
/*!********************************************************************!*\
  !*** ./src/components/dash-featured-projects/featured-projects.js ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _featured_projects_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./featured-projects.css */ "./src/components/dash-featured-projects/featured-projects.css");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* eslint-disable */
// Imported from:
// https://github.com/forkphorus/forkphorus/tree/master/FeaturedProjects
// With changes to make it work properly in the scratch-gui environment.
// todo: we have to see if we are leaking memory when this is mounted and unmounted, esp. because of event listeners
// todo: use react-intl for translations




/**
 * @class
 */
var FeaturedProjects = function FeaturedProjects() {
  this.offset = 0;
  this.ended = false;
  this.loadingPage = false;
  this.unusedPlaceholders = [];
  this.root = document.createElement('div');
  this.root.className = _featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsRoot;
  this.projectList = document.createElement('div');
  this.projectList.className = _featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsList;
  this.root.appendChild(this.projectList);
  if ('IntersectionObserver' in window) {
    this.intersectionObserver = new IntersectionObserver(this.handleIntersection.bind(this), {
      root: this.projectList
    });
    this.loadNextPageObserver = new IntersectionObserver(this.handleLoadNextPageIntersection.bind(this), {
      root: this.projectList
    });
  } else {
    this.intersectionObserver = null;
    this.loadNextPageObserver = null;
  }

  // will be filled in by featured-projects-view.jsx
  this.messages = {
    AUTHOR_ATTRIBUTION: '',
    PROJECT_HOVER_TEXT: '',
    LOAD_ERROR: ''
  };
};

/**
 * Add a project to the view.
 * An unused placeholder element may be used, or it may be created.
 */
FeaturedProjects.prototype.addProject = function (details) {
  var el;
  if (this.unusedPlaceholders.length) {
    el = this.unusedPlaceholders.shift();
  } else {
    el = this.createPlaceholder();
    this.projectList.appendChild(el);
  }
  this.placeholderToProject(el, details.id, details.title, details.thumbnailId, details.authorName);
};

/**
 * Create an <img> element that will load only when it becomes visible.
 */
FeaturedProjects.prototype.createLazyImage = function (src) {
  var el = document.createElement('img');
  if (this.intersectionObserver) {
    this.intersectionObserver.observe(el);
    el.dataset.src = src;
  } else {
    // then we just won't lazy load it
    el.src = src;
  }
  return el;
};

/**
 * Create a placeholder or placeholder element.
 */
FeaturedProjects.prototype.createPlaceholder = function () {
  var el = document.createElement('a');
  el.className = classnames__WEBPACK_IMPORTED_MODULE_1___default()(_featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsProject, _featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsPlaceholder);
  var thumbnail = document.createElement('div');
  thumbnail.className = _featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsThumbnail;
  var title = document.createElement('div');
  title.className = _featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsTitle;
  var author = document.createElement('div');
  author.className = _featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsAuthor;
  el.thumbnailEl = thumbnail;
  el.titleEl = title;
  el.authorEl = author;
  el.appendChild(thumbnail);
  el.appendChild(title);
  el.appendChild(author);
  return el;
};

/**
 * Convert a placeholder element made by createPlaceholder to a project element.
 */
FeaturedProjects.prototype.placeholderToProject = function (el, id, title, thumbnailId, author) {
  el.className = classnames__WEBPACK_IMPORTED_MODULE_1___default()(_featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsProject, _featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsLoaded);
  el.dataset.id = id;
  el.dataset.title = title;
  el.dataset.thumbnailId = thumbnailId;
  el.dataset.author = author;
  el.title = this.messages.PROJECT_HOVER_TEXT.replace('$author', author).replace('$title', title);
  el.href = FeaturedProjects.PROJECT_PAGE.replace('$id', id);
  var thumbnailSrc = FeaturedProjects.THUMBNAIL_SRC.replace('$id', thumbnailId);
  var thumbnailImg = this.createLazyImage(thumbnailSrc);
  el.thumbnailEl.appendChild(thumbnailImg);
  el.titleEl.innerText = title;
  el.authorEl.innerText = this.messages.AUTHOR_ATTRIBUTION.replace('$author', author);
  el.addEventListener('click', this.handleClick.bind(this), true);
  el.addEventListener('keydown', this.handleKeyDown.bind(this), true);
  return el;
};

/**
 * Adds an error message to the list.
 */
FeaturedProjects.prototype.addErrorElement = function () {
  var el = document.createElement('div');
  el.innerText = this.messages.LOAD_ERROR;
  el.className = _featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsError;
  this.projectList.appendChild(el);
};
FeaturedProjects.prototype.handleLoadNextPageIntersection = function (e) {
  for (var i = 0; i < e.length; i++) {
    var intersection = e[i];
    if (intersection.isIntersecting && this.canLoadNext()) {
      this.loadNextPage();
    }
  }
};

// Click a project element or a child of a project element
FeaturedProjects.prototype.clickProject = function (el) {
  while (!el.classList.contains(_featured_projects_css__WEBPACK_IMPORTED_MODULE_0__.featuredProjectsProject)) {
    el = el.parentNode;
  }
  var id = el.dataset.id;
  this.onselect(id, el);
};

// Called when click is fired on a project element
FeaturedProjects.prototype.handleClick = function (e) {
  e.preventDefault();
  this.clickProject(e.target);
};

// Called when keydown is fired on a project element
FeaturedProjects.prototype.handleKeyDown = function (e) {
  if (e.keyCode === 13) {
    // treat enter (13) as click
    e.preventDefault();
    this.clickProject(e.target);
  }
};

// Called by the IntersectionObserver when it sees an intersection
FeaturedProjects.prototype.handleIntersection = function (entries, observer) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      var target = entry.target;
      target.src = target.dataset.src;
      target.dataset.src = '';
      target.className = '';
      observer.unobserve(target);
    }
  });
};

/**
 * Determines whether it is safe to attempt to load the next page.
 */
FeaturedProjects.prototype.canLoadNext = function () {
  return !this.loadingPage && !this.ended;
};

/**
 * Remove all unused placeholder elements.
 */
FeaturedProjects.prototype.cleanupPlaceholders = function () {
  while (this.unusedPlaceholders.length) {
    var el = this.unusedPlaceholders.pop();
    this.projectList.removeChild(el);
  }
};

/**
 * Add placeholder placeholder elements.
 */
FeaturedProjects.prototype.addPlaceholders = function () {
  for (var i = 0; i < FeaturedProjects.PLACEHOLDER_COUNT; i++) {
    var el = this.createPlaceholder();
    this.unusedPlaceholders.push(el);
    this.projectList.appendChild(el);
  }
};

/**
 * Make changes to the order of projects.
 * Default shuffler does nothing.
 */
FeaturedProjects.prototype.shuffler = function (projects) {
  return projects;
};

/**
 * Begins loading the next page.
 */
FeaturedProjects.prototype.loadNextPage = function () {
  if (this.loadingPage) {
    throw new Error('Already loading the next page');
  }
  if (this.ended) {
    throw new Error('There are no more pages to load');
  }
  if (this.unusedPlaceholders.length === 0) {
    this.addPlaceholders();
  }
  if (this.loadNextPageObserver) {
    this.loadNextPageObserver.disconnect();
  }
  this.root.setAttribute('loading', '');
  this.loadingPage = true;
  var xhr = new XMLHttpRequest();
  xhr.responseType = 'json';
  xhr.onload = function () {
    var _xhr$response;
    var rawProjects = (_xhr$response = xhr.response) === null || _xhr$response === void 0 ? void 0 : _xhr$response.projects;
    if (!Array.isArray(rawProjects)) {
      xhr.onerror();
      return;
    }
    var projects = [];
    for (var i = 0; i < rawProjects.length; i++) {
      var p = rawProjects[i];
      projects.push({
        id: p.id,
        title: p.name,
        thumbnailId: p.thumbnailId || 1,
        authorId: p.author.id,
        // TODO: add username hyperlink to author's profile
        authorName: p.author.username
      });
    }
    projects = this.shuffler(projects);
    for (var i = 0; i < projects.length; i++) {
      this.addProject(projects[i]);
    }
    this.cleanupPlaceholders();
    if (rawProjects.length === 40) {
      if (this.loadNextPageObserver) {
        this.loadNextPageObserver.observe(this.projectList.lastChild);
      }
    } else {
      this.ended = true;
      this.onend();
    }
    this.offset += projects.length;
    this.loadingPage = false;
    this.root.removeAttribute('loading');
    this.onpageload();
  }.bind(this);
  xhr.onerror = function () {
    this.root.setAttribute('error', '');
    this.cleanupPlaceholders();
    this.addErrorElement();
    this.ended = true;
  }.bind(this);
  var url = FeaturedProjects.FEATURED_API.replace('$offset', '' + this.offset);
  xhr.open('GET', url);
  xhr.send();
};
FeaturedProjects.prototype.onselect = function (id, el) {};
FeaturedProjects.prototype.onpageload = function () {};
FeaturedProjects.prototype.onend = function () {};
FeaturedProjects.FEATURED_API = 'https://api.dashblocks.org/featured-projects/?offset=$offset';

// The URL to download thumbnails from.
// $id is replaced with the project's ID.
FeaturedProjects.THUMBNAIL_SRC = 'https://api.dashblocks.org/projects/thumbnails/$id';

// The URL for project pages.
// $id is replaced with the project ID.
FeaturedProjects.PROJECT_PAGE = 'https://dashblocks.org/#$id';

// The amount of "placeholders" to insert before the next page loads.
FeaturedProjects.PLACEHOLDER_COUNT = 9;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FeaturedProjects);

/***/ },

/***/ "./src/components/dash-stage-footer/stage-footer.jsx"
/*!***********************************************************!*\
  !*** ./src/components/dash-stage-footer/stage-footer.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _button_button_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _lib_dash_api_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/dash-api.js */ "./src/lib/dash-api.js");
/* harmony import */ var _reducers_dash__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../reducers/dash */ "./src/reducers/dash.js");
/* harmony import */ var _fire_reaction_on_svg__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./fire-reaction-on.svg */ "./src/components/dash-stage-footer/fire-reaction-on.svg");
/* harmony import */ var _fire_reaction_on_svg__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(_fire_reaction_on_svg__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var _fire_reaction_off_svg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./fire-reaction-off.svg */ "./src/components/dash-stage-footer/fire-reaction-off.svg");
/* harmony import */ var _fire_reaction_off_svg__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(_fire_reaction_off_svg__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var _views_svg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./views.svg */ "./src/components/dash-stage-footer/views.svg");
/* harmony import */ var _views_svg__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(_views_svg__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var _stage_footer_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./stage-footer.css */ "./src/components/dash-stage-footer/stage-footer.css");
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












const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_1__.defineMessages)({
  fire: {
    "id": "dash.project.fire",
    "defaultMessage": "Fire Project"
  },
  unfire: {
    "id": "dash.project.unfire",
    "defaultMessage": "Unfire Project"
  },
  viewsCount: {
    "id": "dash.project.viewsCount",
    "defaultMessage": "Views Count"
  }
});
const StageFooter = props => {
  var _props$session2, _projectMetadata$stat, _projectMetadata$stat2;
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    projectMetadata = _useState2[0],
    setProjectMetadata = _useState2[1];
  const _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isFired = _useState4[0],
    setIsFired = _useState4[1];
  const _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_3__.useState)(false),
    _useState6 = _slicedToArray(_useState5, 2),
    isDashProject = _useState6[0],
    setIsDashProject = _useState6[1];

  /* eslint-disable require-jsdoc, func-style */
  (0,react__WEBPACK_IMPORTED_MODULE_3__.useEffect)(() => {
    const fetchProjectMetadata = async function fetchProjectMetadata() {
      setIsDashProject(false);
      const res = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_7__.requestDashApi)("/projects/".concat(props.projectId));
      const data = await res.json();
      if (data.ok) {
        setIsDashProject(true);
        const viewRes = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_7__.requestDashApi)("/projects/".concat(props.projectId, "/view"), {
          method: 'POST',
          credentials: 'include'
        });
        const viewData = await viewRes.json();
        setProjectMetadata(_objectSpread(_objectSpread({}, data.project), {}, {
          stats: _objectSpread(_objectSpread({}, data.project.stats), {}, {
            views: viewData.views
          })
        }));
      }
    };
    fetchProjectMetadata();
  }, [props.projectId]);
  (0,react__WEBPACK_IMPORTED_MODULE_3__.useEffect)(() => {
    const fetchFireStatus = function fetchFireStatus() {
      var _props$session;
      if (!((_props$session = props.session) !== null && _props$session !== void 0 && _props$session.firedProjects)) return;
      setIsFired(props.session.firedProjects.includes(+props.projectId));
    };
    fetchFireStatus();
  }, [((_props$session2 = props.session) === null || _props$session2 === void 0 ? void 0 : _props$session2.firedProjects) || []]);
  const updateSession = async function updateSession() {
    const updatedSession = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_7__["default"])();
    (0,_reducers_dash__WEBPACK_IMPORTED_MODULE_8__.setSession)(updatedSession);
  };
  const handleFireButtonClick = async function handleFireButtonClick() {
    var _props$session3;
    if (!props.session || !((_props$session3 = props.session) !== null && _props$session3 !== void 0 && _props$session3.id)) {
      window.open('./login', '_blank');
      return;
    }
    if (isFired) {
      const res = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_7__.requestDashApi)("/projects/".concat(props.projectId, "/fire"), {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await res.json();
      if (data.ok) {
        setIsFired(false);
        setProjectMetadata(prevMetadata => _objectSpread(_objectSpread({}, prevMetadata), {}, {
          stats: _objectSpread(_objectSpread({}, prevMetadata.stats), {}, {
            fires: data.fires
          })
        }));
      }
    } else {
      const res = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_7__.requestDashApi)("/projects/".concat(props.projectId, "/fire"), {
        method: 'POST',
        credentials: 'include'
      });
      const data = await res.json();
      if (data.ok) {
        setIsFired(true);
        setProjectMetadata(prevMetadata => _objectSpread(_objectSpread({}, prevMetadata), {}, {
          stats: _objectSpread(_objectSpread({}, prevMetadata.stats), {}, {
            fires: data.fires
          })
        }));
      }
    }
    await updateSession();
  };
  /* eslint-enable require-jsdoc, func-style */

  if (!isDashProject || !props.projectId) return null;
  const fireButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_button_button_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
    className: _stage_footer_css__WEBPACK_IMPORTED_MODULE_12__.fireButton,
    iconAlt: isFired ? props.intl.formatMessage(messages.unfire) : props.intl.formatMessage(messages.fire),
    iconClassName: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_stage_footer_css__WEBPACK_IMPORTED_MODULE_12__.fireReactionIcon, {
      [_stage_footer_css__WEBPACK_IMPORTED_MODULE_12__.fireReactionOffIcon]: !isFired
    }),
    iconSrc: isFired ? (_fire_reaction_on_svg__WEBPACK_IMPORTED_MODULE_9___default()) : (_fire_reaction_off_svg__WEBPACK_IMPORTED_MODULE_10___default())
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: handleFireButtonClick,
    title: isFired ? props.intl.formatMessage(messages.unfire) : props.intl.formatMessage(messages.fire)
  }, (projectMetadata === null || projectMetadata === void 0 ? void 0 : (_projectMetadata$stat = projectMetadata.stats) === null || _projectMetadata$stat === void 0 ? void 0 : _projectMetadata$stat.fires) || 0);
  const viewsCount = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("div", {
    className: _stage_footer_css__WEBPACK_IMPORTED_MODULE_12__.viewsCount
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("img", {
    className: _stage_footer_css__WEBPACK_IMPORTED_MODULE_12__.viewsIcon,
    src: (_views_svg__WEBPACK_IMPORTED_MODULE_11___default()),
    alt: props.intl.formatMessage(messages.viewsCount),
    draggable: false
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("span", null, (projectMetadata === null || projectMetadata === void 0 ? void 0 : (_projectMetadata$stat2 = projectMetadata.stats) === null || _projectMetadata$stat2 === void 0 ? void 0 : _projectMetadata$stat2.views) || 0));
  const uploadDate = projectMetadata !== null && projectMetadata !== void 0 && projectMetadata.uploadedAt ? new Date(projectMetadata === null || projectMetadata === void 0 ? void 0 : projectMetadata.uploadedAt) : null;
  const uploadDateNode = uploadDate ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react__WEBPACK_IMPORTED_MODULE_3__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedDate, {
    value: uploadDate
  }), ', ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_1__.FormattedTime, {
    value: uploadDate
  })) : '?';
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: _stage_footer_css__WEBPACK_IMPORTED_MODULE_12__.stageFooterWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("div", {
    className: _stage_footer_css__WEBPACK_IMPORTED_MODULE_12__.footerButtonsRow
  }, fireButton, viewsCount), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3__.createElement("div", {
    className: _stage_footer_css__WEBPACK_IMPORTED_MODULE_12__.footerButtonsRow
  }, uploadDateNode));
};
const mapStateToProps = state => ({
  projectId: state.scratchGui.projectState.projectId,
  session: state.scratchGui.dash.session
});
StageFooter.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_1__.intlShape,
  projectId: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().string),
  session: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().object)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_1__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_4__.connect)(mapStateToProps)(StageFooter)));

/***/ },

/***/ "./src/components/tw-cloud-variable-badge/cloud-server-button.jsx"
/*!************************************************************************!*\
  !*** ./src/components/tw-cloud-variable-badge/cloud-server-button.jsx ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./cloud-variable-badge.css */ "./src/components/tw-cloud-variable-badge/cloud-variable-badge.css");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_4__);





class CloudServerButton extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_3___default()(this, ['handleClick']);
  }
  handleClick() {
    this.props.onClick(this.props.cloudHost);
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("button", {
      className: classnames__WEBPACK_IMPORTED_MODULE_4___default()(_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_2__.server, {
        [_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_2__.selected]: this.props.selected
      }),
      onClick: this.handleClick,
      title: this.props.cloudHost
    }, this.props.name);
  }
}
CloudServerButton.propTypes = {
  cloudHost: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
  name: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
  selected: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  onClick: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (CloudServerButton);

/***/ },

/***/ "./src/components/tw-cloud-variable-badge/cloud-variable-badge.jsx"
/*!*************************************************************************!*\
  !*** ./src/components/tw-cloud-variable-badge/cloud-variable-badge.jsx ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _clouddata_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./clouddata.svg */ "./src/components/tw-cloud-variable-badge/clouddata.svg");
/* harmony import */ var _clouddata_svg__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_clouddata_svg__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _cloud_server_button_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./cloud-server-button.jsx */ "./src/components/tw-cloud-variable-badge/cloud-server-button.jsx");
/* harmony import */ var _cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./cloud-variable-badge.css */ "./src/components/tw-cloud-variable-badge/cloud-variable-badge.css");
/* harmony import */ var _lib_brand__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/brand */ "./src/lib/brand.js");








const hosts = [{
  name: 'US East',
  cloudHost: 'wss://clouddata.turbowarp.org'
}, {
  name: 'EU',
  cloudHost: 'wss://clouddata-eu.turbowarp.org',
  provider: {
    name: '9gr',
    href: 'https://scratch.mit.edu/users/9gr/'
  }
}];
const CloudVariableBadge = props => {
  var _props$session;
  const selectedHost = hosts.find(i => i.cloudHost === props.cloudHost);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.badge
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.title
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("img", {
    className: _cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.cloudIcon,
    src: (_clouddata_svg__WEBPACK_IMPORTED_MODULE_4___default()),
    alt: "",
    width: 32,
    height: 32,
    draggable: false
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage
  // eslint-disable-next-line max-len
  , {
    defaultMessage: "This project uses cloud variables.",
    id: "tw.usesCloudVariables"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage
  // eslint-disable-next-line max-len
  , {
    defaultMessage: "{APP_NAME}'s cloud variables are not connected to Scratch's. Anyone can {changeTheirUsername} to anything if not logged in, so beware of impersonation."
    // eslint-disable-next-line max-len
    ,

    id: "tw.usesCloudVariables2",
    values: {
      APP_NAME: _lib_brand__WEBPACK_IMPORTED_MODULE_7__.APP_NAME,
      changeTheirUsername: (_props$session = props.session) !== null && _props$session !== void 0 && _props$session.id ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        defaultMessage: "change their username"
        // eslint-disable-next-line max-len
        ,

        id: "tw.usesCloudVariables2.change"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
        onClick: props.onOpenChangeUsername
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
        defaultMessage: "change their username"
        // eslint-disable-next-line max-len
        ,

        id: "tw.usesCloudVariables2.change"
      }))
    }
  }), selectedHost ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.servers
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Pick a server near you:",
    id: "tw.cloudServers"
  }), hosts.map(i => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_cloud_server_button_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
    key: i.ws,
    name: i.name,
    cloudHost: i.cloudHost,
    selected: props.cloudHost === i.cloudHost,
    onClick: props.onSetCloudHost
  }))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Using a custom cloud variable server: {server}"
    // eslint-disable-next-line max-len
    ,

    id: "tw.customCloudServer",
    values: {
      server: props.cloudHost
    }
  }), selectedHost && selectedHost.provider && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Server provided by {name}.",
    id: "tw.cloudProvider",
    values: {
      name: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
        href: selectedHost.provider.href,
        target: "_blank",
        rel: "noreferrer"
      }, selectedHost.provider.name)
    }
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
    target: "_blank",
    rel: "noreferrer",
    href: "https://dashblocks.org/docs/cloud-variables"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Learn more about cloud variables.",
    id: "tw.moreCloud"
  })));
};
CloudVariableBadge.propTypes = {
  cloudHost: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
  onSetCloudHost: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func),
  onOpenChangeUsername: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().func),
  session: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object)
};
const mapStateToProps = state => ({
  session: state.scratchGui.dash.session
});
const mapDispatchToProps = () => ({});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_redux__WEBPACK_IMPORTED_MODULE_2__.connect)(mapStateToProps, mapDispatchToProps)(CloudVariableBadge));

/***/ },

/***/ "./src/components/tw-description/description.jsx"
/*!*******************************************************!*\
  !*** ./src/components/tw-description/description.jsx ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _description_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./description.css */ "./src/components/tw-description/description.css");
/* harmony import */ var _lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/decorate-text.jsx */ "./src/lib/decorate-text.jsx");





const Description = _ref => {
  let instructions = _ref.instructions,
    credits = _ref.credits,
    isDashProject = _ref.isDashProject,
    projectId = _ref.projectId;
  return instructions !== 'unshared' && credits !== 'unshared' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _description_css__WEBPACK_IMPORTED_MODULE_3__.description
  }, isDashProject ? null : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _description_css__WEBPACK_IMPORTED_MODULE_3__.projectLink
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
    href: "https://scratch.mit.edu/projects/".concat(projectId, "/"),
    target: "_blank",
    rel: "noreferrer"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "View project on Scratch",
    id: "tw.viewOnScratch"
  }))), instructions ? isDashProject ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", {
    className: _description_css__WEBPACK_IMPORTED_MODULE_3__.header
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Description",
    id: "dash.home.tab.description"
  })), (0,_lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_4__["default"])(instructions, isDashProject)) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", {
    className: _description_css__WEBPACK_IMPORTED_MODULE_3__.header
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Instructions",
    id: "tw.home.instructions"
  })), (0,_lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_4__["default"])(instructions)) : null, instructions && credits && !isDashProject ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
    className: _description_css__WEBPACK_IMPORTED_MODULE_3__.divider
  }) : null, credits && !isDashProject ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", {
    className: _description_css__WEBPACK_IMPORTED_MODULE_3__.header
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Notes and Credits",
    id: "tw.home.credit"
  })), (0,_lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_4__["default"])(credits)) : null);
};
Description.propTypes = {
  instructions: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
  credits: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
  isDashProject: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  projectId: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Description);

/***/ },

/***/ "./src/components/tw-featured-projects/featured-projects.jsx"
/*!*******************************************************************!*\
  !*** ./src/components/tw-featured-projects/featured-projects.jsx ***!
  \*******************************************************************/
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
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var _dash_featured_projects_featured_projects_view_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../dash-featured-projects/featured-projects-view.jsx */ "./src/components/dash-featured-projects/featured-projects-view.jsx");
/* harmony import */ var _featured_projects_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./featured-projects.css */ "./src/components/tw-featured-projects/featured-projects.css");
/* harmony import */ var _lib_tw_navigation_utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../lib/tw-navigation-utils.js */ "./src/lib/tw-navigation-utils.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_8__);









class FeaturedProjects extends react__WEBPACK_IMPORTED_MODULE_2__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_0___default()(this, ['handleSelect', 'handleOpenProjects']);
    this.state = {
      opened: false,
      transition: true
    };
  }
  componentDidUpdate(prevProps) {
    if (this.props.projectId === '0' && prevProps.projectId === null) {
      // eslint-disable-next-line react/no-did-update-set-state
      this.setState({
        opened: true,
        transition: false
      });
    }
  }
  handleSelect(id) {
    ;(0,_lib_tw_navigation_utils_js__WEBPACK_IMPORTED_MODULE_7__.setProjectId)(dispatchEvent, id);
  }
  handleOpenProjects() {
    this.setState({
      opened: true
    });
  }
  render() {
    const opened = this.state.opened;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.container
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_8___default()(_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.projects, {
        [_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.opened]: opened,
        [_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.transition]: this.state.transition
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_dash_featured_projects_featured_projects_view_jsx__WEBPACK_IMPORTED_MODULE_5__["default"], {
      onSelect: this.handleSelect,
      placeholder: !opened
    }), opened ? null : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.openerContainer,
      onClick: this.handleOpenProjects
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.openerContent
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Click to view featured projects.",
      id: "tw.viewFeaturedProjects"
    })))));
  }
}
FeaturedProjects.propTypes = {
  projectId: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string)
};
const mapStateToProps = state => ({
  projectId: state.scratchGui.projectState.projectId
});
const mapDispatchToProps = dispatch => ({
  setProjectId: projectId => (0,_lib_tw_navigation_utils_js__WEBPACK_IMPORTED_MODULE_7__.setProjectId)(dispatch, projectId)
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_redux__WEBPACK_IMPORTED_MODULE_4__.connect)(mapStateToProps, mapDispatchToProps)(FeaturedProjects));

/***/ },

/***/ "./src/components/tw-invalid-embed/invalid-embed.jsx"
/*!***********************************************************!*\
  !*** ./src/components/tw-invalid-embed/invalid-embed.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _invalid_embed_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./invalid-embed.css */ "./src/components/tw-invalid-embed/invalid-embed.css");
/* harmony import */ var _lib_brand__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../lib/brand */ "./src/lib/brand.js");




// Note that when this component is used, the rest of scratch-gui is not being run, so don't
// use redux, themes, translations, etc.

// We also can't be certain that the iframe sandbox will let us open up links, so make sure
// all the links can be manually visited if necessary.

const InvalidEmbed = () => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
  className: _invalid_embed_css__WEBPACK_IMPORTED_MODULE_1__.container
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h1", null, "Invalid ".concat(_lib_brand__WEBPACK_IMPORTED_MODULE_2__.APP_NAME, " Embed :(")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, 'See ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
  href: "https://dashblocks.org/docs/embedding",
  target: "_blank",
  rel: "noreferrer"
}, 'dashblocks.org/docs/embedding'), ' for more information. You need to replace the iframe src with the embed page:'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
  className: _invalid_embed_css__WEBPACK_IMPORTED_MODULE_1__.code
}, 'https://dashblocks.org/embed#<project ID>'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, 'Here\'s an example of a full iframe to embed a project:'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", {
  className: _invalid_embed_css__WEBPACK_IMPORTED_MODULE_1__.code
}, "<iframe src=\"https://dashblocks.org/embed#60917032\" width=\"482\" height=\"412\" allowtransparency=\"true\" frameborder=\"0\" scrolling=\"no\" allowfullscreen></iframe>"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, 'If you are seeing this page even though you aren\'t embedding anything, let us know on ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
  href: "https://scratch.mit.edu/users/damir2809/#comments",
  target: "_blank",
  rel: "noreferrer"
}, 'scratch.mit.edu/users/damir2809'), '.'));
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (InvalidEmbed);

/***/ },

/***/ "./src/components/tw-project-input/project-input.jsx"
/*!***********************************************************!*\
  !*** ./src/components/tw-project-input/project-input.jsx ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react_tooltip__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-tooltip */ "./node_modules/react-tooltip/dist/index.js");
/* harmony import */ var react_tooltip__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_tooltip__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _reducers_project_state__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../reducers/project-state */ "./src/reducers/project-state.js");
/* harmony import */ var _project_input_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./project-input.css */ "./src/components/tw-project-input/project-input.css");
/* harmony import */ var _lib_tw_navigation_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib/tw-navigation-utils */ "./src/lib/tw-navigation-utils.js");









const PROJECT_BASE = 'https://dashblocks.org/#';
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_5__.defineMessages)({
  tooltip: {
    "id": "tw.input.tooltip",
    "defaultMessage": "Enter ID of project here!"
  }
});
class ProjectInput extends react__WEBPACK_IMPORTED_MODULE_1__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_3___default()(this, ['handleKeyDown', 'handleChange', 'handleBlur', 'handleFocus', 'inputRef', 'tooltipRef']);
    this.state = {
      projectId: this.props.projectId
    };
  }
  componentDidUpdate(prevProps) {
    if (this.props.projectId !== prevProps.projectId) {
      if (this.props.projectId === _reducers_project_state__WEBPACK_IMPORTED_MODULE_6__.defaultProjectId) {
        this.input.focus();
        this.input.selectionStart = this.input.value.length;
      } else {
        this.input.blur();
      }
      // eslint-disable-next-line react/no-did-update-set-state
      this.setState({
        projectId: this.props.projectId
      });
    }
  }
  extractProjectId(text) {
    const idPart = text.split(PROJECT_BASE)[1];
    if (!idPart) return null;
    if (idPart.startsWith('s')) {
      const numbersMatch = idPart.slice(1).match(/\d*/);
      return "s".concat(numbersMatch ? numbersMatch[0] : '');
    }
    const numbersMatch = idPart.match(/\d+/);
    return numbersMatch ? numbersMatch[0] : null;
  }
  readProjectId(e) {
    const id = this.extractProjectId(e.target.value);
    return id || _reducers_project_state__WEBPACK_IMPORTED_MODULE_6__.defaultProjectId;
  }
  handleKeyDown(e) {
    if (e.key === 'Enter' && this.state.projectId) {
      this.input.blur();
    }
  }
  handleChange(e) {
    this.setState({
      projectId: this.readProjectId(e) || _reducers_project_state__WEBPACK_IMPORTED_MODULE_6__.defaultProjectId
    });
  }
  handleBlur() {
    if (this.state.projectId && this.state.projectId !== this.props.projectId) {
      this.props.setProjectId(this.state.projectId);
    }
    react_tooltip__WEBPACK_IMPORTED_MODULE_4___default().hide(this.tooltip);
  }
  handleFocus(e) {
    if (this.extractProjectId(e.target.value)) {
      e.target.select();
    }
    react_tooltip__WEBPACK_IMPORTED_MODULE_4___default().show(this.tooltip);
  }
  inputRef(el) {
    this.input = el;
  }
  tooltipRef(el) {
    this.tooltip = el;
  }
  render() {
    const projectId = this.state.projectId === _reducers_project_state__WEBPACK_IMPORTED_MODULE_6__.defaultProjectId ? '' : this.state.projectId || '';
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      ref: this.tooltipRef,
      "data-tip": this.props.intl.formatMessage(messages.tooltip)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement((react_tooltip__WEBPACK_IMPORTED_MODULE_4___default()), {
      className: _project_input_css__WEBPACK_IMPORTED_MODULE_7__.tooltip,
      effect: "solid"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
      ref: this.inputRef,
      spellCheck: "false",
      type: "text",
      value: "".concat(PROJECT_BASE).concat(projectId),
      className: _project_input_css__WEBPACK_IMPORTED_MODULE_7__.input,
      onKeyDown: this.handleKeyDown,
      onChange: this.handleChange,
      onBlur: this.handleBlur,
      onFocus: this.handleFocus
    }));
  }
}
ProjectInput.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_5__.intlShape,
  projectId: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().string),
  setProjectId: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func)
};
const mapStateToProps = state => ({
  projectId: state.scratchGui.projectState.projectId
});
const mapDispatchToProps = dispatch => ({
  setProjectId: projectId => (0,_lib_tw_navigation_utils__WEBPACK_IMPORTED_MODULE_8__.setProjectId)(dispatch, projectId)
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_intl__WEBPACK_IMPORTED_MODULE_5__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_2__.connect)(mapStateToProps, mapDispatchToProps)(ProjectInput)));

/***/ },

/***/ "./src/containers/tw-cloud-variable-badge.jsx"
/*!****************************************************!*\
  !*** ./src/containers/tw-cloud-variable-badge.jsx ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _reducers_tw__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../reducers/tw */ "./src/reducers/tw.js");
/* harmony import */ var _components_tw_cloud_variable_badge_cloud_variable_badge_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/tw-cloud-variable-badge/cloud-variable-badge.jsx */ "./src/components/tw-cloud-variable-badge/cloud-variable-badge.jsx");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _reducers_modals__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../reducers/modals */ "./src/reducers/modals.js");







class TWCloudVariableBadge extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_5___default()(this, ['handleChangeCloudHost']);
  }
  handleChangeCloudHost(cloudHost) {
    this.props.onSetCloudHost(cloudHost);
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_tw_cloud_variable_badge_cloud_variable_badge_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
      cloudHost: this.props.cloudHost,
      onSetCloudHost: this.handleChangeCloudHost,
      onOpenChangeUsername: this.props.onOpenChangeUsername
    });
  }
}
TWCloudVariableBadge.propTypes = {
  cloudHost: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().string),
  onSetCloudHost: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().func),
  onOpenChangeUsername: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().func)
};
const mapStateToProps = state => ({
  cloudHost: state.scratchGui.tw.cloudHost
});
const mapDispatchToProps = dispatch => ({
  onSetCloudHost: cloudHost => dispatch((0,_reducers_tw__WEBPACK_IMPORTED_MODULE_3__.setCloudHost)(cloudHost)),
  onOpenChangeUsername: () => dispatch((0,_reducers_modals__WEBPACK_IMPORTED_MODULE_6__.openUsernameModal)())
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,react_redux__WEBPACK_IMPORTED_MODULE_1__.connect)(mapStateToProps, mapDispatchToProps)(TWCloudVariableBadge));

/***/ },

/***/ "./src/lib/decorate-text.jsx"
/*!***********************************!*\
  !*** ./src/lib/decorate-text.jsx ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _decorate_text_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./decorate-text.css */ "./src/lib/decorate-text.css");
/* harmony import */ var react_string_replace__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-string-replace */ "./node_modules/react-string-replace/index.js");
/* harmony import */ var react_string_replace__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_string_replace__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _static_images_emojis_dashy_png__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../static/images/emojis/dashy.png */ "./static/images/emojis/dashy.png");
/* harmony import */ var _static_images_emojis_dashy_png__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_static_images_emojis_dashy_png__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _static_images_emojis_fire_png__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../static/images/emojis/fire.png */ "./static/images/emojis/fire.png");
/* harmony import */ var _static_images_emojis_fire_png__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_static_images_emojis_fire_png__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _static_images_emojis_d_png__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../static/images/emojis/d.png */ "./static/images/emojis/d.png");
/* harmony import */ var _static_images_emojis_d_png__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_static_images_emojis_d_png__WEBPACK_IMPORTED_MODULE_6__);
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
// https://github.com/LLK/scratch-www/blob/25232a06bcceeaddec8fcb24fb63a44d870cf1cf/src/lib/decorate-text.jsx

;






const Emoji = _ref => {
  let code = _ref.code;
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState2 = _slicedToArray(_useState, 2),
    missing = _useState2[0],
    setMissing = _useState2[1];
  const token = ":".concat(code, ":");
  const showCode = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => setMissing(true), []);
  return missing ? token : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    alt: token,
    className: _decorate_text_css__WEBPACK_IMPORTED_MODULE_2__.emoji,
    draggable: false,
    src: code === 'dashy' ? (_static_images_emojis_dashy_png__WEBPACK_IMPORTED_MODULE_4___default()) : code === 'fire' ? (_static_images_emojis_fire_png__WEBPACK_IMPORTED_MODULE_5___default()) : code === 'd' ? (_static_images_emojis_d_png__WEBPACK_IMPORTED_MODULE_6___default()) : 'e',
    onError: showCode
  });
};
Emoji.propTypes = {
  code: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().string).isRequired
};
const decorate = (text, isDashProject) => {
  // Make links clickable
  const linkRegex = /(https?:\/\/[\w\d_\-.]{1,256}(?:\/(?:\S*[\w:/#[\]@$&'()*+=])?)?(?![^?!,:;\w\s]\S))/g;
  text = react_string_replace__WEBPACK_IMPORTED_MODULE_3___default()(text, linkRegex, (match, i) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
    href: match,
    rel: "noreferrer",
    target: "_blank",
    key: match + i
  }, match));

  // Make @mentions clickable
  text = react_string_replace__WEBPACK_IMPORTED_MODULE_3___default()(text, /@([\w-]+)/, (match, i) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
    href: isDashProject ? "user#".concat(match) : "https://scratch.mit.edu/users/".concat(match, "/"),
    rel: "noreferrer",
    target: "_blank",
    key: match + i
  }, "@".concat(match)));

  // Make #hashtags clickable
  text = react_string_replace__WEBPACK_IMPORTED_MODULE_3___default()(text, /#([\w-]+)/g, (match, i) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
    href: isDashProject ? "search?q=".concat(match) : "https://scratch.mit.edu/search/projects?q=".concat(match),
    target: "_blank",
    key: match + i,
    rel: "noreferrer"
  }, "#".concat(match)));

  // Make :emojis: appear
  let emojiIndex = 0;
  return react_string_replace__WEBPACK_IMPORTED_MODULE_3___default()(text, /:(dashy|fire|d):/g, code => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(Emoji, {
    code: code,
    key: "emoji-".concat(code, "-").concat(emojiIndex++)
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (decorate);

/***/ },

/***/ "./src/lib/tw-fix-history-api.js"
/*!***************************************!*\
  !*** ./src/lib/tw-fix-history-api.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _log__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./log */ "./src/lib/log.js");

const originalReplaceState = history.replaceState;
history.replaceState = function () {
  try {
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    return originalReplaceState.call(this, ...args);
  } catch (e) {
    _log__WEBPACK_IMPORTED_MODULE_0__["default"].error(e);
  }
};
const originalPushState = history.pushState;
history.pushState = function () {
  try {
    for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
      args[_key2] = arguments[_key2];
    }
    return originalPushState.call(this, ...args);
  } catch (e) {
    _log__WEBPACK_IMPORTED_MODULE_0__["default"].error(e);
  }
};

/***/ },

/***/ "./src/lib/tw-packager-integration-hoc.jsx"
/*!*************************************************!*\
  !*** ./src/lib/tw-packager-integration-hoc.jsx ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PackagerIntegrationHOC)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _log__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./log */ "./src/lib/log.js");
/* harmony import */ var _reducers_project_state__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../reducers/project-state */ "./src/reducers/project-state.js");
const _excluded = ["canOpenPackager"];
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
;




const PACKAGER_URL = 'https://dashblocks.org/packager';
const PACKAGER_ORIGIN = 'https://dashblocks.org';
const PackagerIntegrationHOC = function PackagerIntegrationHOC(WrappedComponent) {
  class PackagerIntegrationComponent extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
    constructor(props) {
      super(props);
      this.handleClickPackager = this.handleClickPackager.bind(this);
      this.handleMessage = this.handleMessage.bind(this);
    }
    componentDidMount() {
      window.addEventListener('message', this.handleMessage);
    }
    componentWillUnmount() {
      window.removeEventListener('message', this.handleMessage);
    }
    handleClickPackager() {
      if (this.props.canOpenPackager) {
        window.open("".concat(PACKAGER_URL, "/?import_from=").concat(location.origin));
      }
    }
    handleMessage(e) {
      if (e.origin !== PACKAGER_ORIGIN) {
        return;
      }
      if (!this.props.canOpenPackager) {
        return;
      }
      const packagerData = e.data.p4;
      if (!packagerData) return;
      if (packagerData.type !== 'ready-for-import') {
        return;
      }

      // The packager needs to know that we will be importing something so it can display a loading screen
      e.source.postMessage({
        p4: {
          type: 'start-import'
        }
      }, e.origin);
      this.props.vm.saveProjectSb3('arraybuffer').then(buffer => {
        const name = "".concat(this.props.reduxProjectTitle, ".sb3");
        e.source.postMessage({
          p4: {
            type: 'finish-import',
            data: buffer,
            name
          }
        }, e.origin, [buffer]);
      }).catch(err => {
        _log__WEBPACK_IMPORTED_MODULE_3__["default"].error(err);
        e.source.postMessage({
          p4: {
            type: 'cancel-import'
          }
        }, e.origin);
      });
    }
    render() {
      const _this$props = this.props,
        canOpenPackager = _this$props.canOpenPackager,
        props = _objectWithoutProperties(_this$props, _excluded);
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(WrappedComponent, _extends({
        onClickPackager: this.handleClickPackager
      }, props));
    }
  }
  PackagerIntegrationComponent.propTypes = {
    canOpenPackager: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().bool),
    reduxProjectTitle: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().string),
    vm: prop_types__WEBPACK_IMPORTED_MODULE_2___default().shape({
      saveProjectSb3: (prop_types__WEBPACK_IMPORTED_MODULE_2___default().func)
    })
  };
  const mapStateToProps = state => ({
    canOpenPackager: (0,_reducers_project_state__WEBPACK_IMPORTED_MODULE_4__.getIsShowingProject)(state.scratchGui.projectState.loadingState),
    reduxProjectTitle: state.scratchGui.projectTitle,
    vm: state.scratchGui.vm
  });
  const mapDispatchToProps = () => ({});
  return (0,react_redux__WEBPACK_IMPORTED_MODULE_1__.connect)(mapStateToProps, mapDispatchToProps)(PackagerIntegrationComponent);
};


/***/ },

/***/ "./src/playground/load-service-worker.js"
/*!***********************************************!*\
  !*** ./src/playground/load-service-worker.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadServiceWorker: () => (/* binding */ loadServiceWorker)
/* harmony export */ });
/* harmony import */ var _lib_log__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../lib/log */ "./src/lib/log.js");
/* harmony import */ var _file_loader_name_sw_js_service_worker_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!file-loader?name=sw.js!./service-worker.js */ "./node_modules/file-loader/dist/cjs.js?name=sw.js!./src/playground/service-worker.js");


let loaded = false;
const actuallyLoadServiceWorker = () => {
  navigator.serviceWorker.register(_file_loader_name_sw_js_service_worker_js__WEBPACK_IMPORTED_MODULE_1__["default"]).catch(err => {
    _lib_log__WEBPACK_IMPORTED_MODULE_0__["default"].error('sw error', err);
  });
};
const loadServiceWorker = () => {
  if (false) // removed by dead control flow
{}
};


/***/ },

/***/ "./src/playground/render-interface.jsx"
/*!*********************************************!*\
  !*** ./src/playground/render-interface.jsx ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Footer: () => (/* binding */ Footer),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! redux */ "./node_modules/redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _reducers_project_state_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../reducers/project-state.js */ "./src/reducers/project-state.js");
/* harmony import */ var _lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../lib/app-state-hoc.jsx */ "./src/lib/app-state-hoc.jsx");
/* harmony import */ var _lib_error_boundary_hoc_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../lib/error-boundary-hoc.jsx */ "./src/lib/error-boundary-hoc.jsx");
/* harmony import */ var _lib_tw_project_meta_fetcher_hoc_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../lib/tw-project-meta-fetcher-hoc.jsx */ "./src/lib/tw-project-meta-fetcher-hoc.jsx");
/* harmony import */ var _lib_tw_state_manager_hoc_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../lib/tw-state-manager-hoc.jsx */ "./src/lib/tw-state-manager-hoc.jsx");
/* harmony import */ var _lib_sb_file_uploader_hoc_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../lib/sb-file-uploader-hoc.jsx */ "./src/lib/sb-file-uploader-hoc.jsx");
/* harmony import */ var _lib_tw_packager_integration_hoc_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../lib/tw-packager-integration-hoc.jsx */ "./src/lib/tw-packager-integration-hoc.jsx");
/* harmony import */ var _addons_settings_store_singleton__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../addons/settings-store-singleton */ "./src/addons/settings-store-singleton.js");
/* harmony import */ var _lib_tw_fix_history_api__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../lib/tw-fix-history-api */ "./src/lib/tw-fix-history-api.js");
/* harmony import */ var _render_gui_jsx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./render-gui.jsx */ "./src/playground/render-gui.jsx");
/* harmony import */ var _components_menu_bar_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../components/menu-bar/menu-bar.jsx */ "./src/components/menu-bar/menu-bar.jsx");
/* harmony import */ var _components_tw_project_input_project_input_jsx__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../components/tw-project-input/project-input.jsx */ "./src/components/tw-project-input/project-input.jsx");
/* harmony import */ var _components_tw_featured_projects_featured_projects_jsx__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../components/tw-featured-projects/featured-projects.jsx */ "./src/components/tw-featured-projects/featured-projects.jsx");
/* harmony import */ var _components_tw_description_description_jsx__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../components/tw-description/description.jsx */ "./src/components/tw-description/description.jsx");
/* harmony import */ var _components_browser_modal_browser_modal_jsx__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../components/browser-modal/browser-modal.jsx */ "./src/components/browser-modal/browser-modal.jsx");
/* harmony import */ var _containers_dash_welcome_modal_jsx__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../containers/dash-welcome-modal.jsx */ "./src/containers/dash-welcome-modal.jsx");
/* harmony import */ var _components_dash_stage_footer_stage_footer_jsx__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../components/dash-stage-footer/stage-footer.jsx */ "./src/components/dash-stage-footer/stage-footer.jsx");
/* harmony import */ var _components_dash_comments_comments_jsx__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../components/dash-comments/comments.jsx */ "./src/components/dash-comments/comments.jsx");
/* harmony import */ var _components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../components/dash-framed-avatar/framed-avatar.jsx */ "./src/components/dash-framed-avatar/framed-avatar.jsx");
/* harmony import */ var _containers_tw_cloud_variable_badge_jsx__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../containers/tw-cloud-variable-badge.jsx */ "./src/containers/tw-cloud-variable-badge.jsx");
/* harmony import */ var _lib_tw_environment_support_prober__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../lib/tw-environment-support-prober */ "./src/lib/tw-environment-support-prober.js");
/* harmony import */ var _addons_channels__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../addons/channels */ "./src/addons/channels.js");
/* harmony import */ var _load_service_worker__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./load-service-worker */ "./src/playground/load-service-worker.js");
/* harmony import */ var _addons_entry__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../addons/entry */ "./src/addons/entry.js");
/* harmony import */ var _components_tw_invalid_embed_invalid_embed_jsx__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../components/tw-invalid-embed/invalid-embed.jsx */ "./src/components/tw-invalid-embed/invalid-embed.jsx");
/* harmony import */ var _lib_brand_js__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../lib/brand.js */ "./src/lib/brand.js");
/* harmony import */ var react_tabs__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! react-tabs */ "./node_modules/react-tabs/esm/index.js");
/* harmony import */ var react_tabs_style_react_tabs_css__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! react-tabs/style/react-tabs.css */ "./node_modules/react-tabs/style/react-tabs.css");
/* harmony import */ var _lib_tw_recolor_render_jsx__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../lib/tw-recolor/render.jsx */ "./src/lib/tw-recolor/render.jsx");
/* harmony import */ var _lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../lib/dash-api.js */ "./src/lib/dash-api.js");
/* harmony import */ var _components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../components/spinner/spinner.jsx */ "./src/components/spinner/spinner.jsx");
/* harmony import */ var _components_button_button_jsx__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../components/button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _components_forms_buffered_input_hoc_jsx__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../components/forms/buffered-input-hoc.jsx */ "./src/components/forms/buffered-input-hoc.jsx");
/* harmony import */ var _components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../components/forms/input.jsx */ "./src/components/forms/input.jsx");
/* harmony import */ var _lib_tw_recolor_build_icons_icon_about_svg__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! !../lib/tw-recolor/build!./icons/icon--about.svg */ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--about.svg");
/* harmony import */ var _lib_tw_recolor_build_icons_icon_unshared_svg__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! !../lib/tw-recolor/build!./icons/icon--unshared.svg */ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--unshared.svg");
/* harmony import */ var _lib_tw_recolor_build_icons_icon_cloud_svg__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! !../lib/tw-recolor/build!./icons/icon--cloud.svg */ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--cloud.svg");
/* harmony import */ var _lib_tw_recolor_build_icons_icon_description_svg__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! !../lib/tw-recolor/build!./icons/icon--description.svg */ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--description.svg");
/* harmony import */ var _lib_tw_recolor_build_icons_icon_whatsnew_svg__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! !../lib/tw-recolor/build!./icons/icon--whatsnew.svg */ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--whatsnew.svg");
/* harmony import */ var _interface_css__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ./interface.css */ "./src/playground/interface.css");
/* harmony import */ var _components_loader_loader_jsx__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! ../components/loader/loader.jsx */ "./src/components/loader/loader.jsx");
/* harmony import */ var _components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! ../components/dash-new-year-mode/new-year-mode.jsx */ "./src/components/dash-new-year-mode/new-year-mode.jsx");
const _excluded = ["intl", "session", "authorId", "hasCloudVariables", "description", "isFullScreen", "isLoading", "isPlayerOnly", "isRtl", "projectId"];
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
/**
 * Copyright (C) 2021 Thomas Weber
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3 as
 * published by the Free Software Foundation.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

;







































const BufferedInput = (0,_components_forms_buffered_input_hoc_jsx__WEBPACK_IMPORTED_MODULE_38__["default"])(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_39__["default"]);








const isInvalidEmbed = window.parent !== window;

// Browser support is not perfect yet
const relativeTimeSupported = () => typeof Intl !== 'undefined' && typeof Intl.RelativeTimeFormat !== 'undefined';
const handleClickAddonSettings = addonId => {
  // addonId might be a string of the addon to focus on, undefined, or an event (treat like undefined)
  const path = /* process.env.ROUTING_STYLE === 'wildcard' ?*/'addons';
  const url = "".concat("").concat(path).concat(typeof addonId === 'string' ? "#".concat(addonId) : '');
  window.open(url);
};
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_5__.defineMessages)({
  defaultTitle: {
    "id": "dash.guiDefaultTitle",
    "defaultMessage": "More cool stuff for editor"
  },
  hoverText: {
    "id": "tw.studioview.hoverText",
    "defaultMessage": "{title} by {author}"
  },
  descriptionInputPlaceholder: {
    "id": "dash.project.description.inputPlaceholder",
    "defaultMessage": "What is this project about?"
  }
});
const tabClassNames = {
  tabs: _interface_css__WEBPACK_IMPORTED_MODULE_45__.tabs,
  tab: classnames__WEBPACK_IMPORTED_MODULE_0___default()(react_tabs_style_react_tabs_css__WEBPACK_IMPORTED_MODULE_33__.reactTabsTab, _interface_css__WEBPACK_IMPORTED_MODULE_45__.tab),
  tabList: classnames__WEBPACK_IMPORTED_MODULE_0___default()(react_tabs_style_react_tabs_css__WEBPACK_IMPORTED_MODULE_33__.reactTabsTabList, _interface_css__WEBPACK_IMPORTED_MODULE_45__.tabList),
  tabPanel: classnames__WEBPACK_IMPORTED_MODULE_0___default()(react_tabs_style_react_tabs_css__WEBPACK_IMPORTED_MODULE_33__.reactTabsTabPanel, _interface_css__WEBPACK_IMPORTED_MODULE_45__.tabPanel),
  tabPanelSelected: classnames__WEBPACK_IMPORTED_MODULE_0___default()(react_tabs_style_react_tabs_css__WEBPACK_IMPORTED_MODULE_33__.reactTabsTabPanelSelected, _interface_css__WEBPACK_IMPORTED_MODULE_45__.isSelected),
  tabSelected: classnames__WEBPACK_IMPORTED_MODULE_0___default()(react_tabs_style_react_tabs_css__WEBPACK_IMPORTED_MODULE_33__.reactTabsTabSelected, _interface_css__WEBPACK_IMPORTED_MODULE_45__.isSelected),
  tabDisabled: _interface_css__WEBPACK_IMPORTED_MODULE_45__.isDisabled
};
const WrappedMenuBar = (0,redux__WEBPACK_IMPORTED_MODULE_4__.compose)(_lib_sb_file_uploader_hoc_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], _lib_tw_packager_integration_hoc_jsx__WEBPACK_IMPORTED_MODULE_12__["default"])(_components_menu_bar_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_16__["default"]);
if (_addons_channels__WEBPACK_IMPORTED_MODULE_27__["default"].reloadChannel) {
  _addons_channels__WEBPACK_IMPORTED_MODULE_27__["default"].reloadChannel.addEventListener('message', () => {
    location.reload();
  });
}
if (_addons_channels__WEBPACK_IMPORTED_MODULE_27__["default"].changeChannel) {
  _addons_channels__WEBPACK_IMPORTED_MODULE_27__["default"].changeChannel.addEventListener('message', e => {
    _addons_settings_store_singleton__WEBPACK_IMPORTED_MODULE_13__["default"].setStoreWithVersionCheck(e.data);
  });
}
const RenderLoader = () => {
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(true),
    _useState2 = _slicedToArray(_useState, 2),
    pageNotLoaded = _useState2[0],
    setPageNotLoaded = _useState2[1];
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    const handleLoad = () => {
      setPageNotLoaded(false);
    };
    if (document.readyState === 'complete') {
      setPageNotLoaded(false);
    } else {
      window.addEventListener('load', handleLoad);
    }
    return () => {
      window.removeEventListener('load', handleLoad);
    };
  }, []);
  return pageNotLoaded ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_loader_loader_jsx__WEBPACK_IMPORTED_MODULE_46__["default"], {
    isFullScreen: true,
    messageId: "dash.loader.loadingPage"
  }) : null;
};
const RenderWelcomeModal = () => {
  const _React$useState = react__WEBPACK_IMPORTED_MODULE_2__.useState(false),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    isOpen = _React$useState2[0],
    setIsOpen = _React$useState2[1];
  const handleOnOpen = () => {
    setIsOpen(true);
  };
  const handleOnClose = () => {
    setIsOpen(false);
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
    // eslint-disable-next-line react/jsx-no-bind
    onClick: handleOnOpen
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Welcome Modal",
    id: "dash.home.welcomeModal"
  })), isOpen && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_dash_welcome_modal_jsx__WEBPACK_IMPORTED_MODULE_21__["default"], {
    onClose: handleOnClose
  }));
};
const RenderVersion = () => {
  const _React$useState3 = react__WEBPACK_IMPORTED_MODULE_2__.useState(),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    version = _React$useState4[0],
    setVersion = _React$useState4[1];
  const fetchVersion = () => {
    fetch('https://api.github.com/repos/DashBlocks/dashblocks.github.io/commits').then(response => response.json()).then(data => {
      const latestCommit = data[0];
      const matchedVersion = latestCommit.commit.message.match(/^(\[(\d+(\.\d+)*)\])/);
      setVersion(matchedVersion && matchedVersion.length > 2 ? matchedVersion[2] : null);
    });
  };
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    fetchVersion();
  }, []);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footerText
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.commitVersion
  }, window.location.href.startsWith('https://dashblocks.org/scratch-gui') ? 'Dev' : version ? "v".concat(version) : '?'));
};
(0,_addons_entry__WEBPACK_IMPORTED_MODULE_29__["default"])();
const Footer = () => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("footer", {
  className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footer
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footerContent
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(RenderVersion, null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footerText
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage
// eslint-disable-next-line max-len
, {
  defaultMessage: "{APP_NAME} is not affiliated with Scratch, the Scratch Team, or the Scratch Foundation.",
  id: "tw.footer.disclaimer",
  values: {
    APP_NAME: _lib_brand_js__WEBPACK_IMPORTED_MODULE_31__.APP_NAME
  }
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footerText
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage
// eslint-disable-next-line max-len
, {
  defaultMessage: "Scratch is a project of the Scratch Foundation. It is available for free at {scratchDotOrg}.",
  id: "tw.footer.scratchDisclaimer",
  values: {
    scratchDotOrg: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
      href: "https://scratch.org/",
      target: "_blank",
      rel: "noreferrer"
    }, 'https://scratch.org/')
  }
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footerText
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage
// eslint-disable-next-line max-len
, {
  defaultMessage: "{APP_NAME} is based on Scratch, TurboWarp and other mods, but not affiliated with these mods. TurboWarp is available for free at: {turbowarpDotOrg}.",
  id: "dash.footer.basedOnDisclaimer",
  values: {
    APP_NAME: _lib_brand_js__WEBPACK_IMPORTED_MODULE_31__.APP_NAME,
    turbowarpDotOrg: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
      href: "https://turbowarp.org/",
      target: "_blank",
      rel: "noreferrer"
    }, 'https://turbowarp.org/')
  }
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footerColumns
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footerSection
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(RenderWelcomeModal, null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "credits"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
  defaultMessage: "Credits",
  id: "tw.footer.credits"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "support"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
  defaultMessage: "Support",
  id: "dash.footer.support"
}))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footerSection
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "https://dashblocks.org/desktop"
}, 'Dash Desktop'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "https://dashblocks.org/packager"
}, 'Dash Packager'), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "https://dashblocks.org/docs/embedding"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
  defaultMessage: "Embedding",
  id: "tw.footer.embed"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "https://dashblocks.org/docs/url-parameters"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
  defaultMessage: "URL Parameters",
  id: "tw.footer.parameters"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "https://dashblocks.org/docs/"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
  defaultMessage: "Documentation",
  id: "tw.footer.documentation"
}))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
  className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.footerSection
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "user#DashBlocks"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
  defaultMessage: "Feedback & Bugs",
  id: "tw.feedback"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "https://github.com/DashBlocks/"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
  defaultMessage: "Source Code",
  id: "tw.code"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "privacy"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
  defaultMessage: "Privacy Policy",
  id: "tw.privacy"
})), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
  href: "tos"
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
  defaultMessage: "Terms of Service",
  id: "dash.tos"
}))))));

// eslint-disable-next-line react/prop-types
const WhatsHappening = _ref => {
  let intl = _ref.intl;
  const _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState4 = _slicedToArray(_useState3, 2),
    actions = _useState4[0],
    setActions = _useState4[1];
  const _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(10),
    _useState6 = _slicedToArray(_useState5, 2),
    limit = _useState6[0],
    _ = _useState6[1];
  const _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(0),
    _useState8 = _slicedToArray(_useState7, 2),
    offset = _useState8[0],
    setOffset = _useState8[1];
  const _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(true),
    _useState0 = _slicedToArray(_useState9, 2),
    hasMore = _useState0[0],
    setHasMore = _useState0[1];
  const _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState10 = _slicedToArray(_useState1, 2),
    loadMoreButtonDisabled = _useState10[0],
    setLoadMoreButtonDisabled = _useState10[1];
  const _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(true),
    _useState12 = _slicedToArray(_useState11, 2),
    loading = _useState12[0],
    setLoading = _useState12[1];
  const _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(),
    _useState14 = _slicedToArray(_useState13, 2),
    error = _useState14[0],
    setError = _useState14[1];
  const fetchActivity = async currentOffset => {
    setLoadMoreButtonDisabled(true);
    try {
      const res = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__.requestDashApi)("/session/activity?limit=".concat(limit, "&offset=").concat(currentOffset), {
        credentials: 'include'
      });
      if (!res.ok) {
        setHasMore(false);
        setError('Failed to fetch activity');
        setLoadMoreButtonDisabled(false);
        setLoading(false);
        return;
      }
      const data = await res.json();
      if (!data.ok) {
        setHasMore(false);
        setError(data.error);
        setLoadMoreButtonDisabled(false);
        setLoading(false);
        return;
      }
      setActions(prevActions => [...prevActions, ...data.activity]);
      setHasMore(data.activity.length === limit);
    } catch (err) {
      setError('Failed to fetch activity');
      setHasMore(false);
    } finally {
      setLoadMoreButtonDisabled(false);
      setLoading(false);
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    fetchActivity(0);
  }, []);
  const getActionContent = action => {
    switch (action.type) {
      case 'shared-project':
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
          defaultMessage: "{user} shared project {project}",
          id: "dash.home.whatsHappening.sharedProject",
          values: {
            user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "user#".concat(action.author.id)
            }, action.author.username),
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
            user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "user#".concat(action.author.id)
            }, action.author.username),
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
            user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "user#".concat(action.author.id)
            }, action.author.username),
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

  // eslint-disable-next-line react/jsx-no-literals
  if (loading && actions.length === 0) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, "Loading...");
  // eslint-disable-next-line react/jsx-no-literals
  if (error && actions.length === 0) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, "An error occured: ", error);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.actionsGrid
  }, actions.length > 0 ? actions.map((action, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    key: index,
    className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.actionContent
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_24__["default"]
  // eslint-disable-next-line max-len
  , {
    avatarSrc: "https://api.dashblocks.org/users/avatars/".concat(action.author.profile.avatarId),
    avatarClassName: _interface_css__WEBPACK_IMPORTED_MODULE_45__.actionAvatar,
    className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.actionAvatarContainer,
    frameId: action.author.profile.avatarFrame
  }), getActionContent(action), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.actionDate
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "{date}",
    id: "dash.messages.date",
    values: {
      date: (action.date ? new Date(action.date) : null) ? relativeTimeSupported() ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
        title: // eslint-disable-next-line react/prop-types, max-len
        "".concat(intl.formatDate(new Date(action.date)), ", ").concat(intl.formatTime(new Date(action.date)))
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedRelative, {
        value: action.date
      })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedDate, {
        value: new Date(action.date)
      }) : '?'
    }
  })))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Follow someone to see their recent actions here",
    id: "dash.home.whatsHappening.noActions"
  }), hasMore && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_37__["default"], {
    className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.loadMoreButton,
    disabled: loadMoreButtonDisabled
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => {
      const newOffset = offset + limit;
      setOffset(newOffset);
      fetchActivity(newOffset);
    }
  }, loadMoreButtonDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_36__["default"], {
    className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
    defaultMessage: "Load more",
    id: "dash.messages.loadMore"
  })));
};
const WhatsNew = () => {
  const _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState16 = _slicedToArray(_useState15, 2),
    commits = _useState16[0],
    setCommits = _useState16[1];
  const _useState17 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(true),
    _useState18 = _slicedToArray(_useState17, 2),
    loading = _useState18[0],
    setLoading = _useState18[1];
  const _useState19 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(),
    _useState20 = _slicedToArray(_useState19, 2),
    error = _useState20[0],
    setError = _useState20[1];
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    fetch('https://api.github.com/repos/DashBlocks/dashblocks.github.io/commits').then(response => response.json()).then(data => {
      setCommits(data.slice(0, 10));
      setLoading(false);
    }).catch(err => {
      setError(err);
      setLoading(false);
    });
  }, []);

  // eslint-disable-next-line react/jsx-no-literals
  if (loading) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, "Loading...");
  // eslint-disable-next-line react/jsx-no-literals
  if (error) return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, "An error occured");
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.commitsContainer
  }, commits.map(commit => {
    const createdDate = new Date(commit.commit.committer.date);
    const matchedMsg = commit.commit.message.match(/^(\[(\d+(\.\d+)*)\])?(.*)$/);
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
      key: commit.sha,
      href: commit.html_url,
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.commitLink,
      target: "_blank",
      rel: "noopener noreferrer"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.commitItem
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.commitMessage
    }, matchedMsg[2] && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.commitVersion
    }, "v".concat(matchedMsg[2])), matchedMsg[4]), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, relativeTimeSupported() && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedRelative, {
      value: createdDate
    }), ' ('), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedDate, {
      value: createdDate
    }), ', ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedTime, {
      value: createdDate
    }), relativeTimeSupported() && ')')));
  }));
};
class Interface extends react__WEBPACK_IMPORTED_MODULE_2__.PureComponent {
  constructor(props) {
    super(props);
    this.handleUpdateProjectTitle = this.handleUpdateProjectTitle.bind(this);
    this.handleChangeProjectDescription = this.handleChangeProjectDescription.bind(this);
    this.state = {
      activeTabIndex: 0,
      parentProjectMetadata: null,
      projectStats: null,
      projectForks: [],
      projectStudios: [],
      featuredStudios: [],
      featuredProjects: [],
      latestProjects: [],
      descriptionOverride: null,
      descriptionSaving: false
    };
  }
  componentDidMount() {
    this.fetchProject();
    this.fetchProjectRelatedContent();
  }
  componentDidUpdate(prevProps) {
    if (prevProps.isLoading && !this.props.isLoading) {
      (0,_load_service_worker__WEBPACK_IMPORTED_MODULE_28__.loadServiceWorker)();
    }
    if (prevProps.projectId !== this.props.projectId) {
      this.fetchProject();
    }
    if (prevProps.projectId !== this.props.projectId || prevProps.isPlayerOnly !== this.props.isPlayerOnly) {
      this.fetchProjectRelatedContent();
    }
  }
  handleUpdateProjectTitle(title, isDefault) {
    if (isDefault || !title) {
      document.title = "".concat(_lib_brand_js__WEBPACK_IMPORTED_MODULE_31__.APP_NAME, " - ").concat(this.props.intl.formatMessage(messages.defaultTitle));
    } else {
      document.title = "".concat(title, " - ").concat(_lib_brand_js__WEBPACK_IMPORTED_MODULE_31__.APP_NAME);
    }
  }
  async fetchProject() {
    const projectId = this.props.projectId;
    this.setState({
      parentProjectMetadata: null,
      projectStats: null
    });
    if (!projectId || projectId === '0' || projectId.startsWith('s')) return;
    try {
      let response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__.requestDashApi)("/projects/".concat(projectId));
      // eslint-disable-next-line prefer-const
      let data = await response.json();
      if (!data || !data.ok) {
        throw new Error((data === null || data === void 0 ? void 0 : data.error) || 'Project metadata fetch failed');
      }
      const project = data.project;
      let parentProjectMetadata = null;
      if (project.parentId) {
        response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__.requestDashApi)("/projects/".concat(project.parentId));
        const parentData = await response.json();
        if (!parentData || !parentData.ok) {
          throw new Error((data === null || data === void 0 ? void 0 : data.error) || 'Parent project metadata fetch failed');
        }
        parentProjectMetadata = parentData.project;
      }
      if (this.props.projectId !== projectId) return;
      this.setState({
        parentProjectMetadata,
        projectStats: project.stats
      });
    } catch (error) {
      console.error(error);
    }
  }
  async fetchProjectRelatedContent() {
    const projectId = this.props.projectId;
    if (!this.props.isPlayerOnly) {
      this.setState({
        projectForks: [],
        projectStudios: [],
        featuredStudios: [],
        featuredProjects: [],
        latestProjects: []
      });
      return;
    }
    const hasProject = projectId && projectId !== '0' && !projectId.startsWith('s');
    this.setState({
      projectForks: [],
      projectStudios: [],
      featuredStudios: [],
      featuredProjects: [],
      latestProjects: []
    });
    try {
      const _await$Promise$all = await Promise.all([(0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__.requestDashApi)('/featured/studios?limit=20&offset=0'), (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__.requestDashApi)('/featured/projects?limit=20&offset=0'), (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__.requestDashApi)('/projects/latest')]),
        _await$Promise$all2 = _slicedToArray(_await$Promise$all, 3),
        featuredStudiosResponse = _await$Promise$all2[0],
        featuredProjectsResponse = _await$Promise$all2[1],
        latestProjectsResponse = _await$Promise$all2[2];
      const _await$Promise$all3 = await Promise.all([featuredStudiosResponse.json(), featuredProjectsResponse.json(), latestProjectsResponse.json()]),
        _await$Promise$all4 = _slicedToArray(_await$Promise$all3, 3),
        featuredStudiosData = _await$Promise$all4[0],
        featuredProjectsData = _await$Promise$all4[1],
        latestProjectsData = _await$Promise$all4[2];
      if (this.props.projectId !== projectId || !this.props.isPlayerOnly) return;
      this.setState({
        featuredStudios: featuredStudiosData !== null && featuredStudiosData !== void 0 && featuredStudiosData.ok && Array.isArray(featuredStudiosData.studios) ? featuredStudiosData.studios : [],
        featuredProjects: featuredProjectsData !== null && featuredProjectsData !== void 0 && featuredProjectsData.ok && Array.isArray(featuredProjectsData.projects) ? featuredProjectsData.projects : [],
        latestProjects: latestProjectsData !== null && latestProjectsData !== void 0 && latestProjectsData.ok && Array.isArray(latestProjectsData.projects) ? latestProjectsData.projects : []
      });
    } catch (error) {
      if (this.props.projectId === projectId && this.props.isPlayerOnly) {
        this.setState({
          featuredStudios: [],
          featuredProjects: [],
          latestProjects: []
        });
      }
    }
    if (!hasProject || this.props.projectId !== projectId || !this.props.isPlayerOnly) return;
    try {
      const _await$Promise$all5 = await Promise.all([(0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__.requestDashApi)("/projects/".concat(projectId, "/forks?limit=20&offset=0")), (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__.requestDashApi)("/projects/".concat(projectId, "/studios?limit=20&offset=0"))]),
        _await$Promise$all6 = _slicedToArray(_await$Promise$all5, 2),
        forksResponse = _await$Promise$all6[0],
        studiosResponse = _await$Promise$all6[1];
      const _await$Promise$all7 = await Promise.all([forksResponse.json(), studiosResponse.json()]),
        _await$Promise$all8 = _slicedToArray(_await$Promise$all7, 2),
        forksData = _await$Promise$all8[0],
        studiosData = _await$Promise$all8[1];
      if (this.props.projectId !== projectId || !this.props.isPlayerOnly) return;
      this.setState({
        projectForks: forksData !== null && forksData !== void 0 && forksData.ok && Array.isArray(forksData.forks) ? forksData.forks : [],
        projectStudios: studiosData !== null && studiosData !== void 0 && studiosData.ok && Array.isArray(studiosData.studios) ? studiosData.studios : []
      });
    } catch (error) {
      if (this.props.projectId === projectId) {
        this.setState({
          projectForks: [],
          projectStudios: []
        });
      }
    }
  }
  async handleChangeProjectDescription(text) {
    if (typeof text !== 'string') return;
    const projectId = this.props.projectId;
    if (!projectId || projectId === '0' || projectId.startsWith('s')) return;
    const prevText = this.state.descriptionOverride ? this.state.descriptionOverride : this.props.description.instructions || '';
    this.setState({
      descriptionOverride: text,
      descriptionSaving: true
    });
    try {
      const res = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_35__.requestDashApi)("/projects/".concat(projectId), {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          description: text
        }),
        credentials: 'include'
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to update project description');
      }
    } catch (error) {
      this.setState({
        descriptionOverride: prevText
      });
      alert(error.message || error); // eslint-disable-line no-alert
    } finally {
      this.setState({
        descriptionSaving: false
      });
    }
  }
  onActivateTab(tab) {
    this.setState({
      activeTabIndex: tab
    });
  }
  render() {
    var _this$state$projectSt, _this$state$projectSt2;
    if (isInvalidEmbed) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_tw_invalid_embed_invalid_embed_jsx__WEBPACK_IMPORTED_MODULE_30__["default"], null);
    }
    const _this$props = this.props,
      intl = _this$props.intl,
      session = _this$props.session,
      authorId = _this$props.authorId,
      hasCloudVariables = _this$props.hasCloudVariables,
      description = _this$props.description,
      isFullScreen = _this$props.isFullScreen,
      isLoading = _this$props.isLoading,
      isPlayerOnly = _this$props.isPlayerOnly,
      isRtl = _this$props.isRtl,
      projectId = _this$props.projectId,
      props = _objectWithoutProperties(_this$props, _excluded);
    const isHomepage = isPlayerOnly && !isFullScreen;
    const isEditor = !isPlayerOnly;
    const hasProject = projectId && projectId !== '0' && !projectId.startsWith('s');
    const homepageStageWidth = Math.max(480, props.customStageSize.width) + 2;
    const descriptionText = this.state.descriptionOverride ? this.state.descriptionOverride : description.instructions || '';
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_interface_css__WEBPACK_IMPORTED_MODULE_45__.container, {
        [_interface_css__WEBPACK_IMPORTED_MODULE_45__.playerOnly]: isHomepage,
        [_interface_css__WEBPACK_IMPORTED_MODULE_45__.editor]: isEditor
      }),
      dir: isRtl ? 'rtl' : 'ltr'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(RenderLoader, null), isHomepage ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(WrappedMenuBar, {
      canChangeLanguage: true,
      canManageFiles: true,
      canChangeTheme: true,
      enableSeeInside: true,
      onClickAddonSettings: handleClickAddonSettings
    }) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.center
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.wrapperRegulator,
      style: isHomepage ? {
        width: "".concat(homepageStageWidth, "px")
      } : null
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_render_gui_jsx__WEBPACK_IMPORTED_MODULE_15__["default"], _extends({
      onClickAddonSettings: handleClickAddonSettings,
      onUpdateProjectTitle: this.handleUpdateProjectTitle,
      backpackVisible: true,
      backpackHost: "_local_"
    }, props)), isHomepage && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_stage_footer_stage_footer_jsx__WEBPACK_IMPORTED_MODULE_22__["default"], {
      projectId: projectId
    })), isHomepage && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedContainer,
      style: {
        width: "calc(".concat(homepageStageWidth, "px + 480px + 1rem + 0.125rem + 0.5rem)")
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_interface_css__WEBPACK_IMPORTED_MODULE_45__.section, _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedSection),
      hidden: !hasProject || this.state.projectForks.length === 0
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedHeader
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Forks ({count})"
      // eslint-disable-next-line max-len
      ,

      id: "dash.home.project.forks",
      values: {
        count: ((_this$state$projectSt = this.state.projectStats) === null || _this$state$projectSt === void 0 ? void 0 : _this$state$projectSt.forks) || 0
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
      href: "./search?q=forksof%3A".concat(projectId),
      target: "_blank",
      rel: "noopener noreferrer",
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedViewAll
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "View all",
      id: "dash.user.viewAll"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedGrid
    }, this.state.projectForks.length > 0 ? this.state.projectForks.map(project => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      key: project.id,
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedCard,
      title: intl.formatMessage(messages.hoverText, {
        author: project.author.username,
        title: project.name
      })
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => window.open("./#".concat(project.id), '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedThumbWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
      draggable: false,
      src: "https://api.dashblocks.org/projects/thumbnails/".concat(project.thumbnailId || 1),
      alt: project.id
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedInfo
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, project.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "by {author}"
      // eslint-disable-next-line max-len
      ,

      id: "tw.studioview.authorAttribution",
      values: {
        author: project.author.username
      }
    }))))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "This project has no forks",
      id: "dash.home.project.forks.placeholder"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_interface_css__WEBPACK_IMPORTED_MODULE_45__.section, _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedSection),
      hidden: !hasProject || this.state.projectStudios.length === 0
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedHeader
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Studios ({count})"
      // eslint-disable-next-line max-len
      ,

      id: "dash.home.project.studios",
      values: {
        count: ((_this$state$projectSt2 = this.state.projectStats) === null || _this$state$projectSt2 === void 0 ? void 0 : _this$state$projectSt2.studios) || 0
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
      href: "./search?q=studiosof%3A".concat(projectId, "&type=studios"),
      target: "_blank",
      rel: "noopener noreferrer",
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedViewAll
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "View all",
      id: "dash.user.viewAll"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedGrid
    }, this.state.projectStudios.length > 0 ? this.state.projectStudios.map(studio => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      key: studio.id,
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedStudioCard,
      title: intl.formatMessage(messages.hoverText, {
        author: studio.owner.username,
        title: studio.name
      })
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => window.open("./studio#".concat(studio.id), '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedStudioThumbWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
      draggable: false
      // eslint-disable-next-line max-len
      ,
      src: "https://api.dashblocks.org/studios/thumbnails/".concat(studio.thumbnailId || 1),
      alt: studio.id
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedInfo
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, studio.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "by {author}"
      // eslint-disable-next-line max-len
      ,

      id: "tw.studioview.authorAttribution",
      values: {
        author: studio.owner.username
      }
    }))))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "This project is not in any studios"
      // eslint-disable-next-line max-len
      ,

      id: "dash.home.project.studios.placeholder"
    }))), hasProject && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_comments_comments_jsx__WEBPACK_IMPORTED_MODULE_23__["default"], {
      key: projectId,
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_interface_css__WEBPACK_IMPORTED_MODULE_45__.section, _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedSection),
      headerClassName: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedHeader,
      scope: "projects",
      targetId: String(projectId),
      session: session
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_interface_css__WEBPACK_IMPORTED_MODULE_45__.section, _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedSection)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedHeader
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Featured Projects",
      id: "dash.home.featuredProjects"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
      href: "./search?q=featured%3A",
      target: "_blank",
      rel: "noopener noreferrer",
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedViewAll
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "View all",
      id: "dash.user.viewAll"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedGrid
    }, this.state.featuredProjects.length > 0 ? this.state.featuredProjects.map(project => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      key: project.id,
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedCard,
      title: intl.formatMessage(messages.hoverText, {
        author: project.author.username,
        title: project.name
      })
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => window.open("./#".concat(project.id), '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedThumbWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
      draggable: false,
      src: "https://api.dashblocks.org/projects/thumbnails/".concat(project.thumbnailId || 1),
      alt: project.id
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedInfo
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, project.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "by {author}",
      id: "tw.studioview.authorAttribution",
      values: {
        author: project.author.username
      }
    }))))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "There are no featured projects",
      id: "dash.featuredProjects.placeholder"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_interface_css__WEBPACK_IMPORTED_MODULE_45__.section, _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedSection)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedHeader
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Featured Studios",
      id: "dash.home.featuredStudios"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
      href: "./search?q=featured%3A&type=studios",
      target: "_blank",
      rel: "noopener noreferrer",
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedViewAll
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "View all",
      id: "dash.user.viewAll"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedGrid
    }, this.state.featuredStudios.length > 0 ? this.state.featuredStudios.map(studio => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      key: studio.id,
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedStudioCard,
      title: intl.formatMessage(messages.hoverText, {
        author: studio.owner.username,
        title: studio.name
      })
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => window.open("./studio#".concat(studio.id), '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedStudioThumbWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
      draggable: false,
      src: "https://api.dashblocks.org/studios/thumbnails/".concat(studio.thumbnailId || 1),
      alt: studio.id
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedInfo
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, studio.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "by {author}",
      id: "tw.studioview.authorAttribution",
      values: {
        author: studio.owner.username
      }
    }))))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "There are no featured studios",
      id: "dash.featuredStudios.placeholder"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_interface_css__WEBPACK_IMPORTED_MODULE_45__.section, _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedSection)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedHeader
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Latest Projects",
      id: "dash.home.latestProjects"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedGrid
    }, this.state.latestProjects.length > 0 ? this.state.latestProjects.map(project => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      key: project.id,
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedCard,
      title: intl.formatMessage(messages.hoverText, {
        author: project.author.username,
        title: project.name
      })
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => window.open("./#".concat(project.id), '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedThumbWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
      draggable: false,
      src: "https://api.dashblocks.org/projects/thumbnails/".concat(project.thumbnailId || 1),
      alt: project.id
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectRelatedInfo
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h4", null, project.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "by {author}",
      id: "tw.studioview.authorAttribution",
      values: {
        author: project.author.username
      }
    }))))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "There are no latest projects",
      id: "dash.latestProjects.placeholder"
    })))), isHomepage ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, (0,_components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_47__.isNewYearMode)() && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_47__.NewYearMode, null), (0,_lib_tw_environment_support_prober__WEBPACK_IMPORTED_MODULE_26__.isBrowserSupported)() ? null : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_browser_modal_browser_modal_jsx__WEBPACK_IMPORTED_MODULE_20__["default"], {
      isRtl: isRtl
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.mainSection
    }, this.state.parentProjectMetadata ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_interface_css__WEBPACK_IMPORTED_MODULE_45__.section, _interface_css__WEBPACK_IMPORTED_MODULE_45__.projectCredit)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_24__["default"]
    // eslint-disable-next-line max-len
    , {
      avatarSrc: "https://api.dashblocks.org/users/avatars/".concat(this.state.parentProjectMetadata.author.profile.avatarId),
      avatarClassName: _interface_css__WEBPACK_IMPORTED_MODULE_45__.actionAvatar,
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.actionAvatarContainer,
      frameId: this.state.parentProjectMetadata.author.profile.avatarFrame
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Thanks to {user} for the original project {project}.",
      id: "dash.home.project.credits",
      values: {
        user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
          href: "user#".concat(this.state.parentProjectMetadata.author.id)
        }, this.state.parentProjectMetadata.author.username),
        project: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
          href: "/#".concat(this.state.parentProjectMetadata.id)
        }, this.state.parentProjectMetadata.name)
      }
    })) : null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.section
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_tw_project_input_project_input_jsx__WEBPACK_IMPORTED_MODULE_17__["default"], null)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.Tabs, {
      forceRenderTabPanel: true,
      className: tabClassNames.tabs,
      selectedIndex: this.state.activeTabIndex,
      selectedTabClassName: tabClassNames.tabSelected,
      selectedTabPanelClassName: tabClassNames.tabPanelSelected
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onSelect: this.onActivateTab.bind(this)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.TabList, {
      className: tabClassNames.tabList
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.Tab, {
      className: tabClassNames.tab
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_lib_tw_recolor_render_jsx__WEBPACK_IMPORTED_MODULE_34__["default"], {
      draggable: false,
      src: _lib_tw_recolor_build_icons_icon_about_svg__WEBPACK_IMPORTED_MODULE_40__["default"]
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "About {APP_NAME}",
      id: "dash.home.tab.about",
      values: {
        APP_NAME: _lib_brand_js__WEBPACK_IMPORTED_MODULE_31__.APP_NAME
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.Tab, {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(tabClassNames.tab, {
        [tabClassNames.tabDisabled]: !(session !== null && session !== void 0 && session.id)
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_lib_tw_recolor_render_jsx__WEBPACK_IMPORTED_MODULE_34__["default"], {
      draggable: false,
      src: _lib_tw_recolor_build_icons_icon_whatsnew_svg__WEBPACK_IMPORTED_MODULE_44__["default"] /* TODO: Make other icon? */
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "What's happening?",
      id: "dash.home.tab.whatsHappening"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.Tab, {
      className: tabClassNames.tab
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_lib_tw_recolor_render_jsx__WEBPACK_IMPORTED_MODULE_34__["default"], {
      draggable: false,
      src: _lib_tw_recolor_build_icons_icon_whatsnew_svg__WEBPACK_IMPORTED_MODULE_44__["default"]
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "What's new?",
      id: "dash.home.tab.whatsNew"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.Tab, {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(tabClassNames.tab, {
        [tabClassNames.tabDisabled]: !(description.isDashProject ? false : description.instructions === 'unshared' || description.credits === 'unshared')
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_lib_tw_recolor_render_jsx__WEBPACK_IMPORTED_MODULE_34__["default"], {
      draggable: false,
      src: _lib_tw_recolor_build_icons_icon_unshared_svg__WEBPACK_IMPORTED_MODULE_41__["default"]
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Unshared project",
      id: "dash.home.tab.unshared"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.Tab, {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(tabClassNames.tab, {
        [tabClassNames.tabDisabled]: !(hasCloudVariables && projectId && projectId !== '0' && !projectId.startsWith('s'))
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_lib_tw_recolor_render_jsx__WEBPACK_IMPORTED_MODULE_34__["default"], {
      draggable: false,
      src: _lib_tw_recolor_build_icons_icon_cloud_svg__WEBPACK_IMPORTED_MODULE_42__["default"]
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Cloud variables",
      id: "dash.home.tab.cloud"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.Tab, {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(tabClassNames.tab, {
        [tabClassNames.tabDisabled]: !((description.instructions || description.credits || (session === null || session === void 0 ? void 0 : session.id) === authorId || ((session === null || session === void 0 ? void 0 : session.role) === 'dashteam' || (session === null || session === void 0 ? void 0 : session.role) === 'dt-moderator') && projectId !== '0') && (description.isDashProject ? true : !(description.instructions === 'unshared' || description.credits === 'unshared')))
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_lib_tw_recolor_render_jsx__WEBPACK_IMPORTED_MODULE_34__["default"], {
      draggable: false,
      src: _lib_tw_recolor_build_icons_icon_description_svg__WEBPACK_IMPORTED_MODULE_43__["default"]
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Description",
      id: "dash.home.tab.description"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.TabPanel, {
      className: tabClassNames.tabPanel
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.section,
      style: {
        overflowY: 'auto',
        maxHeight: '520px'
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage
    // eslint-disable-next-line max-len
    , {
      defaultMessage: "{APP_NAME} is a mod of TurboWarp that adds cool stuff and features for editor. Try it out by clicking on 'See inside' button or by inputting a project ID or URL above or choosing a featured project below.",
      id: "dash.home.description",
      values: {
        APP_NAME: _lib_brand_js__WEBPACK_IMPORTED_MODULE_31__.APP_NAME
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_tw_featured_projects_featured_projects_jsx__WEBPACK_IMPORTED_MODULE_18__["default"], null))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.TabPanel, {
      className: tabClassNames.tabPanel
    }, session && session.id && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.section,
      style: {
        overflowY: 'auto',
        maxHeight: '520px'
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(WhatsHappening, {
      intl: intl
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.TabPanel, {
      className: tabClassNames.tabPanel
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.section,
      style: {
        overflowY: 'auto',
        maxHeight: '520px'
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(WhatsNew, null))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.TabPanel, {
      className: tabClassNames.tabPanel
    }, !description.isDashProject && (description.instructions === 'unshared' || description.credits === 'unshared') && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.section,
      style: {
        overflowY: 'auto',
        maxHeight: '520px'
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_interface_css__WEBPACK_IMPORTED_MODULE_45__.infobox, _interface_css__WEBPACK_IMPORTED_MODULE_45__.unsharedUpdate)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "Unshared projects are no longer visible.",
      id: "tw.unshared2.1"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage, {
      defaultMessage: "For more information, visit: {link}",
      id: "tw.unshared.2",
      values: {
        link: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
          href: "https://dashblocks.org/docs/unshared-projects",
          target: "_blank",
          rel: "noopener noreferrer"
        }, 'https://dashblocks.org/docs/unshared-projects')
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage
    // eslint-disable-next-line max-len
    , {
      defaultMessage: "If the project was shared recently, this message may appear incorrectly for a few minutes.",
      id: "tw.unshared.cache"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_5__.FormattedMessage
    // eslint-disable-next-line max-len
    , {
      defaultMessage: "If this project is actually shared, please report a bug.",
      id: "tw.unshared.bug"
    }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.TabPanel, {
      className: tabClassNames.tabPanel
    }, hasCloudVariables && projectId !== '0' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.section,
      style: {
        overflowY: 'auto',
        maxHeight: '520px'
      }
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_containers_tw_cloud_variable_badge_jsx__WEBPACK_IMPORTED_MODULE_25__["default"], null))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_tabs__WEBPACK_IMPORTED_MODULE_32__.TabPanel, {
      className: tabClassNames.tabPanel
    }, description.instructions || description.credits || (session === null || session === void 0 ? void 0 : session.id) === authorId || ((session === null || session === void 0 ? void 0 : session.role) === 'dashteam' || (session === null || session === void 0 ? void 0 : session.role) === 'dt-moderator') && projectId !== '0' && (description.isDashProject ? true : !(description.instructions === 'unshared' || description.credits === 'unshared')) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.section,
      style: {
        overflowY: 'auto',
        maxHeight: '520px'
      }
    }, (session === null || session === void 0 ? void 0 : session.id) === authorId || (session === null || session === void 0 ? void 0 : session.role) === 'dashteam' || (session === null || session === void 0 ? void 0 : session.role) === 'dt-moderator' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(BufferedInput, {
      className: _interface_css__WEBPACK_IMPORTED_MODULE_45__.descriptionField,
      maxLength: "1000",
      multiline: true,
      placeholder: intl.formatMessage(messages.descriptionInputPlaceholder),
      tabIndex: "0",
      value: descriptionText,
      onSubmit: this.handleChangeProjectDescription,
      disabled: this.state.descriptionSaving
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_tw_description_description_jsx__WEBPACK_IMPORTED_MODULE_19__["default"], {
      instructions: description.instructions,
      credits: description.credits,
      isDashProject: description.isDashProject,
      projectId: projectId
    })) : null)))) : (0,_components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_47__.isNewYearMode)() && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_47__.NewYearMode, null)), isHomepage && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(Footer, null));
  }
}
Interface.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_5__.intlShape,
  session: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object),
  authorId: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
  hasCloudVariables: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  customStageSize: prop_types__WEBPACK_IMPORTED_MODULE_1___default().shape({
    width: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().number),
    height: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().number)
  }),
  description: prop_types__WEBPACK_IMPORTED_MODULE_1___default().shape({
    credits: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
    instructions: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string),
    isDashProject: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool)
  }),
  isFullScreen: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  isLoading: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  isPlayerOnly: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  projectId: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().string)
};
const mapStateToProps = state => ({
  session: state.scratchGui.dash.session,
  authorId: state.scratchGui.tw.author ? state.scratchGui.tw.author.userId : null,
  hasCloudVariables: state.scratchGui.tw.hasCloudVariables,
  customStageSize: state.scratchGui.customStageSize,
  description: state.scratchGui.tw.description,
  isFullScreen: state.scratchGui.mode.isFullScreen,
  isLoading: (0,_reducers_project_state_js__WEBPACK_IMPORTED_MODULE_6__.getIsLoading)(state.scratchGui.projectState.loadingState),
  isPlayerOnly: state.scratchGui.mode.isPlayerOnly,
  isRtl: state.locales.isRtl,
  projectId: state.scratchGui.projectState.projectId
});
const mapDispatchToProps = () => ({});
const ConnectedInterface = (0,react_intl__WEBPACK_IMPORTED_MODULE_5__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_3__.connect)(mapStateToProps, mapDispatchToProps)(Interface));
const WrappedInterface = (0,redux__WEBPACK_IMPORTED_MODULE_4__.compose)(_lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], (0,_lib_error_boundary_hoc_jsx__WEBPACK_IMPORTED_MODULE_8__["default"])('TW Interface'), _lib_tw_project_meta_fetcher_hoc_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], _lib_tw_state_manager_hoc_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], _lib_tw_packager_integration_hoc_jsx__WEBPACK_IMPORTED_MODULE_12__["default"])(ConnectedInterface);
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (WrappedInterface);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-comments/comments.css"
/*!**************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-comments/comments.css ***!
  \**************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   actions: () => (/* binding */ actions),
/* harmony export */   avatar: () => (/* binding */ avatar),
/* harmony export */   "avatar-container": () => (/* binding */ _1),
/* harmony export */   avatarContainer: () => (/* binding */ avatarContainer),
/* harmony export */   body: () => (/* binding */ body),
/* harmony export */   bubble: () => (/* binding */ bubble),
/* harmony export */   button: () => (/* binding */ button),
/* harmony export */   comment: () => (/* binding */ comment),
/* harmony export */   "comment-actions": () => (/* binding */ _3),
/* harmony export */   commentActions: () => (/* binding */ commentActions),
/* harmony export */   compose: () => (/* binding */ compose),
/* harmony export */   content: () => (/* binding */ content),
/* harmony export */   counter: () => (/* binding */ counter),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "delete-button": () => (/* binding */ _4),
/* harmony export */   "delete-icon": () => (/* binding */ _5),
/* harmony export */   deleteButton: () => (/* binding */ deleteButton),
/* harmony export */   deleteIcon: () => (/* binding */ deleteIcon),
/* harmony export */   input: () => (/* binding */ input),
/* harmony export */   list: () => (/* binding */ list),
/* harmony export */   metadata: () => (/* binding */ metadata),
/* harmony export */   replies: () => (/* binding */ replies),
/* harmony export */   "reply-button": () => (/* binding */ _6),
/* harmony export */   "reply-label": () => (/* binding */ _7),
/* harmony export */   replyButton: () => (/* binding */ replyButton),
/* harmony export */   replyLabel: () => (/* binding */ replyLabel),
/* harmony export */   "secondary-button": () => (/* binding */ _2),
/* harmony export */   secondaryButton: () => (/* binding */ secondaryButton)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);
// Imports



var ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ../delete-button/icon--delete.svg */ "./src/components/delete-button/icon--delete.svg?879e"), __webpack_require__.b);
var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
var ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* overridden by src/lib/themes/guiHelpers.js */

/* make sure to keep these in sync with other constants,
e.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */

/* layout contants from \`layout-constants.js\` */

.comments_content_nrpnl {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    padding: 0.5rem;
}

.comments_metadata_ov0ZF,
.comments_actions_OFCZK {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.comments_compose_hPme1,
.comments_list_wRH73 {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--text-primary);
}

.comments_compose_hPme1,
.comments_comment_G7vkz {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1.5rem;
}

.comments_avatar-container_HOEt7 {
    width: 3rem;
    height: 3rem;
    flex: 0 0 3rem;
}

.comments_avatar_GeUVF {
    box-sizing: border-box;
    border: 1px solid var(--ui-black-transparent);
    border-radius: 4px;
    object-fit: cover;
}

.comments_body_TkxeC {
    flex: 1;
    min-width: 0;
}

.comments_input_ZfZgn {
    box-sizing: border-box;
    display: block;
    width: 100%;
    min-height: 5rem;
    padding: 0.75rem;
    border: 2px solid var(--ui-black-transparent);
    border-radius: 5px;
    resize: vertical;
    background: var(--input-background);
    color: var(--text-primary);
    font: inherit;
}

.comments_input_ZfZgn:focus {
    outline: none;
    border-color: var(--looks-secondary);
}

.comments_actions_OFCZK {
    margin-top: 0.4rem;
}

.comments_button_x1QJL,
.comments_secondary-button_l5cgD {
    cursor: pointer;
    border: 1px solid transparent;
    border-radius: 0.25rem;
    padding: 0.6rem 1rem;
    background: var(--looks-secondary);
    color: white;
    font: inherit;
    font-weight: bold;
}

.comments_secondary-button_l5cgD {
    border-color: var(--ui-black-transparent);
    background: var(--ui-tertiary);
    color: var(--text-primary);
}

.comments_button_x1QJL:disabled,
.comments_secondary-button_l5cgD:disabled,
.comments_input_ZfZgn:disabled {
    cursor: default;
    opacity: 0.55;
}

.comments_button_x1QJL:focus-visible,
.comments_secondary-button_l5cgD:focus-visible {
    outline: 2px solid var(--looks-secondary);
    outline-offset: 2px;
}

.comments_counter_tj80N {
    -webkit-margin-start: auto;
            margin-inline-start: auto;
    font-size: 0.75rem;
}

.comments_list_wRH73 {
    list-style: none;
    padding: 0;
    margin: 1.5rem 0 0;
}

.comments_metadata_ov0ZF {
    margin-bottom: 0.5rem;
}

.comments_metadata_ov0ZF a {
    color: var(--link-color);
    font-weight: bold;
    text-decoration: none;
}

.comments_metadata_ov0ZF a:hover {
    text-decoration: underline;
}

.comments_metadata_ov0ZF time {
    font-size: 0.75rem;
}

.comments_bubble_EoxhN {
    position: relative;
    border: 1px solid var(--ui-black-transparent);
    border-radius: 0 0.5rem 0.5rem 0.5rem;
    padding: 0.75rem;
    background: var(--ui-white);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    unicode-bidi: plaintext;
}

.comments_bubble_EoxhN::before {
    position: absolute;
    top: -1px;
    left: -11px;
    width: 10px;
    height: 8px;
    border: 1px solid var(--ui-black-transparent);
    border-right: 0;
    border-radius: 0 0 0 8px;
    background: var(--ui-white);
    content: "";
}

[dir="rtl"] .comments_comment_G7vkz .comments_bubble_EoxhN {
    border-radius: 0.5rem 0 0.5rem 0.5rem;
}

[dir="rtl"] .comments_comment_G7vkz .comments_bubble_EoxhN::before {
    left: auto;
    right: -11px;
    border-right: 1px solid var(--ui-black-transparent);
    border-left: 0;
    border-radius: 0 0 8px 0;
}

@media (max-width: 480px) {
    .comments_avatar-container_HOEt7 {
        width: 2rem;
        height: 2rem;
        flex-basis: 2rem;
    }
}

.comments_comment-actions_pBC43 {
    -webkit-margin-start: auto;
            margin-inline-start: auto;
    opacity: 0;
    pointer-events: none;
}

.comments_comment_G7vkz:hover .comments_comment-actions_pBC43,
.comments_comment_G7vkz:focus-within .comments_comment-actions_pBC43,
.comments_comment_G7vkz[data-deleting="true"] .comments_comment-actions_pBC43 {
    opacity: 1;
    pointer-events: auto;
}

.comments_delete-button_sJmuv {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.25rem;
    border: 0;
    border-radius: 0.25rem;
    background: transparent;
    color: var(--text-primary);
    font: inherit;
    font-size: 0.75rem;
    cursor: pointer;
    opacity: 0.65;
}

.comments_delete-button_sJmuv:hover,
.comments_delete-button_sJmuv:focus-visible {
    opacity: 1;
}

.comments_delete-button_sJmuv:focus-visible {
    outline: 2px solid var(--looks-secondary);
    outline-offset: 2px;
}

.comments_delete-button_sJmuv:disabled {
    cursor: default;
    opacity: 0.5;
}

.comments_delete-icon_HI_CZ {
    width: 1rem;
    height: 1rem;
    background-color: currentColor;
    mask: url(${___CSS_LOADER_URL_REPLACEMENT_0___}) center / contain no-repeat;
    -webkit-mask: url(${___CSS_LOADER_URL_REPLACEMENT_0___}) center / contain no-repeat;
}

@media (hover: none), (pointer: coarse) {
    .comments_comment-actions_pBC43 {
        opacity: 1;
        pointer-events: auto;
    }
}

.comments_replies_V_0hF {
    list-style: none;
    padding: 0;
    -webkit-margin-start: clamp(1rem, 6vw, 4rem);
            margin-inline-start: clamp(1rem, 6vw, 4rem);
}

.comments_reply-button_Ndqve {
    margin-top: 0.4rem;
    padding: 0.25rem 0;
    background: transparent;
    border: 0;
    color: var(--link-color);
    font: inherit;
    font-weight: bold;
    cursor: pointer;
}

.comments_reply-button_Ndqve:focus-visible {
    outline: 2px solid var(--looks-secondary);
}

.comments_reply-label_dsmw0 {
    font-size: 0.875rem;
    margin-bottom: 0.5rem;
}

.comments_list_wRH73 > li > .comments_compose_hPme1 {
    -webkit-margin-start: clamp(1rem, 6vw, 4rem);
            margin-inline-start: clamp(1rem, 6vw, 4rem);
}
`, "",{"version":3,"sources":["webpack://./src/components/dash-comments/comments.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;sDACsD;;AAEtD,+CAA+C;;AAE/C;IACI,sBAAsB;IACtB,WAAW;IACX,YAAY;IACZ,eAAe;AACnB;;AAEA;;IAEI,aAAa;IACb,mBAAmB;IACnB,eAAe;IACf,WAAW;AACf;;AAEA;;IAEI,2DAA2D;IAC3D,mBAAmB;IACnB,gBAAgB;IAChB,0BAA0B;AAC9B;;AAEA;;IAEI,aAAa;IACb,uBAAuB;IACvB,SAAS;IACT,qBAAqB;AACzB;;AAEA;IACI,WAAW;IACX,YAAY;IACZ,cAAc;AAClB;;AAEA;IACI,sBAAsB;IACtB,6CAA6C;IAC7C,kBAAkB;IAClB,iBAAiB;AACrB;;AAEA;IACI,OAAO;IACP,YAAY;AAChB;;AAEA;IACI,sBAAsB;IACtB,cAAc;IACd,WAAW;IACX,gBAAgB;IAChB,gBAAgB;IAChB,6CAA6C;IAC7C,kBAAkB;IAClB,gBAAgB;IAChB,mCAAmC;IACnC,0BAA0B;IAC1B,aAAa;AACjB;;AAEA;IACI,aAAa;IACb,oCAAoC;AACxC;;AAEA;IACI,kBAAkB;AACtB;;AAEA;;IAEI,eAAe;IACf,6BAA6B;IAC7B,sBAAsB;IACtB,oBAAoB;IACpB,kCAAkC;IAClC,YAAY;IACZ,aAAa;IACb,iBAAiB;AACrB;;AAEA;IACI,yCAAyC;IACzC,8BAA8B;IAC9B,0BAA0B;AAC9B;;AAEA;;;IAGI,eAAe;IACf,aAAa;AACjB;;AAEA;;IAEI,yCAAyC;IACzC,mBAAmB;AACvB;;AAEA;IACI,0BAA0B;YAClB,yBAAyB;IACjC,kBAAkB;AACtB;;AAEA;IACI,gBAAgB;IAChB,UAAU;IACV,kBAAkB;AACtB;;AAEA;IACI,qBAAqB;AACzB;;AAEA;IACI,wBAAwB;IACxB,iBAAiB;IACjB,qBAAqB;AACzB;;AAEA;IACI,0BAA0B;AAC9B;;AAEA;IACI,kBAAkB;AACtB;;AAEA;IACI,kBAAkB;IAClB,6CAA6C;IAC7C,qCAAqC;IACrC,gBAAgB;IAChB,2BAA2B;IAC3B,qBAAqB;IACrB,uBAAuB;IACvB,uBAAuB;AAC3B;;AAEA;IACI,kBAAkB;IAClB,SAAS;IACT,WAAW;IACX,WAAW;IACX,WAAW;IACX,6CAA6C;IAC7C,eAAe;IACf,wBAAwB;IACxB,2BAA2B;IAC3B,WAAW;AACf;;AAEA;IACI,qCAAqC;AACzC;;AAEA;IACI,UAAU;IACV,YAAY;IACZ,mDAAmD;IACnD,cAAc;IACd,wBAAwB;AAC5B;;AAEA;IACI;QACI,WAAW;QACX,YAAY;QACZ,gBAAgB;IACpB;AACJ;;AAEA;IACI,0BAA0B;YAClB,yBAAyB;IACjC,UAAU;IACV,oBAAoB;AACxB;;AAEA;;;IAGI,UAAU;IACV,oBAAoB;AACxB;;AAEA;IACI,oBAAoB;IACpB,mBAAmB;IACnB,YAAY;IACZ,gBAAgB;IAChB,SAAS;IACT,sBAAsB;IACtB,uBAAuB;IACvB,0BAA0B;IAC1B,aAAa;IACb,kBAAkB;IAClB,eAAe;IACf,aAAa;AACjB;;AAEA;;IAEI,UAAU;AACd;;AAEA;IACI,yCAAyC;IACzC,mBAAmB;AACvB;;AAEA;IACI,eAAe;IACf,YAAY;AAChB;;AAEA;IACI,WAAW;IACX,YAAY;IACZ,8BAA8B;IAC9B,wEAAyE;IACzE,gFAAiF;AACrF;;AAEA;IACI;QACI,UAAU;QACV,oBAAoB;IACxB;AACJ;;AAEA;IACI,gBAAgB;IAChB,UAAU;IACV,4CAA4C;YACpC,2CAA2C;AACvD;;AAEA;IACI,kBAAkB;IAClB,kBAAkB;IAClB,uBAAuB;IACvB,SAAS;IACT,wBAAwB;IACxB,aAAa;IACb,iBAAiB;IACjB,eAAe;AACnB;;AAEA;IACI,yCAAyC;AAC7C;;AAEA;IACI,mBAAmB;IACnB,qBAAqB;AACzB;;AAEA;IACI,4CAA4C;YACpC,2CAA2C;AACvD","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n.content {\n    box-sizing: border-box;\n    width: 100%;\n    min-width: 0;\n    padding: 0.5rem;\n}\n\n.metadata,\n.actions {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 0.5rem;\n}\n\n.compose,\n.list {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    font-size: 0.875rem;\n    line-height: 1.5;\n    color: var(--text-primary);\n}\n\n.compose,\n.comment {\n    display: flex;\n    align-items: flex-start;\n    gap: 1rem;\n    margin-bottom: 1.5rem;\n}\n\n.avatar-container {\n    width: 3rem;\n    height: 3rem;\n    flex: 0 0 3rem;\n}\n\n.avatar {\n    box-sizing: border-box;\n    border: 1px solid var(--ui-black-transparent);\n    border-radius: 4px;\n    object-fit: cover;\n}\n\n.body {\n    flex: 1;\n    min-width: 0;\n}\n\n.input {\n    box-sizing: border-box;\n    display: block;\n    width: 100%;\n    min-height: 5rem;\n    padding: 0.75rem;\n    border: 2px solid var(--ui-black-transparent);\n    border-radius: 5px;\n    resize: vertical;\n    background: var(--input-background);\n    color: var(--text-primary);\n    font: inherit;\n}\n\n.input:focus {\n    outline: none;\n    border-color: var(--looks-secondary);\n}\n\n.actions {\n    margin-top: 0.4rem;\n}\n\n.button,\n.secondary-button {\n    cursor: pointer;\n    border: 1px solid transparent;\n    border-radius: 0.25rem;\n    padding: 0.6rem 1rem;\n    background: var(--looks-secondary);\n    color: white;\n    font: inherit;\n    font-weight: bold;\n}\n\n.secondary-button {\n    border-color: var(--ui-black-transparent);\n    background: var(--ui-tertiary);\n    color: var(--text-primary);\n}\n\n.button:disabled,\n.secondary-button:disabled,\n.input:disabled {\n    cursor: default;\n    opacity: 0.55;\n}\n\n.button:focus-visible,\n.secondary-button:focus-visible {\n    outline: 2px solid var(--looks-secondary);\n    outline-offset: 2px;\n}\n\n.counter {\n    -webkit-margin-start: auto;\n            margin-inline-start: auto;\n    font-size: 0.75rem;\n}\n\n.list {\n    list-style: none;\n    padding: 0;\n    margin: 1.5rem 0 0;\n}\n\n.metadata {\n    margin-bottom: 0.5rem;\n}\n\n.metadata a {\n    color: var(--link-color);\n    font-weight: bold;\n    text-decoration: none;\n}\n\n.metadata a:hover {\n    text-decoration: underline;\n}\n\n.metadata time {\n    font-size: 0.75rem;\n}\n\n.bubble {\n    position: relative;\n    border: 1px solid var(--ui-black-transparent);\n    border-radius: 0 0.5rem 0.5rem 0.5rem;\n    padding: 0.75rem;\n    background: var(--ui-white);\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n    unicode-bidi: plaintext;\n}\n\n.bubble::before {\n    position: absolute;\n    top: -1px;\n    left: -11px;\n    width: 10px;\n    height: 8px;\n    border: 1px solid var(--ui-black-transparent);\n    border-right: 0;\n    border-radius: 0 0 0 8px;\n    background: var(--ui-white);\n    content: \"\";\n}\n\n[dir=\"rtl\"] .comment .bubble {\n    border-radius: 0.5rem 0 0.5rem 0.5rem;\n}\n\n[dir=\"rtl\"] .comment .bubble::before {\n    left: auto;\n    right: -11px;\n    border-right: 1px solid var(--ui-black-transparent);\n    border-left: 0;\n    border-radius: 0 0 8px 0;\n}\n\n@media (max-width: 480px) {\n    .avatar-container {\n        width: 2rem;\n        height: 2rem;\n        flex-basis: 2rem;\n    }\n}\n\n.comment-actions {\n    -webkit-margin-start: auto;\n            margin-inline-start: auto;\n    opacity: 0;\n    pointer-events: none;\n}\n\n.comment:hover .comment-actions,\n.comment:focus-within .comment-actions,\n.comment[data-deleting=\"true\"] .comment-actions {\n    opacity: 1;\n    pointer-events: auto;\n}\n\n.delete-button {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.35rem;\n    padding: 0.25rem;\n    border: 0;\n    border-radius: 0.25rem;\n    background: transparent;\n    color: var(--text-primary);\n    font: inherit;\n    font-size: 0.75rem;\n    cursor: pointer;\n    opacity: 0.65;\n}\n\n.delete-button:hover,\n.delete-button:focus-visible {\n    opacity: 1;\n}\n\n.delete-button:focus-visible {\n    outline: 2px solid var(--looks-secondary);\n    outline-offset: 2px;\n}\n\n.delete-button:disabled {\n    cursor: default;\n    opacity: 0.5;\n}\n\n.delete-icon {\n    width: 1rem;\n    height: 1rem;\n    background-color: currentColor;\n    mask: url(\"../delete-button/icon--delete.svg\") center / contain no-repeat;\n    -webkit-mask: url(\"../delete-button/icon--delete.svg\") center / contain no-repeat;\n}\n\n@media (hover: none), (pointer: coarse) {\n    .comment-actions {\n        opacity: 1;\n        pointer-events: auto;\n    }\n}\n\n.replies {\n    list-style: none;\n    padding: 0;\n    -webkit-margin-start: clamp(1rem, 6vw, 4rem);\n            margin-inline-start: clamp(1rem, 6vw, 4rem);\n}\n\n.reply-button {\n    margin-top: 0.4rem;\n    padding: 0.25rem 0;\n    background: transparent;\n    border: 0;\n    color: var(--link-color);\n    font: inherit;\n    font-weight: bold;\n    cursor: pointer;\n}\n\n.reply-button:focus-visible {\n    outline: 2px solid var(--looks-secondary);\n}\n\n.reply-label {\n    font-size: 0.875rem;\n    margin-bottom: 0.5rem;\n}\n\n.list > li > .compose {\n    -webkit-margin-start: clamp(1rem, 6vw, 4rem);\n            margin-inline-start: clamp(1rem, 6vw, 4rem);\n}\n"],"sourceRoot":""}]);
// Exports
var content = `comments_content_nrpnl`;
var metadata = `comments_metadata_ov0ZF`;
var actions = `comments_actions_OFCZK`;
var compose = `comments_compose_hPme1`;
var list = `comments_list_wRH73`;
var comment = `comments_comment_G7vkz`;
var _1 = `comments_avatar-container_HOEt7`;

var avatarContainer = `comments_avatar-container_HOEt7`;
var avatar = `comments_avatar_GeUVF`;
var body = `comments_body_TkxeC`;
var input = `comments_input_ZfZgn`;
var button = `comments_button_x1QJL`;
var _2 = `comments_secondary-button_l5cgD`;

var secondaryButton = `comments_secondary-button_l5cgD`;
var counter = `comments_counter_tj80N`;
var bubble = `comments_bubble_EoxhN`;
var _3 = `comments_comment-actions_pBC43`;

var commentActions = `comments_comment-actions_pBC43`;
var _4 = `comments_delete-button_sJmuv`;

var deleteButton = `comments_delete-button_sJmuv`;
var _5 = `comments_delete-icon_HI_CZ`;

var deleteIcon = `comments_delete-icon_HI_CZ`;
var replies = `comments_replies_V_0hF`;
var _6 = `comments_reply-button_Ndqve`;

var replyButton = `comments_reply-button_Ndqve`;
var _7 = `comments_reply-label_dsmw0`;

var replyLabel = `comments_reply-label_dsmw0`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-featured-projects/featured-projects.css"
/*!********************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-featured-projects/featured-projects.css ***!
  \********************************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "featured-projects-author": () => (/* binding */ _7),
/* harmony export */   "featured-projects-error": () => (/* binding */ _8),
/* harmony export */   "featured-projects-list": () => (/* binding */ _2),
/* harmony export */   "featured-projects-loaded": () => (/* binding */ _5),
/* harmony export */   "featured-projects-placeholder": () => (/* binding */ _4),
/* harmony export */   "featured-projects-placeholder-thumbnail": () => (/* binding */ _a),
/* harmony export */   "featured-projects-project": () => (/* binding */ _3),
/* harmony export */   "featured-projects-root": () => (/* binding */ _1),
/* harmony export */   "featured-projects-thumbnail": () => (/* binding */ _9),
/* harmony export */   "featured-projects-title": () => (/* binding */ _6),
/* harmony export */   featuredProjectsAuthor: () => (/* binding */ featuredProjectsAuthor),
/* harmony export */   featuredProjectsError: () => (/* binding */ featuredProjectsError),
/* harmony export */   featuredProjectsList: () => (/* binding */ featuredProjectsList),
/* harmony export */   featuredProjectsLoaded: () => (/* binding */ featuredProjectsLoaded),
/* harmony export */   featuredProjectsPlaceholder: () => (/* binding */ featuredProjectsPlaceholder),
/* harmony export */   featuredProjectsPlaceholderThumbnail: () => (/* binding */ featuredProjectsPlaceholderThumbnail),
/* harmony export */   featuredProjectsProject: () => (/* binding */ featuredProjectsProject),
/* harmony export */   featuredProjectsRoot: () => (/* binding */ featuredProjectsRoot),
/* harmony export */   featuredProjectsThumbnail: () => (/* binding */ featuredProjectsThumbnail),
/* harmony export */   featuredProjectsTitle: () => (/* binding */ featuredProjectsTitle),
/* harmony export */   wrapper: () => (/* binding */ wrapper)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/*
Imported from:
https://github.com/forkphorus/forkphorus/tree/master/studioview
With changes to make it work properly in the scratch-gui environment.
*/

/* we wrap it in a <div> */

.featured-projects_wrapper_Ei71y {
  height: 100%;
}

/* fix some styles that can be messed up by scratch-gui */

.featured-projects_featured-projects-root_BQW9o * {
  box-sizing: content-box !important;
}

.featured-projects_featured-projects-root_BQW9o {
  height: 100%;
}

.featured-projects_featured-projects-list_eGyTk {
  width: 100%;
  height: 100%;
  overflow-y: scroll;
  overflow-anchor: none;
}

.featured-projects_featured-projects-project_HANeI, .featured-projects_featured-projects-placeholder_vzD3Y {
  display: inline-block;
  width: 144px;
  padding: 3px;
  margin-bottom: 1px;
  margin-right: 1px;
}

.featured-projects_featured-projects-root_BQW9o .featured-projects_featured-projects-project_HANeI {
  color: inherit;
  position: relative;
  text-decoration: none;
}

.featured-projects_featured-projects-loaded_JMpnl:hover::before, .featured-projects_featured-projects-loaded_JMpnl:active::before {
  content: '';
  pointer-events: none;
  -webkit-user-select: none;
     -moz-user-select: none;
      -ms-user-select: none;
          user-select: none;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: currentColor;
  opacity: 0.1;
}

.featured-projects_featured-projects-root_BQW9o .featured-projects_featured-projects-loaded_JMpnl:active::before {
  opacity: 0.2;
}

.featured-projects_featured-projects-root_BQW9o .featured-projects_featured-projects-title_E7NZD,
.featured-projects_featured-projects-root_BQW9o .featured-projects_featured-projects-author_Jw7MO {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
}

.featured-projects_featured-projects-title_E7NZD {
  font-size: 0.8em;
  font-weight: bold;
}

.featured-projects_featured-projects-author_Jw7MO {
  font-size: 0.75em;
}

.featured-projects_featured-projects-error_oBlHC {
  width: 100%;
}

.featured-projects_featured-projects-thumbnail_ZOsNg, .featured-projects_featured-projects-placeholder-thumbnail_ntXpM {
  position: relative;
  width: 144px;
  height: 108px;
}

.featured-projects_featured-projects-thumbnail_ZOsNg::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: currentColor;
  opacity: 0.1;
}

.featured-projects_featured-projects-thumbnail_ZOsNg img {
  width: 100%;
  height: 100%;
}

.featured-projects_featured-projects-placeholder_vzD3Y .featured-projects_featured-projects-thumbnail_ZOsNg,
.featured-projects_featured-projects-placeholder_vzD3Y .featured-projects_featured-projects-title_E7NZD,
.featured-projects_featured-projects-placeholder_vzD3Y .featured-projects_featured-projects-author_Jw7MO {
  background-color: currentColor;
  opacity: 0.1;
}

.featured-projects_featured-projects-title_E7NZD {
  height: 20px;
  margin-top: 2px;
}

.featured-projects_featured-projects-author_Jw7MO {
  height: 18px;
}

.featured-projects_featured-projects-placeholder_vzD3Y .featured-projects_featured-projects-title_E7NZD {
  border-radius: 2px 2px 2px 0;
  width: 100%;
}

.featured-projects_featured-projects-placeholder_vzD3Y .featured-projects_featured-projects-author_Jw7MO {
  border-radius: 0 0 2px 2px;
  width: 50%;
}
`, "",{"version":3,"sources":["webpack://./src/components/dash-featured-projects/featured-projects.css"],"names":[],"mappings":"AAAA;;;;CAIC;;AAED,0BAA0B;;AAE1B;EACE,YAAY;AACd;;AAEA,yDAAyD;;AAEzD;EACE,kCAAkC;AACpC;;AAEA;EACE,YAAY;AACd;;AAEA;EACE,WAAW;EACX,YAAY;EACZ,kBAAkB;EAClB,qBAAqB;AACvB;;AAEA;EACE,qBAAqB;EACrB,YAAY;EACZ,YAAY;EACZ,kBAAkB;EAClB,iBAAiB;AACnB;;AAEA;EACE,cAAc;EACd,kBAAkB;EAClB,qBAAqB;AACvB;;AAEA;EACE,WAAW;EACX,oBAAoB;EACpB,yBAAyB;KACtB,sBAAsB;MACrB,qBAAqB;UACjB,iBAAiB;EACzB,kBAAkB;EAClB,MAAM;EACN,OAAO;EACP,WAAW;EACX,YAAY;EACZ,8BAA8B;EAC9B,YAAY;AACd;;AAEA;EACE,YAAY;AACd;;AAEA;;EAEE,uBAAuB;EACvB,mBAAmB;EACnB,gBAAgB;EAChB,cAAc;EACd,qBAAqB;AACvB;;AAEA;EACE,gBAAgB;EAChB,iBAAiB;AACnB;;AAEA;EACE,iBAAiB;AACnB;;AAEA;EACE,WAAW;AACb;;AAEA;EACE,kBAAkB;EAClB,YAAY;EACZ,aAAa;AACf;;AAEA;EACE,WAAW;EACX,kBAAkB;EAClB,MAAM;EACN,OAAO;EACP,WAAW;EACX,YAAY;EACZ,8BAA8B;EAC9B,YAAY;AACd;;AAEA;EACE,WAAW;EACX,YAAY;AACd;;AAEA;;;EAGE,8BAA8B;EAC9B,YAAY;AACd;;AAEA;EACE,YAAY;EACZ,eAAe;AACjB;;AAEA;EACE,YAAY;AACd;;AAEA;EACE,4BAA4B;EAC5B,WAAW;AACb;;AAEA;EACE,0BAA0B;EAC1B,UAAU;AACZ","sourcesContent":["/*\nImported from:\nhttps://github.com/forkphorus/forkphorus/tree/master/studioview\nWith changes to make it work properly in the scratch-gui environment.\n*/\n\n/* we wrap it in a <div> */\n\n.wrapper {\n  height: 100%;\n}\n\n/* fix some styles that can be messed up by scratch-gui */\n\n.featured-projects-root * {\n  box-sizing: content-box !important;\n}\n\n.featured-projects-root {\n  height: 100%;\n}\n\n.featured-projects-list {\n  width: 100%;\n  height: 100%;\n  overflow-y: scroll;\n  overflow-anchor: none;\n}\n\n.featured-projects-project, .featured-projects-placeholder {\n  display: inline-block;\n  width: 144px;\n  padding: 3px;\n  margin-bottom: 1px;\n  margin-right: 1px;\n}\n\n.featured-projects-root .featured-projects-project {\n  color: inherit;\n  position: relative;\n  text-decoration: none;\n}\n\n.featured-projects-loaded:hover::before, .featured-projects-loaded:active::before {\n  content: '';\n  pointer-events: none;\n  -webkit-user-select: none;\n     -moz-user-select: none;\n      -ms-user-select: none;\n          user-select: none;\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background-color: currentColor;\n  opacity: 0.1;\n}\n\n.featured-projects-root .featured-projects-loaded:active::before {\n  opacity: 0.2;\n}\n\n.featured-projects-root .featured-projects-title,\n.featured-projects-root .featured-projects-author {\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  overflow: hidden;\n  color: inherit;\n  text-decoration: none;\n}\n\n.featured-projects-title {\n  font-size: 0.8em;\n  font-weight: bold;\n}\n\n.featured-projects-author {\n  font-size: 0.75em;\n}\n\n.featured-projects-error {\n  width: 100%;\n}\n\n.featured-projects-thumbnail, .featured-projects-placeholder-thumbnail {\n  position: relative;\n  width: 144px;\n  height: 108px;\n}\n\n.featured-projects-thumbnail::before {\n  content: '';\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background-color: currentColor;\n  opacity: 0.1;\n}\n\n.featured-projects-thumbnail img {\n  width: 100%;\n  height: 100%;\n}\n\n.featured-projects-placeholder .featured-projects-thumbnail,\n.featured-projects-placeholder .featured-projects-title,\n.featured-projects-placeholder .featured-projects-author {\n  background-color: currentColor;\n  opacity: 0.1;\n}\n\n.featured-projects-title {\n  height: 20px;\n  margin-top: 2px;\n}\n\n.featured-projects-author {\n  height: 18px;\n}\n\n.featured-projects-placeholder .featured-projects-title {\n  border-radius: 2px 2px 2px 0;\n  width: 100%;\n}\n\n.featured-projects-placeholder .featured-projects-author {\n  border-radius: 0 0 2px 2px;\n  width: 50%;\n}\n"],"sourceRoot":""}]);
// Exports
var wrapper = `featured-projects_wrapper_Ei71y`;
var _1 = `featured-projects_featured-projects-root_BQW9o`;

var featuredProjectsRoot = `featured-projects_featured-projects-root_BQW9o`;
var _2 = `featured-projects_featured-projects-list_eGyTk`;

var featuredProjectsList = `featured-projects_featured-projects-list_eGyTk`;
var _3 = `featured-projects_featured-projects-project_HANeI`;

var featuredProjectsProject = `featured-projects_featured-projects-project_HANeI`;
var _4 = `featured-projects_featured-projects-placeholder_vzD3Y`;

var featuredProjectsPlaceholder = `featured-projects_featured-projects-placeholder_vzD3Y`;
var _5 = `featured-projects_featured-projects-loaded_JMpnl`;

var featuredProjectsLoaded = `featured-projects_featured-projects-loaded_JMpnl`;
var _6 = `featured-projects_featured-projects-title_E7NZD`;

var featuredProjectsTitle = `featured-projects_featured-projects-title_E7NZD`;
var _7 = `featured-projects_featured-projects-author_Jw7MO`;

var featuredProjectsAuthor = `featured-projects_featured-projects-author_Jw7MO`;
var _8 = `featured-projects_featured-projects-error_oBlHC`;

var featuredProjectsError = `featured-projects_featured-projects-error_oBlHC`;
var _9 = `featured-projects_featured-projects-thumbnail_ZOsNg`;

var featuredProjectsThumbnail = `featured-projects_featured-projects-thumbnail_ZOsNg`;
var _a = `featured-projects_featured-projects-placeholder-thumbnail_ntXpM`;

var featuredProjectsPlaceholderThumbnail = `featured-projects_featured-projects-placeholder-thumbnail_ntXpM`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-stage-footer/stage-footer.css"
/*!**********************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-stage-footer/stage-footer.css ***!
  \**********************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "fire-button": () => (/* binding */ _2),
/* harmony export */   "fire-reaction-icon": () => (/* binding */ _3),
/* harmony export */   "fire-reaction-off-icon": () => (/* binding */ _4),
/* harmony export */   fireButton: () => (/* binding */ fireButton),
/* harmony export */   fireReactionIcon: () => (/* binding */ fireReactionIcon),
/* harmony export */   fireReactionOffIcon: () => (/* binding */ fireReactionOffIcon),
/* harmony export */   "footer-buttons-row": () => (/* binding */ _7),
/* harmony export */   footerButtonsRow: () => (/* binding */ footerButtonsRow),
/* harmony export */   "stage-footer-wrapper": () => (/* binding */ _1),
/* harmony export */   stageFooterWrapper: () => (/* binding */ stageFooterWrapper),
/* harmony export */   "views-count": () => (/* binding */ _5),
/* harmony export */   "views-icon": () => (/* binding */ _6),
/* harmony export */   viewsCount: () => (/* binding */ viewsCount),
/* harmony export */   viewsIcon: () => (/* binding */ viewsIcon)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* make sure to keep these in sync with other constants,
e.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */

/* layout contants from \`layout-constants.js\` */

/* overridden by src/lib/themes/guiHelpers.js */

.stage-footer_stage-footer-wrapper_U1l1E {
    display: flex;
    margin: auto;
    justify-content: space-between;
    align-items: center;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
}

.stage-footer_stage-footer-wrapper_U1l1E * {
    box-sizing: border-box;
}

.stage-footer_fire-button_RM3rP {
    border: 1px solid var(--ui-black-transparent);
    border-radius: calc(0.5rem / 2);
    background: var(--ui-white);
    padding: 0.375rem;
    -webkit-user-select: none;
       -moz-user-select: none;
        -ms-user-select: none;
            user-select: none;
    cursor: pointer;
}

.stage-footer_fire-button_RM3rP:active {
    background-color: var(--looks-transparent);
}

.stage-footer_fire-reaction-icon_Oym9w {
    height: 2rem;
}

.stage-footer_fire-reaction-off-icon__XEFu {
    filter: var(--filter-icon-gray);
}

.stage-footer_views-count_BFIKc {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    -webkit-user-select: none;
       -moz-user-select: none;
        -ms-user-select: none;
            user-select: none;
}

.stage-footer_views-icon_R39IZ {
    height: 2rem;
}

.stage-footer_footer-buttons-row_vYXQl {
    display: flex;
    gap: 0.5rem;
}
`, "",{"version":3,"sources":["webpack://./src/components/dash-stage-footer/stage-footer.css"],"names":[],"mappings":"AAAA;sDACsD;;AAEtD,+CAA+C;;AAE/C,+CAA+C;;AAE/C;IACI,aAAa;IACb,YAAY;IACZ,8BAA8B;IAC9B,mBAAmB;IACnB,mBAAmB;IACnB,sBAAsB;AAC1B;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,6CAA6C;IAC7C,+BAA+B;IAC/B,2BAA2B;IAC3B,iBAAiB;IACjB,yBAAyB;OACtB,sBAAsB;QACrB,qBAAqB;YACjB,iBAAiB;IACzB,eAAe;AACnB;;AAEA;IACI,0CAA0C;AAC9C;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,+BAA+B;AACnC;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,aAAa;IACb,yBAAyB;OACtB,sBAAsB;QACrB,qBAAqB;YACjB,iBAAiB;AAC7B;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,aAAa;IACb,WAAW;AACf","sourcesContent":["/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n/* overridden by src/lib/themes/guiHelpers.js */\n\n.stage-footer-wrapper {\n    display: flex;\n    margin: auto;\n    justify-content: space-between;\n    align-items: center;\n    padding-top: 0.5rem;\n    padding-bottom: 0.5rem;\n}\n\n.stage-footer-wrapper * {\n    box-sizing: border-box;\n}\n\n.fire-button {\n    border: 1px solid var(--ui-black-transparent);\n    border-radius: calc(0.5rem / 2);\n    background: var(--ui-white);\n    padding: 0.375rem;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n    cursor: pointer;\n}\n\n.fire-button:active {\n    background-color: var(--looks-transparent);\n}\n\n.fire-reaction-icon {\n    height: 2rem;\n}\n\n.fire-reaction-off-icon {\n    filter: var(--filter-icon-gray);\n}\n\n.views-count {\n    display: flex;\n    align-items: center;\n    gap: 0.375rem;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n}\n\n.views-icon {\n    height: 2rem;\n}\n\n.footer-buttons-row {\n    display: flex;\n    gap: 0.5rem;\n}\n"],"sourceRoot":""}]);
// Exports
var _1 = `stage-footer_stage-footer-wrapper_U1l1E`;

var stageFooterWrapper = `stage-footer_stage-footer-wrapper_U1l1E`;
var _2 = `stage-footer_fire-button_RM3rP`;

var fireButton = `stage-footer_fire-button_RM3rP`;
var _3 = `stage-footer_fire-reaction-icon_Oym9w`;

var fireReactionIcon = `stage-footer_fire-reaction-icon_Oym9w`;
var _4 = `stage-footer_fire-reaction-off-icon__XEFu`;

var fireReactionOffIcon = `stage-footer_fire-reaction-off-icon__XEFu`;
var _5 = `stage-footer_views-count_BFIKc`;

var viewsCount = `stage-footer_views-count_BFIKc`;
var _6 = `stage-footer_views-icon_R39IZ`;

var viewsIcon = `stage-footer_views-icon_R39IZ`;
var _7 = `stage-footer_footer-buttons-row_vYXQl`;

var footerButtonsRow = `stage-footer_footer-buttons-row_vYXQl`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-cloud-variable-badge/cloud-variable-badge.css"
/*!************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-cloud-variable-badge/cloud-variable-badge.css ***!
  \************************************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   badge: () => (/* binding */ badge),
/* harmony export */   "cloud-icon": () => (/* binding */ _1),
/* harmony export */   cloudIcon: () => (/* binding */ cloudIcon),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   selected: () => (/* binding */ selected),
/* harmony export */   server: () => (/* binding */ server),
/* harmony export */   servers: () => (/* binding */ servers),
/* harmony export */   title: () => (/* binding */ title)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* overridden by src/lib/themes/guiHelpers.js */

.cloud-variable-badge_badge_ddMpe {
    padding: 0.5rem;
    margin: 5px 0 8px 0;
    border: 1px solid var(--badge-border);
    background-color: var(--badge-background);
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    border-radius: 0.5rem;
}

.cloud-variable-badge_title_aiYWM {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: bold;
}

.cloud-variable-badge_cloud-icon_wYm0i {
    filter: var(--filter-icon-gray);
}

.cloud-variable-badge_servers___7n2 {
    display: flex;
    gap: 0.5rem;
    align-items: center;
}

.cloud-variable-badge_server_RaPJG {
    border: 1px solid var(--ui-black-transparent);
    padding: 0.25rem 0.5rem;
    margin: 0;
    background: none;
    border-radius: 1rem;
}

.cloud-variable-badge_server_RaPJG.cloud-variable-badge_selected_ubk0_ {
    background-color: var(--looks-secondary);
    color: white;
}
`, "",{"version":3,"sources":["webpack://./src/components/tw-cloud-variable-badge/cloud-variable-badge.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;IACI,eAAe;IACf,mBAAmB;IACnB,qCAAqC;IACrC,yCAAyC;IACzC,aAAa;IACb,sBAAsB;IACtB,WAAW;IACX,qBAAqB;AACzB;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,WAAW;IACX,iBAAiB;AACrB;;AAEA;IACI,+BAA+B;AACnC;;AAEA;IACI,aAAa;IACb,WAAW;IACX,mBAAmB;AACvB;;AAEA;IACI,6CAA6C;IAC7C,uBAAuB;IACvB,SAAS;IACT,gBAAgB;IAChB,mBAAmB;AACvB;;AAEA;IACI,wCAAwC;IACxC,YAAY;AAChB","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n.badge {\n    padding: 0.5rem;\n    margin: 5px 0 8px 0;\n    border: 1px solid var(--badge-border);\n    background-color: var(--badge-background);\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    border-radius: 0.5rem;\n}\n\n.title {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    font-weight: bold;\n}\n\n.cloud-icon {\n    filter: var(--filter-icon-gray);\n}\n\n.servers {\n    display: flex;\n    gap: 0.5rem;\n    align-items: center;\n}\n\n.server {\n    border: 1px solid var(--ui-black-transparent);\n    padding: 0.25rem 0.5rem;\n    margin: 0;\n    background: none;\n    border-radius: 1rem;\n}\n\n.server.selected {\n    background-color: var(--looks-secondary);\n    color: white;\n}\n"],"sourceRoot":""}]);
// Exports
var badge = `cloud-variable-badge_badge_ddMpe`;
var title = `cloud-variable-badge_title_aiYWM`;
var _1 = `cloud-variable-badge_cloud-icon_wYm0i`;

var cloudIcon = `cloud-variable-badge_cloud-icon_wYm0i`;
var servers = `cloud-variable-badge_servers___7n2`;
var server = `cloud-variable-badge_server_RaPJG`;
var selected = `cloud-variable-badge_selected_ubk0_`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-description/description.css"
/*!******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-description/description.css ***!
  \******************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   description: () => (/* binding */ description),
/* harmony export */   divider: () => (/* binding */ divider),
/* harmony export */   header: () => (/* binding */ header),
/* harmony export */   "project-link": () => (/* binding */ _1),
/* harmony export */   projectLink: () => (/* binding */ projectLink)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* overridden by src/lib/themes/guiHelpers.js */

.description_description_ulcYA {
    max-height: calc(520px - 1rem - 0.125rem - 2px);
    overflow: auto;
    white-space: pre-line;
    overflow-wrap: break-word;
    line-height: 1.5em;
    padding: 0.5rem;
    margin: 5px 0 8px 0;
    border: 1px solid var(--badge-border);
    background-color: var(--badge-background);
    border-radius: 0.5rem;
}

.description_description_ulcYA a {
    font-weight: bold;
    text-decoration: none;
}

.description_header_GMj_E {
    font-weight: bold;
    font-size: 1em;
    margin: 0;
    padding: 0;
}

.description_divider_L2BGW {
    margin-top: 8px;
}

.description_project-link_J8jzs {
    margin-bottom: 2px;
}
`, "",{"version":3,"sources":["webpack://./src/components/tw-description/description.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;IACI,+CAA+C;IAC/C,cAAc;IACd,qBAAqB;IACrB,yBAAyB;IACzB,kBAAkB;IAClB,eAAe;IACf,mBAAmB;IACnB,qCAAqC;IACrC,yCAAyC;IACzC,qBAAqB;AACzB;;AAEA;IACI,iBAAiB;IACjB,qBAAqB;AACzB;;AAEA;IACI,iBAAiB;IACjB,cAAc;IACd,SAAS;IACT,UAAU;AACd;;AAEA;IACI,eAAe;AACnB;;AAEA;IACI,kBAAkB;AACtB","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n.description {\n    max-height: calc(520px - 1rem - 0.125rem - 2px);\n    overflow: auto;\n    white-space: pre-line;\n    overflow-wrap: break-word;\n    line-height: 1.5em;\n    padding: 0.5rem;\n    margin: 5px 0 8px 0;\n    border: 1px solid var(--badge-border);\n    background-color: var(--badge-background);\n    border-radius: 0.5rem;\n}\n\n.description a {\n    font-weight: bold;\n    text-decoration: none;\n}\n\n.header {\n    font-weight: bold;\n    font-size: 1em;\n    margin: 0;\n    padding: 0;\n}\n\n.divider {\n    margin-top: 8px;\n}\n\n.project-link {\n    margin-bottom: 2px;\n}\n"],"sourceRoot":""}]);
// Exports
var description = `description_description_ulcYA`;
var header = `description_header_GMj_E`;
var divider = `description_divider_L2BGW`;
var _1 = `description_project-link_J8jzs`;

var projectLink = `description_project-link_J8jzs`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-featured-projects/featured-projects.css"
/*!******************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-featured-projects/featured-projects.css ***!
  \******************************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   container: () => (/* binding */ container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   footer: () => (/* binding */ footer),
/* harmony export */   opened: () => (/* binding */ opened),
/* harmony export */   "opener-container": () => (/* binding */ _1),
/* harmony export */   "opener-content": () => (/* binding */ _2),
/* harmony export */   openerContainer: () => (/* binding */ openerContainer),
/* harmony export */   openerContent: () => (/* binding */ openerContent),
/* harmony export */   projects: () => (/* binding */ projects),
/* harmony export */   transition: () => (/* binding */ transition)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* overridden by src/lib/themes/guiHelpers.js */

.featured-projects_container_XT1_A {
    margin-bottom: 8px;
}

.featured-projects_opener-container_e_WDe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    -webkit-user-select: none;
       -moz-user-select: none;
        -ms-user-select: none;
            user-select: none;
    opacity: 0.8;
}

.featured-projects_opener-container_e_WDe:hover {
    opacity: 1;
}

.featured-projects_opener-content_X9NR3 {
    background-color: var(--ui-modal-background);
    padding: 4px;
    border: 1px solid var(--ui-black-transparent);
    box-shadow: 0 0 8px 0 var(--shadow);
}

.featured-projects_projects_QVH4S {
    position: relative;
    height: 155px;
}

.featured-projects_projects_QVH4S.featured-projects_transition_kEliT {
    transition: .2s height;
}

.featured-projects_projects_QVH4S.featured-projects_opened_yT3Bh {
    height: 310px;
}

.featured-projects_footer_d62hE {
    
}
`, "",{"version":3,"sources":["webpack://./src/components/tw-featured-projects/featured-projects.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;IACI,kBAAkB;AACtB;;AAEA;IACI,kBAAkB;IAClB,MAAM;IACN,OAAO;IACP,WAAW;IACX,YAAY;IACZ,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,eAAe;IACf,yBAAyB;OACtB,sBAAsB;QACrB,qBAAqB;YACjB,iBAAiB;IACzB,YAAY;AAChB;;AAEA;IACI,UAAU;AACd;;AAEA;IACI,4CAA4C;IAC5C,YAAY;IACZ,6CAA6C;IAC7C,mCAAmC;AACvC;;AAEA;IACI,kBAAkB;IAClB,aAAa;AACjB;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,aAAa;AACjB;;AAEA;;AAEA","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n.container {\n    margin-bottom: 8px;\n}\n\n.opener-container {\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n        -ms-user-select: none;\n            user-select: none;\n    opacity: 0.8;\n}\n\n.opener-container:hover {\n    opacity: 1;\n}\n\n.opener-content {\n    background-color: var(--ui-modal-background);\n    padding: 4px;\n    border: 1px solid var(--ui-black-transparent);\n    box-shadow: 0 0 8px 0 var(--shadow);\n}\n\n.projects {\n    position: relative;\n    height: 155px;\n}\n\n.projects.transition {\n    transition: .2s height;\n}\n\n.projects.opened {\n    height: 310px;\n}\n\n.footer {\n    \n}\n"],"sourceRoot":""}]);
// Exports
var container = `featured-projects_container_XT1_A`;
var _1 = `featured-projects_opener-container_e_WDe`;

var openerContainer = `featured-projects_opener-container_e_WDe`;
var _2 = `featured-projects_opener-content_X9NR3`;

var openerContent = `featured-projects_opener-content_X9NR3`;
var projects = `featured-projects_projects_QVH4S`;
var transition = `featured-projects_transition_kEliT`;
var opened = `featured-projects_opened_yT3Bh`;
var footer = `featured-projects_footer_d62hE`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-invalid-embed/invalid-embed.css"
/*!**********************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-invalid-embed/invalid-embed.css ***!
  \**********************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   code: () => (/* binding */ code),
/* harmony export */   container: () => (/* binding */ container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   emphasis: () => (/* binding */ emphasis)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* don't use colors.css and friends as the theme system is not set up when this is used */

.invalid-embed_container__D38u {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: auto;

    /* this is an error, so we want it to stand out and always be readable regardless of what the site */
    /* embedding us looks like */
    background-color: #ff4c4c;
    color: white;

    box-sizing: border-box;
    padding: 8px;

    display: flex;
    flex-direction: column;
    gap: 12px;
}

.invalid-embed_code_uWpWU {
    font-family: monospace;
}

.invalid-embed_emphasis_YbMO6 {
    text-decoration: underline;
    font-weight: bold;
}
`, "",{"version":3,"sources":["webpack://./src/components/tw-invalid-embed/invalid-embed.css"],"names":[],"mappings":"AAAA,yFAAyF;;AAEzF;IACI,kBAAkB;IAClB,MAAM;IACN,OAAO;IACP,WAAW;IACX,YAAY;IACZ,cAAc;;IAEd,oGAAoG;IACpG,4BAA4B;IAC5B,yBAAyB;IACzB,YAAY;;IAEZ,sBAAsB;IACtB,YAAY;;IAEZ,aAAa;IACb,sBAAsB;IACtB,SAAS;AACb;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,0BAA0B;IAC1B,iBAAiB;AACrB","sourcesContent":["/* don't use colors.css and friends as the theme system is not set up when this is used */\n\n.container {\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    overflow: auto;\n\n    /* this is an error, so we want it to stand out and always be readable regardless of what the site */\n    /* embedding us looks like */\n    background-color: #ff4c4c;\n    color: white;\n\n    box-sizing: border-box;\n    padding: 8px;\n\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n}\n\n.code {\n    font-family: monospace;\n}\n\n.emphasis {\n    text-decoration: underline;\n    font-weight: bold;\n}\n"],"sourceRoot":""}]);
// Exports
var container = `invalid-embed_container__D38u`;
var code = `invalid-embed_code_uWpWU`;
var emphasis = `invalid-embed_emphasis_YbMO6`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-project-input/project-input.css"
/*!**********************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-project-input/project-input.css ***!
  \**********************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   input: () => (/* binding */ input),
/* harmony export */   tooltip: () => (/* binding */ tooltip)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* overridden by src/lib/themes/guiHelpers.js */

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

.project-input_input_rRm8p {
    border: none;
    width: 100%;
    font-size: 23px;
    line-height: 32px;
    opacity: 0.5;
    background-color: transparent;
    color: inherit;
}

.project-input_input_rRm8p:focus {
    opacity: 1;
}

.project-input_input_rRm8p:disabled {
    opacity: 0.8;
}

.project-input_tooltip_rvZQD {
    opacity: 1 !important;
    background-color: var(--extensions-primary) !important;
    border: 1px solid var(--ui-black-transparent) !important;
    box-shadow: 0 0 .5rem var(--shadow) !important;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif !important;
    z-index: 491 !important;
}

.project-input_tooltip_rvZQD:after {
    border-top-color: var(--extensions-primary) !important;
}
`, "",{"version":3,"sources":["webpack://./src/components/tw-project-input/project-input.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;;;;CAIC;;AAED,+CAA+C;;AAE/C,wDAAwD;;AAExD,iCAAiC;;AAEjC,+CAA+C;;AAE/C,2DAA2D;;AAE3D,oBAAoB;;AAEpB,oEAAoE;;AAEpE,wCAAwC;;AAExC,kBAAkB;;AAElB,kBAAkB;;AAElB,0DAA0D;;AAE1D;IACI,YAAY;IACZ,WAAW;IACX,eAAe;IACf,iBAAiB;IACjB,YAAY;IACZ,6BAA6B;IAC7B,cAAc;AAClB;;AAEA;IACI,UAAU;AACd;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,qBAAqB;IACrB,sDAAsD;IACtD,wDAAwD;IACxD,8CAA8C;IAC9C,sEAAsE;IACtE,uBAAuB;AAC3B;;AAEA;IACI,sDAAsD;AAC1D","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n\n/* tooltips should go over add buttons if they overlap */\n\n/* monitors go over add buttons */\n\n/* \"ask\" block text input goes above monitors */\n\n/* menu-bar should go over monitors, alerts and tutorials */\n\n/* behind menu-bar */\n\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n\n/* so it is draggable into other panes */\n\n/* behind modals */\n\n/* behind modals */\n\n/* in most interfaces, the context menu is always on top */\n\n.input {\n    border: none;\n    width: 100%;\n    font-size: 23px;\n    line-height: 32px;\n    opacity: 0.5;\n    background-color: transparent;\n    color: inherit;\n}\n\n.input:focus {\n    opacity: 1;\n}\n\n.input:disabled {\n    opacity: 0.8;\n}\n\n.tooltip {\n    opacity: 1 !important;\n    background-color: var(--extensions-primary) !important;\n    border: 1px solid var(--ui-black-transparent) !important;\n    box-shadow: 0 0 .5rem var(--shadow) !important;\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif !important;\n    z-index: 491 !important;\n}\n\n.tooltip:after {\n    border-top-color: var(--extensions-primary) !important;\n}\n"],"sourceRoot":""}]);
// Exports
var input = `project-input_input_rRm8p`;
var tooltip = `project-input_tooltip_rvZQD`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/lib/decorate-text.css"
/*!**********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/lib/decorate-text.css ***!
  \**********************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   emoji: () => (/* binding */ emoji)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.decorate-text_emoji_nTWZk {
    display: inline-block;
    width: 1.2em;
    height: 1.2em;
    vertical-align: -0.2em;
    object-fit: contain;
}
`, "",{"version":3,"sources":["webpack://./src/lib/decorate-text.css"],"names":[],"mappings":"AAAA;IACI,qBAAqB;IACrB,YAAY;IACZ,aAAa;IACb,sBAAsB;IACtB,mBAAmB;AACvB","sourcesContent":[".emoji {\n    display: inline-block;\n    width: 1.2em;\n    height: 1.2em;\n    vertical-align: -0.2em;\n    object-fit: contain;\n}\n"],"sourceRoot":""}]);
// Exports
var emoji = `decorate-text_emoji_nTWZk`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/interface.css"
/*!*************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/interface.css ***!
  \*************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "action-avatar": () => (/* binding */ _20),
/* harmony export */   "action-avatar-container": () => (/* binding */ _1f),
/* harmony export */   "action-content": () => (/* binding */ _1e),
/* harmony export */   "action-date": () => (/* binding */ _21),
/* harmony export */   actionAvatar: () => (/* binding */ actionAvatar),
/* harmony export */   actionAvatarContainer: () => (/* binding */ actionAvatarContainer),
/* harmony export */   actionContent: () => (/* binding */ actionContent),
/* harmony export */   actionDate: () => (/* binding */ actionDate),
/* harmony export */   "actions-grid": () => (/* binding */ _1d),
/* harmony export */   actionsGrid: () => (/* binding */ actionsGrid),
/* harmony export */   center: () => (/* binding */ center),
/* harmony export */   "commit-item": () => (/* binding */ _1a),
/* harmony export */   "commit-link": () => (/* binding */ _19),
/* harmony export */   "commit-message": () => (/* binding */ _1b),
/* harmony export */   "commit-version": () => (/* binding */ _1c),
/* harmony export */   commitItem: () => (/* binding */ commitItem),
/* harmony export */   commitLink: () => (/* binding */ commitLink),
/* harmony export */   commitMessage: () => (/* binding */ commitMessage),
/* harmony export */   commitVersion: () => (/* binding */ commitVersion),
/* harmony export */   "commits-container": () => (/* binding */ _18),
/* harmony export */   commitsContainer: () => (/* binding */ commitsContainer),
/* harmony export */   container: () => (/* binding */ container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "description-field": () => (/* binding */ _23),
/* harmony export */   descriptionField: () => (/* binding */ descriptionField),
/* harmony export */   editor: () => (/* binding */ editor),
/* harmony export */   footer: () => (/* binding */ footer),
/* harmony export */   "footer-columns": () => (/* binding */ _11),
/* harmony export */   "footer-content": () => (/* binding */ _f),
/* harmony export */   "footer-section": () => (/* binding */ _12),
/* harmony export */   "footer-text": () => (/* binding */ _10),
/* harmony export */   footerColumns: () => (/* binding */ footerColumns),
/* harmony export */   footerContent: () => (/* binding */ footerContent),
/* harmony export */   footerSection: () => (/* binding */ footerSection),
/* harmony export */   footerText: () => (/* binding */ footerText),
/* harmony export */   infobox: () => (/* binding */ infobox),
/* harmony export */   "is-disabled": () => (/* binding */ _15),
/* harmony export */   "is-selected": () => (/* binding */ _16),
/* harmony export */   isDisabled: () => (/* binding */ isDisabled),
/* harmony export */   isSelected: () => (/* binding */ isSelected),
/* harmony export */   "load-more-button": () => (/* binding */ _22),
/* harmony export */   loadMoreButton: () => (/* binding */ loadMoreButton),
/* harmony export */   "main-section": () => (/* binding */ _3),
/* harmony export */   mainSection: () => (/* binding */ mainSection),
/* harmony export */   "player-only": () => (/* binding */ _2),
/* harmony export */   playerOnly: () => (/* binding */ playerOnly),
/* harmony export */   "project-credit": () => (/* binding */ _e),
/* harmony export */   "project-related-card": () => (/* binding */ _9),
/* harmony export */   "project-related-container": () => (/* binding */ _4),
/* harmony export */   "project-related-grid": () => (/* binding */ _8),
/* harmony export */   "project-related-header": () => (/* binding */ _6),
/* harmony export */   "project-related-info": () => (/* binding */ _d),
/* harmony export */   "project-related-section": () => (/* binding */ _5),
/* harmony export */   "project-related-studio-card": () => (/* binding */ _a),
/* harmony export */   "project-related-studio-thumb-wrapper": () => (/* binding */ _c),
/* harmony export */   "project-related-thumb-wrapper": () => (/* binding */ _b),
/* harmony export */   "project-related-view-all": () => (/* binding */ _7),
/* harmony export */   projectCredit: () => (/* binding */ projectCredit),
/* harmony export */   projectRelatedCard: () => (/* binding */ projectRelatedCard),
/* harmony export */   projectRelatedContainer: () => (/* binding */ projectRelatedContainer),
/* harmony export */   projectRelatedGrid: () => (/* binding */ projectRelatedGrid),
/* harmony export */   projectRelatedHeader: () => (/* binding */ projectRelatedHeader),
/* harmony export */   projectRelatedInfo: () => (/* binding */ projectRelatedInfo),
/* harmony export */   projectRelatedSection: () => (/* binding */ projectRelatedSection),
/* harmony export */   projectRelatedStudioCard: () => (/* binding */ projectRelatedStudioCard),
/* harmony export */   projectRelatedStudioThumbWrapper: () => (/* binding */ projectRelatedStudioThumbWrapper),
/* harmony export */   projectRelatedThumbWrapper: () => (/* binding */ projectRelatedThumbWrapper),
/* harmony export */   projectRelatedViewAll: () => (/* binding */ projectRelatedViewAll),
/* harmony export */   section: () => (/* binding */ section),
/* harmony export */   spinner: () => (/* binding */ spinner),
/* harmony export */   tab: () => (/* binding */ tab),
/* harmony export */   "tab-list": () => (/* binding */ _14),
/* harmony export */   "tab-panel": () => (/* binding */ _17),
/* harmony export */   tabList: () => (/* binding */ tabList),
/* harmony export */   tabPanel: () => (/* binding */ tabPanel),
/* harmony export */   tabs: () => (/* binding */ tabs),
/* harmony export */   "unshared-update": () => (/* binding */ _13),
/* harmony export */   unsharedUpdate: () => (/* binding */ unsharedUpdate),
/* harmony export */   "wrapper-regulator": () => (/* binding */ _1),
/* harmony export */   wrapperRegulator: () => (/* binding */ wrapperRegulator)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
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

.interface_container_uYA1D {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    min-width: -webkit-fit-content;
    min-width: -moz-fit-content;
    min-width: fit-content;
    background-color: var(--page-background);
}

.interface_editor_lI2gX {
    height: 100%;
}

.interface_editor_lI2gX .interface_center_rSxMk {
    height: 100%;
}

.interface_editor_lI2gX .interface_wrapper-regulator_I3Lbn {
    height: 100%;
}

.interface_player-only__MGmB .interface_center_rSxMk {
    margin: 0px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    background: var(--ui-primary);
    margin: 0px;
    padding: 0.5rem;
    min-width: calc(100% - 1rem);
}

.interface_main-section_wleeI {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.interface_section_sBMjS {
    width: 480px;
    background: var(--ui-white);
    margin: 0px;
    padding: 0.5rem;
    border-radius: 0.5rem;
    border: 0.0625rem solid var(--ui-black-transparent);
}

.interface_project-related-container_Fc4M5 {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 0 0 auto;
    order: 1;
}

.interface_project-related-section_lOqHj {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: 100%;
}

.interface_project-related-section_lOqHj[hidden] {
    display: none;
}

.interface_project-related-header_gdRnc {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.interface_project-related-view-all_crNoS {
    display: inline-block;
    color: var(--link-color);
    cursor: pointer;
    text-decoration: underline;
    margin: 0;
}

.interface_project-related-grid_dFhVB {
    display: flex;
    overflow-x: auto;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
}

.interface_project-related-card_sTCen {
    box-sizing: border-box;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    overflow: hidden;
    cursor: pointer;
    background-color: var(--ui-secondary);
    width: 12rem;
    min-width: 12rem;
    min-height: 12rem;
}

.interface_project-related-studio-card_Fv3xX {
    box-sizing: border-box;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    overflow: hidden;
    cursor: pointer;
    background-color: var(--ui-secondary);
    width: 14rem;
    min-width: 14rem;
    min-height: 12rem;
}

.interface_project-related-thumb-wrapper_rRgIV img {
    aspect-ratio: 4 / 3;
    width: 100%;
    background: #f3f4f6;
}

.interface_project-related-studio-thumb-wrapper_IcQML img {
    aspect-ratio: 3 / 2;
    width: 100%;
    background: #f3f4f6;
}

.interface_project-related-info_nDzrf {
    padding: 0.75rem;
}

.interface_project-related-info_nDzrf h4 {
    margin: 0 0 0.5rem 0;
}

.interface_project-related-info_nDzrf p {
    font-size: 0.85rem;
    color: #4b5563;
    margin: 0;
}

.interface_project-credit_NDLn6 {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 0.5rem;
    width: calc(480px - 1rem);
    padding: 0.75rem 1rem;
    text-align: left;
}

.interface_footer_dLhK2 {
    padding: 10px 0;
    border-top: 2px solid var(--ui-black-transparent);
}

.interface_footer_dLhK2 a {
    font-weight: bold;
    text-decoration: none;
}

.interface_footer-content_KvTod {
    max-width: 600px;
    margin: auto;
}

.interface_footer-text_kFpVx {
    text-align: center;
    margin: 5px 0 10px 0;
}

.interface_footer-columns_tcZeb {
    display: flex;
    justify-content: center;
    justify-items: center;
    flex-wrap: wrap;
}

.interface_footer-section_FdP5t {
    display: flex;
    flex-direction: column;
    width: 200px;
    margin-bottom: 10px;
}

.interface_footer-section_FdP5t > * {
    margin-bottom: 10px;
}

.interface_infobox_AbZXo {
    line-height: 1.5em;
    padding: 0.5rem;
    margin: 5px 0 8px 0;
    border-radius: 0.5rem;
    border: 1px solid #b9d6ff;
    background-color: #dbebff;
}

.interface_infobox_AbZXo p {
    margin: 4px 0;
}

.interface_infobox_AbZXo a {
    font-weight: bold;
    text-decoration: none;
}

.interface_unshared-update_wZeR8 {
    border-color: #ff52526e;
    background-color: #ff525240;
}

.interface_tab-list_wzzLc {
    display: flex;
    align-items: flex-end;
    flex-shrink: 0;
    flex-wrap: wrap;
    gap: 0.25rem;
    padding: 0.25rem;

    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-weight: 500;
    font-size: 0.80rem;

    /* Overrides for react-tabs styling */
    margin: 0 !important;
    border-bottom: 0 !important;

    color: var(--text-primary);
}

.interface_tab_n50zb.interface_is-disabled_dSNZp {
    display: none;
}

.interface_tab_n50zb {
    height: calc(2.25rem * 0.9);
    margin-bottom: 0;

    border-radius: 1rem 1rem 0.5rem 0.5rem;
    border: 1px solid var(--ui-black-transparent);

    padding: 0.125rem 1.25rem 0;
    font-size: 0.75rem;

    background-color: var(--ui-tertiary);
    color: var(--ui-text-primary-transparent);

    display: flex;
    justify-content: center;
    align-items: center;

    -webkit-user-select: none;

       -moz-user-select: none;

        -ms-user-select: none;

            user-select: none;
    white-space: nowrap;
}

.interface_tab_n50zb:hover {
  background-color: var(--ui-primary);
}

.interface_tab_n50zb.interface_is-selected_sX9wX {
    height: 2.25rem;
    color: var(--looks-secondary);
    background-color: var(--ui-white);
}

.interface_tab_n50zb img {
    width: 1.375rem;
    filter: grayscale(100%);
}

[dir="ltr"] .interface_tab_n50zb img {
    margin-right: 0.125rem;
}

[dir="rtl"] .interface_tab_n50zb img {
    margin-left: 0.125rem;
}

.interface_tab_n50zb.interface_is-selected_sX9wX img {
    filter: none;
}

/* Tab style overrides from react-tabs */

.interface_tab_n50zb.interface_is-selected_sX9wX:after {
    display: none;
}

.interface_tab_n50zb.interface_is-selected_sX9wX:focus {
    outline: none;
    box-shadow: none;
    border-color: var(--ui-black-transparent);
}

.interface_tab_n50zb.interface_is-selected_sX9wX:focus:after {
    display: none;
}

/* Body of the tabs */

.interface_tabs_cPLS6 {
    width: calc(480px + 1rem + 0.125rem);
    position: relative;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}

.interface_tab-panel__8HLa {
    position: relative;
    flex-grow: 1;
    display: none;
}

.interface_tab-panel__8HLa.interface_is-selected_sX9wX {
    display: block;
}

.interface_commits-container_L47R7 {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.interface_commit-link_Kr66c {
    text-decoration: none;
    color: inherit;
}

.interface_commit-item_Me2E8 {
    padding: 0.5rem;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
}

.interface_commit-item_Me2E8:hover {
    border-color: var(--looks-secondary);
}

.interface_commit-message_GzHID {
    font-weight: bold;
}

.interface_commit-version_ywNg3 {
    background-color: var(--motion-tertiary);
    color: var(--ui-white);
    border: 1px solid var(--ui-black-transparent);
    padding: 0.25rem 0.5rem;
    margin: auto;
    border-radius: 1rem;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
}

.interface_spinner_kLchm {
    display: flex;
    justify-content: center;
    align-items: center;
}

.interface_actions-grid_YaEbv {
    display: flex;
    flex-direction: column;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
}

.interface_action-content_kiKJY {
    display: flex;
    align-items: flex-start;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
}

.interface_action-avatar-container_jVwzv {
    width: 2rem;
    height: 2rem;
    min-width: 2rem;
    min-height: 2rem;
}

.interface_action-avatar_Bt5Yx {
    border-radius: calc(0.5rem / 2);
}

.interface_action-date_kYI_8 {
    margin-left: auto;
    font-size: 0.875rem;
}

.interface_load-more-button_WlIvm {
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

.interface_description-field_ccK8S {
    box-sizing: border-box !important;
    width: 100% !important;
    height: 7.5rem !important;
    resize: none !important;
    white-space: pre-wrap !important;
    word-wrap: break-word !important;
    border: 0.0625rem dashed var(--ui-black-transparent) !important;
    border-radius: 0.5rem !important;
    background-color: var(--project-title-inactive) !important;
    background-clip: padding-box;
    padding: 0.5rem !important;
}

.interface_description-field_ccK8S {
    color: var(--text-primary) !important;
    font-weight: bold !important;
    font-size: .8rem !important;
}

.interface_description-field_ccK8S::-ms-input-placeholder {
    color: var(--text-primary) !important;
    opacity: 0.8 !important;
    font-weight: normal !important;
    font-size: .8rem !important;
    font-style: italic !important;
}

.interface_description-field_ccK8S::placeholder {
    color: var(--text-primary) !important;
    opacity: 0.8 !important;
    font-weight: normal !important;
    font-size: .8rem !important;
    font-style: italic !important;
}

.interface_description-field_ccK8S:hover {
    background-color: var(--project-title-hover) !important;
    border-color: var(--ui-black-transparent) !important; /* dont use hover border from custom input */
}
`, "",{"version":3,"sources":["webpack://./src/playground/interface.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;sDACsD;;AAEtD,+CAA+C;;AAE/C;;;;CAIC;;AAED,+CAA+C;;AAE/C,wDAAwD;;AAExD,iCAAiC;;AAEjC,+CAA+C;;AAE/C,2DAA2D;;AAE3D,oBAAoB;;AAEpB,oEAAoE;;AAEpE,wCAAwC;;AAExC,kBAAkB;;AAElB,kBAAkB;;AAElB,0DAA0D;;AAE1D,8FAA8F;;AAE9F;;;;;;IAMI,SAAS;IACT,UAAU;IACV,SAAS;AACb;;AAEA;;;;;IAKI,iBAAiB;IACjB,kBAAkB;AACtB;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,eAAe;AACnB;;AAEA;IACI,wBAAwB;IACxB,eAAe;IACf,0BAA0B;AAC9B;;AAEA;IACI,kBAAkB;IAClB,MAAM;IACN,OAAO;IACP,WAAW;IACX,8BAA8B;IAC9B,2BAA2B;IAC3B,sBAAsB;IACtB,wCAAwC;AAC5C;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,WAAW;IACX,aAAa;IACb,eAAe;IACf,uBAAuB;IACvB,WAAW;IACX,6BAA6B;IAC7B,WAAW;IACX,eAAe;IACf,4BAA4B;AAChC;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,WAAW;AACf;;AAEA;IACI,YAAY;IACZ,2BAA2B;IAC3B,WAAW;IACX,eAAe;IACf,qBAAqB;IACrB,mDAAmD;AACvD;;AAEA;IACI,sBAAsB;IACtB,aAAa;IACb,sBAAsB;IACtB,WAAW;IACX,cAAc;IACd,QAAQ;AACZ;;AAEA;IACI,sBAAsB;IACtB,aAAa;IACb,sBAAsB;IACtB,WAAW;IACX,WAAW;AACf;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,aAAa;IACb,8BAA8B;IAC9B,mBAAmB;IACnB,WAAW;AACf;;AAEA;IACI,qBAAqB;IACrB,wBAAwB;IACxB,eAAe;IACf,0BAA0B;IAC1B,SAAS;AACb;;AAEA;IACI,aAAa;IACb,gBAAgB;IAChB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;AACf;;AAEA;IACI,sBAAsB;IACtB,mDAAmD;IACnD,qBAAqB;IACrB,gBAAgB;IAChB,eAAe;IACf,qCAAqC;IACrC,YAAY;IACZ,gBAAgB;IAChB,iBAAiB;AACrB;;AAEA;IACI,sBAAsB;IACtB,mDAAmD;IACnD,qBAAqB;IACrB,gBAAgB;IAChB,eAAe;IACf,qCAAqC;IACrC,YAAY;IACZ,gBAAgB;IAChB,iBAAiB;AACrB;;AAEA;IACI,mBAAmB;IACnB,WAAW;IACX,mBAAmB;AACvB;;AAEA;IACI,mBAAmB;IACnB,WAAW;IACX,mBAAmB;AACvB;;AAEA;IACI,gBAAgB;AACpB;;AAEA;IACI,oBAAoB;AACxB;;AAEA;IACI,kBAAkB;IAClB,cAAc;IACd,SAAS;AACb;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,2BAA2B;IAC3B,WAAW;IACX,yBAAyB;IACzB,qBAAqB;IACrB,gBAAgB;AACpB;;AAEA;IACI,eAAe;IACf,iDAAiD;AACrD;;AAEA;IACI,iBAAiB;IACjB,qBAAqB;AACzB;;AAEA;IACI,gBAAgB;IAChB,YAAY;AAChB;;AAEA;IACI,kBAAkB;IAClB,oBAAoB;AACxB;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,qBAAqB;IACrB,eAAe;AACnB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,YAAY;IACZ,mBAAmB;AACvB;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,kBAAkB;IAClB,eAAe;IACf,mBAAmB;IACnB,qBAAqB;IACrB,yBAAyB;IACzB,yBAAyB;AAC7B;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,iBAAiB;IACjB,qBAAqB;AACzB;;AAEA;IACI,uBAAuB;IACvB,2BAA2B;AAC/B;;AAEA;IACI,aAAa;IACb,qBAAqB;IACrB,cAAc;IACd,eAAe;IACf,YAAY;IACZ,gBAAgB;;IAEhB,2DAA2D;IAC3D,gBAAgB;IAChB,kBAAkB;;IAElB,qCAAqC;IACrC,oBAAoB;IACpB,2BAA2B;;IAE3B,0BAA0B;AAC9B;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,2BAA2B;IAC3B,gBAAgB;;IAEhB,sCAAsC;IACtC,6CAA6C;;IAE7C,2BAA2B;IAC3B,kBAAkB;;IAElB,oCAAoC;IACpC,yCAAyC;;IAEzC,aAAa;IACb,uBAAuB;IACvB,mBAAmB;;IAEnB,yBAAyB;;OAEtB,sBAAsB;;QAErB,qBAAqB;;YAEjB,iBAAiB;IACzB,mBAAmB;AACvB;;AAEA;EACE,mCAAmC;AACrC;;AAEA;IACI,eAAe;IACf,6BAA6B;IAC7B,iCAAiC;AACrC;;AAEA;IACI,eAAe;IACf,uBAAuB;AAC3B;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,qBAAqB;AACzB;;AAEA;IACI,YAAY;AAChB;;AAEA,wCAAwC;;AAExC;IACI,aAAa;AACjB;;AAEA;IACI,aAAa;IACb,gBAAgB;IAChB,yCAAyC;AAC7C;;AAEA;IACI,aAAa;AACjB;;AAEA,qBAAqB;;AAErB;IACI,oCAAoC;IACpC,kBAAkB;IAClB,YAAY;IACZ,aAAa;IACb,sBAAsB;AAC1B;;AAEA;IACI,kBAAkB;IAClB,YAAY;IACZ,aAAa;AACjB;;AAEA;IACI,cAAc;AAClB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,WAAW;AACf;;AAEA;IACI,qBAAqB;IACrB,cAAc;AAClB;;AAEA;IACI,eAAe;IACf,mDAAmD;IACnD,qBAAqB;AACzB;;AAEA;IACI,oCAAoC;AACxC;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,wCAAwC;IACxC,sBAAsB;IACtB,6CAA6C;IAC7C,uBAAuB;IACvB,YAAY;IACZ,mBAAmB;IACnB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mBAAmB;AACvB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;AACf;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;AACf;;AAEA;IACI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,gBAAgB;AACpB;;AAEA;IACI,+BAA+B;AACnC;;AAEA;IACI,iBAAiB;IACjB,mBAAmB;AACvB;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,aAAa;IACb,uBAAuB;AAC3B;;AAEA;IACI,iCAAiC;IACjC,sBAAsB;IACtB,yBAAyB;IACzB,uBAAuB;IACvB,gCAAgC;IAChC,gCAAgC;IAChC,+DAA+D;IAC/D,gCAAgC;IAChC,0DAA0D;IAC1D,4BAA4B;IAC5B,0BAA0B;AAC9B;;AAEA;IACI,qCAAqC;IACrC,4BAA4B;IAC5B,2BAA2B;AAC/B;;AAEA;IACI,qCAAqC;IACrC,uBAAuB;IACvB,8BAA8B;IAC9B,2BAA2B;IAC3B,6BAA6B;AACjC;;AAEA;IACI,qCAAqC;IACrC,uBAAuB;IACvB,8BAA8B;IAC9B,2BAA2B;IAC3B,6BAA6B;AACjC;;AAEA;IACI,uDAAuD;IACvD,oDAAoD,EAAE,4CAA4C;AACtG","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n\n/* tooltips should go over add buttons if they overlap */\n\n/* monitors go over add buttons */\n\n/* \"ask\" block text input goes above monitors */\n\n/* menu-bar should go over monitors, alerts and tutorials */\n\n/* behind menu-bar */\n\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n\n/* so it is draggable into other panes */\n\n/* behind modals */\n\n/* behind modals */\n\n/* in most interfaces, the context menu is always on top */\n\n/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */\n\nh1,\nh2,\nh3,\nh4,\nh5,\np {\n    margin: 0;\n    padding: 0;\n    border: 0;\n}\n\nh1,\nh2,\nh3,\nh4,\nh5 {\n    font-weight: bold;\n    line-height: 1.7em;\n}\n\nh1 {\n    font-weight: 2.5rem;\n}\n\nh2 {\n    font-weight: 2rem;\n}\n\nh3 {\n    font-size: 1.4rem;\n}\n\nh4 {\n    font-size: 1rem;\n}\n\na {\n    color: var(--link-color);\n    cursor: pointer;\n    text-decoration: underline;\n}\n\n.container {\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 100%;\n    min-width: -webkit-fit-content;\n    min-width: -moz-fit-content;\n    min-width: fit-content;\n    background-color: var(--page-background);\n}\n\n.editor {\n    height: 100%;\n}\n\n.editor .center {\n    height: 100%;\n}\n\n.editor .wrapper-regulator {\n    height: 100%;\n}\n\n.player-only .center {\n    margin: 0px;\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: center;\n    gap: 0.5rem;\n    background: var(--ui-primary);\n    margin: 0px;\n    padding: 0.5rem;\n    min-width: calc(100% - 1rem);\n}\n\n.main-section {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.section {\n    width: 480px;\n    background: var(--ui-white);\n    margin: 0px;\n    padding: 0.5rem;\n    border-radius: 0.5rem;\n    border: 0.0625rem solid var(--ui-black-transparent);\n}\n\n.project-related-container {\n    box-sizing: border-box;\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    flex: 0 0 auto;\n    order: 1;\n}\n\n.project-related-section {\n    box-sizing: border-box;\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    width: 100%;\n}\n\n.project-related-section[hidden] {\n    display: none;\n}\n\n.project-related-header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    width: 100%;\n}\n\n.project-related-view-all {\n    display: inline-block;\n    color: var(--link-color);\n    cursor: pointer;\n    text-decoration: underline;\n    margin: 0;\n}\n\n.project-related-grid {\n    display: flex;\n    overflow-x: auto;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n}\n\n.project-related-card {\n    box-sizing: border-box;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    overflow: hidden;\n    cursor: pointer;\n    background-color: var(--ui-secondary);\n    width: 12rem;\n    min-width: 12rem;\n    min-height: 12rem;\n}\n\n.project-related-studio-card {\n    box-sizing: border-box;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    overflow: hidden;\n    cursor: pointer;\n    background-color: var(--ui-secondary);\n    width: 14rem;\n    min-width: 14rem;\n    min-height: 12rem;\n}\n\n.project-related-thumb-wrapper img {\n    aspect-ratio: 4 / 3;\n    width: 100%;\n    background: #f3f4f6;\n}\n\n.project-related-studio-thumb-wrapper img {\n    aspect-ratio: 3 / 2;\n    width: 100%;\n    background: #f3f4f6;\n}\n\n.project-related-info {\n    padding: 0.75rem;\n}\n\n.project-related-info h4 {\n    margin: 0 0 0.5rem 0;\n}\n\n.project-related-info p {\n    font-size: 0.85rem;\n    color: #4b5563;\n    margin: 0;\n}\n\n.project-credit {\n    display: flex;\n    align-items: center;\n    justify-content: flex-start;\n    gap: 0.5rem;\n    width: calc(480px - 1rem);\n    padding: 0.75rem 1rem;\n    text-align: left;\n}\n\n.footer {\n    padding: 10px 0;\n    border-top: 2px solid var(--ui-black-transparent);\n}\n\n.footer a {\n    font-weight: bold;\n    text-decoration: none;\n}\n\n.footer-content {\n    max-width: 600px;\n    margin: auto;\n}\n\n.footer-text {\n    text-align: center;\n    margin: 5px 0 10px 0;\n}\n\n.footer-columns {\n    display: flex;\n    justify-content: center;\n    justify-items: center;\n    flex-wrap: wrap;\n}\n\n.footer-section {\n    display: flex;\n    flex-direction: column;\n    width: 200px;\n    margin-bottom: 10px;\n}\n\n.footer-section > * {\n    margin-bottom: 10px;\n}\n\n.infobox {\n    line-height: 1.5em;\n    padding: 0.5rem;\n    margin: 5px 0 8px 0;\n    border-radius: 0.5rem;\n    border: 1px solid #b9d6ff;\n    background-color: #dbebff;\n}\n\n.infobox p {\n    margin: 4px 0;\n}\n\n.infobox a {\n    font-weight: bold;\n    text-decoration: none;\n}\n\n.unshared-update {\n    border-color: #ff52526e;\n    background-color: #ff525240;\n}\n\n.tab-list {\n    display: flex;\n    align-items: flex-end;\n    flex-shrink: 0;\n    flex-wrap: wrap;\n    gap: 0.25rem;\n    padding: 0.25rem;\n\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    font-weight: 500;\n    font-size: 0.80rem;\n\n    /* Overrides for react-tabs styling */\n    margin: 0 !important;\n    border-bottom: 0 !important;\n\n    color: var(--text-primary);\n}\n\n.tab.is-disabled {\n    display: none;\n}\n\n.tab {\n    height: calc(2.25rem * 0.9);\n    margin-bottom: 0;\n\n    border-radius: 1rem 1rem 0.5rem 0.5rem;\n    border: 1px solid var(--ui-black-transparent);\n\n    padding: 0.125rem 1.25rem 0;\n    font-size: 0.75rem;\n\n    background-color: var(--ui-tertiary);\n    color: var(--ui-text-primary-transparent);\n\n    display: flex;\n    justify-content: center;\n    align-items: center;\n\n    -webkit-user-select: none;\n\n       -moz-user-select: none;\n\n        -ms-user-select: none;\n\n            user-select: none;\n    white-space: nowrap;\n}\n\n.tab:hover {\n  background-color: var(--ui-primary);\n}\n\n.tab.is-selected {\n    height: 2.25rem;\n    color: var(--looks-secondary);\n    background-color: var(--ui-white);\n}\n\n.tab img {\n    width: 1.375rem;\n    filter: grayscale(100%);\n}\n\n[dir=\"ltr\"] .tab img {\n    margin-right: 0.125rem;\n}\n\n[dir=\"rtl\"] .tab img {\n    margin-left: 0.125rem;\n}\n\n.tab.is-selected img {\n    filter: none;\n}\n\n/* Tab style overrides from react-tabs */\n\n.tab.is-selected:after {\n    display: none;\n}\n\n.tab.is-selected:focus {\n    outline: none;\n    box-shadow: none;\n    border-color: var(--ui-black-transparent);\n}\n\n.tab.is-selected:focus:after {\n    display: none;\n}\n\n/* Body of the tabs */\n\n.tabs {\n    width: calc(480px + 1rem + 0.125rem);\n    position: relative;\n    flex-grow: 1;\n    display: flex;\n    flex-direction: column;\n}\n\n.tab-panel {\n    position: relative;\n    flex-grow: 1;\n    display: none;\n}\n\n.tab-panel.is-selected {\n    display: block;\n}\n\n.commits-container {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.commit-link {\n    text-decoration: none;\n    color: inherit;\n}\n\n.commit-item {\n    padding: 0.5rem;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n}\n\n.commit-item:hover {\n    border-color: var(--looks-secondary);\n}\n\n.commit-message {\n    font-weight: bold;\n}\n\n.commit-version {\n    background-color: var(--motion-tertiary);\n    color: var(--ui-white);\n    border: 1px solid var(--ui-black-transparent);\n    padding: 0.25rem 0.5rem;\n    margin: auto;\n    border-radius: 1rem;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.spinner {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n}\n\n.actions-grid {\n    display: flex;\n    flex-direction: column;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n}\n\n.action-content {\n    display: flex;\n    align-items: flex-start;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n}\n\n.action-avatar-container {\n    width: 2rem;\n    height: 2rem;\n    min-width: 2rem;\n    min-height: 2rem;\n}\n\n.action-avatar {\n    border-radius: calc(0.5rem / 2);\n}\n\n.action-date {\n    margin-left: auto;\n    font-size: 0.875rem;\n}\n\n.load-more-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    display: flex;\n    justify-content: center;\n}\n\n.description-field {\n    box-sizing: border-box !important;\n    width: 100% !important;\n    height: 7.5rem !important;\n    resize: none !important;\n    white-space: pre-wrap !important;\n    word-wrap: break-word !important;\n    border: 0.0625rem dashed var(--ui-black-transparent) !important;\n    border-radius: 0.5rem !important;\n    background-color: var(--project-title-inactive) !important;\n    background-clip: padding-box;\n    padding: 0.5rem !important;\n}\n\n.description-field {\n    color: var(--text-primary) !important;\n    font-weight: bold !important;\n    font-size: .8rem !important;\n}\n\n.description-field::-ms-input-placeholder {\n    color: var(--text-primary) !important;\n    opacity: 0.8 !important;\n    font-weight: normal !important;\n    font-size: .8rem !important;\n    font-style: italic !important;\n}\n\n.description-field::placeholder {\n    color: var(--text-primary) !important;\n    opacity: 0.8 !important;\n    font-weight: normal !important;\n    font-size: .8rem !important;\n    font-style: italic !important;\n}\n\n.description-field:hover {\n    background-color: var(--project-title-hover) !important;\n    border-color: var(--ui-black-transparent) !important; /* dont use hover border from custom input */\n}\n"],"sourceRoot":""}]);
// Exports
var container = `interface_container_uYA1D`;
var editor = `interface_editor_lI2gX`;
var center = `interface_center_rSxMk`;
var _1 = `interface_wrapper-regulator_I3Lbn`;

var wrapperRegulator = `interface_wrapper-regulator_I3Lbn`;
var _2 = `interface_player-only__MGmB`;

var playerOnly = `interface_player-only__MGmB`;
var _3 = `interface_main-section_wleeI`;

var mainSection = `interface_main-section_wleeI`;
var section = `interface_section_sBMjS`;
var _4 = `interface_project-related-container_Fc4M5`;

var projectRelatedContainer = `interface_project-related-container_Fc4M5`;
var _5 = `interface_project-related-section_lOqHj`;

var projectRelatedSection = `interface_project-related-section_lOqHj`;
var _6 = `interface_project-related-header_gdRnc`;

var projectRelatedHeader = `interface_project-related-header_gdRnc`;
var _7 = `interface_project-related-view-all_crNoS`;

var projectRelatedViewAll = `interface_project-related-view-all_crNoS`;
var _8 = `interface_project-related-grid_dFhVB`;

var projectRelatedGrid = `interface_project-related-grid_dFhVB`;
var _9 = `interface_project-related-card_sTCen`;

var projectRelatedCard = `interface_project-related-card_sTCen`;
var _a = `interface_project-related-studio-card_Fv3xX`;

var projectRelatedStudioCard = `interface_project-related-studio-card_Fv3xX`;
var _b = `interface_project-related-thumb-wrapper_rRgIV`;

var projectRelatedThumbWrapper = `interface_project-related-thumb-wrapper_rRgIV`;
var _c = `interface_project-related-studio-thumb-wrapper_IcQML`;

var projectRelatedStudioThumbWrapper = `interface_project-related-studio-thumb-wrapper_IcQML`;
var _d = `interface_project-related-info_nDzrf`;

var projectRelatedInfo = `interface_project-related-info_nDzrf`;
var _e = `interface_project-credit_NDLn6`;

var projectCredit = `interface_project-credit_NDLn6`;
var footer = `interface_footer_dLhK2`;
var _f = `interface_footer-content_KvTod`;

var footerContent = `interface_footer-content_KvTod`;
var _10 = `interface_footer-text_kFpVx`;

var footerText = `interface_footer-text_kFpVx`;
var _11 = `interface_footer-columns_tcZeb`;

var footerColumns = `interface_footer-columns_tcZeb`;
var _12 = `interface_footer-section_FdP5t`;

var footerSection = `interface_footer-section_FdP5t`;
var infobox = `interface_infobox_AbZXo`;
var _13 = `interface_unshared-update_wZeR8`;

var unsharedUpdate = `interface_unshared-update_wZeR8`;
var _14 = `interface_tab-list_wzzLc`;

var tabList = `interface_tab-list_wzzLc`;
var tab = `interface_tab_n50zb`;
var _15 = `interface_is-disabled_dSNZp`;

var isDisabled = `interface_is-disabled_dSNZp`;
var _16 = `interface_is-selected_sX9wX`;

var isSelected = `interface_is-selected_sX9wX`;
var tabs = `interface_tabs_cPLS6`;
var _17 = `interface_tab-panel__8HLa`;

var tabPanel = `interface_tab-panel__8HLa`;
var _18 = `interface_commits-container_L47R7`;

var commitsContainer = `interface_commits-container_L47R7`;
var _19 = `interface_commit-link_Kr66c`;

var commitLink = `interface_commit-link_Kr66c`;
var _1a = `interface_commit-item_Me2E8`;

var commitItem = `interface_commit-item_Me2E8`;
var _1b = `interface_commit-message_GzHID`;

var commitMessage = `interface_commit-message_GzHID`;
var _1c = `interface_commit-version_ywNg3`;

var commitVersion = `interface_commit-version_ywNg3`;
var spinner = `interface_spinner_kLchm`;
var _1d = `interface_actions-grid_YaEbv`;

var actionsGrid = `interface_actions-grid_YaEbv`;
var _1e = `interface_action-content_kiKJY`;

var actionContent = `interface_action-content_kiKJY`;
var _1f = `interface_action-avatar-container_jVwzv`;

var actionAvatarContainer = `interface_action-avatar-container_jVwzv`;
var _20 = `interface_action-avatar_Bt5Yx`;

var actionAvatar = `interface_action-avatar_Bt5Yx`;
var _21 = `interface_action-date_kYI_8`;

var actionDate = `interface_action-date_kYI_8`;
var _22 = `interface_load-more-button_WlIvm`;

var loadMoreButton = `interface_load-more-button_WlIvm`;
var _23 = `interface_description-field_ccK8S`;

var descriptionField = `interface_description-field_ccK8S`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/file-loader/dist/cjs.js?name=sw.js!./src/playground/service-worker.js"
/*!********************************************************************************************!*\
  !*** ./node_modules/file-loader/dist/cjs.js?name=sw.js!./src/playground/service-worker.js ***!
  \********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "sw.js");

/***/ },

/***/ "./node_modules/lodash/_Symbol.js"
/*!****************************************!*\
  !*** ./node_modules/lodash/_Symbol.js ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var root = __webpack_require__(/*! ./_root */ "./node_modules/lodash/_root.js");

/** Built-in value references. */
var Symbol = root.Symbol;

module.exports = Symbol;


/***/ },

/***/ "./node_modules/lodash/_arrayMap.js"
/*!******************************************!*\
  !*** ./node_modules/lodash/_arrayMap.js ***!
  \******************************************/
(module) {

/**
 * A specialized version of `_.map` for arrays without support for iteratee
 * shorthands.
 *
 * @private
 * @param {Array} [array] The array to iterate over.
 * @param {Function} iteratee The function invoked per iteration.
 * @returns {Array} Returns the new mapped array.
 */
function arrayMap(array, iteratee) {
  var index = -1,
      length = array == null ? 0 : array.length,
      result = Array(length);

  while (++index < length) {
    result[index] = iteratee(array[index], index, array);
  }
  return result;
}

module.exports = arrayMap;


/***/ },

/***/ "./node_modules/lodash/_arrayPush.js"
/*!*******************************************!*\
  !*** ./node_modules/lodash/_arrayPush.js ***!
  \*******************************************/
(module) {

/**
 * Appends the elements of `values` to `array`.
 *
 * @private
 * @param {Array} array The array to modify.
 * @param {Array} values The values to append.
 * @returns {Array} Returns `array`.
 */
function arrayPush(array, values) {
  var index = -1,
      length = values.length,
      offset = array.length;

  while (++index < length) {
    array[offset + index] = values[index];
  }
  return array;
}

module.exports = arrayPush;


/***/ },

/***/ "./node_modules/lodash/_baseFlatten.js"
/*!*********************************************!*\
  !*** ./node_modules/lodash/_baseFlatten.js ***!
  \*********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var arrayPush = __webpack_require__(/*! ./_arrayPush */ "./node_modules/lodash/_arrayPush.js"),
    isFlattenable = __webpack_require__(/*! ./_isFlattenable */ "./node_modules/lodash/_isFlattenable.js");

/**
 * The base implementation of `_.flatten` with support for restricting flattening.
 *
 * @private
 * @param {Array} array The array to flatten.
 * @param {number} depth The maximum recursion depth.
 * @param {boolean} [predicate=isFlattenable] The function invoked per iteration.
 * @param {boolean} [isStrict] Restrict to values that pass `predicate` checks.
 * @param {Array} [result=[]] The initial result value.
 * @returns {Array} Returns the new flattened array.
 */
function baseFlatten(array, depth, predicate, isStrict, result) {
  var index = -1,
      length = array.length;

  predicate || (predicate = isFlattenable);
  result || (result = []);

  while (++index < length) {
    var value = array[index];
    if (depth > 0 && predicate(value)) {
      if (depth > 1) {
        // Recursively flatten arrays (susceptible to call stack limits).
        baseFlatten(value, depth - 1, predicate, isStrict, result);
      } else {
        arrayPush(result, value);
      }
    } else if (!isStrict) {
      result[result.length] = value;
    }
  }
  return result;
}

module.exports = baseFlatten;


/***/ },

/***/ "./node_modules/lodash/_baseGetTag.js"
/*!********************************************!*\
  !*** ./node_modules/lodash/_baseGetTag.js ***!
  \********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var Symbol = __webpack_require__(/*! ./_Symbol */ "./node_modules/lodash/_Symbol.js"),
    getRawTag = __webpack_require__(/*! ./_getRawTag */ "./node_modules/lodash/_getRawTag.js"),
    objectToString = __webpack_require__(/*! ./_objectToString */ "./node_modules/lodash/_objectToString.js");

/** `Object#toString` result references. */
var nullTag = '[object Null]',
    undefinedTag = '[object Undefined]';

/** Built-in value references. */
var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

/**
 * The base implementation of `getTag` without fallbacks for buggy environments.
 *
 * @private
 * @param {*} value The value to query.
 * @returns {string} Returns the `toStringTag`.
 */
function baseGetTag(value) {
  if (value == null) {
    return value === undefined ? undefinedTag : nullTag;
  }
  return (symToStringTag && symToStringTag in Object(value))
    ? getRawTag(value)
    : objectToString(value);
}

module.exports = baseGetTag;


/***/ },

/***/ "./node_modules/lodash/_baseIsArguments.js"
/*!*************************************************!*\
  !*** ./node_modules/lodash/_baseIsArguments.js ***!
  \*************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var baseGetTag = __webpack_require__(/*! ./_baseGetTag */ "./node_modules/lodash/_baseGetTag.js"),
    isObjectLike = __webpack_require__(/*! ./isObjectLike */ "./node_modules/lodash/isObjectLike.js");

/** `Object#toString` result references. */
var argsTag = '[object Arguments]';

/**
 * The base implementation of `_.isArguments`.
 *
 * @private
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is an `arguments` object,
 */
function baseIsArguments(value) {
  return isObjectLike(value) && baseGetTag(value) == argsTag;
}

module.exports = baseIsArguments;


/***/ },

/***/ "./node_modules/lodash/_baseIsRegExp.js"
/*!**********************************************!*\
  !*** ./node_modules/lodash/_baseIsRegExp.js ***!
  \**********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var baseGetTag = __webpack_require__(/*! ./_baseGetTag */ "./node_modules/lodash/_baseGetTag.js"),
    isObjectLike = __webpack_require__(/*! ./isObjectLike */ "./node_modules/lodash/isObjectLike.js");

/** `Object#toString` result references. */
var regexpTag = '[object RegExp]';

/**
 * The base implementation of `_.isRegExp` without Node.js optimizations.
 *
 * @private
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a regexp, else `false`.
 */
function baseIsRegExp(value) {
  return isObjectLike(value) && baseGetTag(value) == regexpTag;
}

module.exports = baseIsRegExp;


/***/ },

/***/ "./node_modules/lodash/_baseToString.js"
/*!**********************************************!*\
  !*** ./node_modules/lodash/_baseToString.js ***!
  \**********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var Symbol = __webpack_require__(/*! ./_Symbol */ "./node_modules/lodash/_Symbol.js"),
    arrayMap = __webpack_require__(/*! ./_arrayMap */ "./node_modules/lodash/_arrayMap.js"),
    isArray = __webpack_require__(/*! ./isArray */ "./node_modules/lodash/isArray.js"),
    isSymbol = __webpack_require__(/*! ./isSymbol */ "./node_modules/lodash/isSymbol.js");

/** Used as references for various `Number` constants. */
var INFINITY = 1 / 0;

/** Used to convert symbols to primitives and strings. */
var symbolProto = Symbol ? Symbol.prototype : undefined,
    symbolToString = symbolProto ? symbolProto.toString : undefined;

/**
 * The base implementation of `_.toString` which doesn't convert nullish
 * values to empty strings.
 *
 * @private
 * @param {*} value The value to process.
 * @returns {string} Returns the string.
 */
function baseToString(value) {
  // Exit early for strings to avoid a performance hit in some environments.
  if (typeof value == 'string') {
    return value;
  }
  if (isArray(value)) {
    // Recursively convert values (susceptible to call stack limits).
    return arrayMap(value, baseToString) + '';
  }
  if (isSymbol(value)) {
    return symbolToString ? symbolToString.call(value) : '';
  }
  var result = (value + '');
  return (result == '0' && (1 / value) == -INFINITY) ? '-0' : result;
}

module.exports = baseToString;


/***/ },

/***/ "./node_modules/lodash/_baseUnary.js"
/*!*******************************************!*\
  !*** ./node_modules/lodash/_baseUnary.js ***!
  \*******************************************/
(module) {

/**
 * The base implementation of `_.unary` without support for storing metadata.
 *
 * @private
 * @param {Function} func The function to cap arguments for.
 * @returns {Function} Returns the new capped function.
 */
function baseUnary(func) {
  return function(value) {
    return func(value);
  };
}

module.exports = baseUnary;


/***/ },

/***/ "./node_modules/lodash/_freeGlobal.js"
/*!********************************************!*\
  !*** ./node_modules/lodash/_freeGlobal.js ***!
  \********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

/** Detect free variable `global` from Node.js. */
var freeGlobal = typeof __webpack_require__.g == 'object' && __webpack_require__.g && __webpack_require__.g.Object === Object && __webpack_require__.g;

module.exports = freeGlobal;


/***/ },

/***/ "./node_modules/lodash/_getRawTag.js"
/*!*******************************************!*\
  !*** ./node_modules/lodash/_getRawTag.js ***!
  \*******************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var Symbol = __webpack_require__(/*! ./_Symbol */ "./node_modules/lodash/_Symbol.js");

/** Used for built-in method references. */
var objectProto = Object.prototype;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/**
 * Used to resolve the
 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
 * of values.
 */
var nativeObjectToString = objectProto.toString;

/** Built-in value references. */
var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

/**
 * A specialized version of `baseGetTag` which ignores `Symbol.toStringTag` values.
 *
 * @private
 * @param {*} value The value to query.
 * @returns {string} Returns the raw `toStringTag`.
 */
function getRawTag(value) {
  var isOwn = hasOwnProperty.call(value, symToStringTag),
      tag = value[symToStringTag];

  try {
    value[symToStringTag] = undefined;
    var unmasked = true;
  } catch (e) {}

  var result = nativeObjectToString.call(value);
  if (unmasked) {
    if (isOwn) {
      value[symToStringTag] = tag;
    } else {
      delete value[symToStringTag];
    }
  }
  return result;
}

module.exports = getRawTag;


/***/ },

/***/ "./node_modules/lodash/_isFlattenable.js"
/*!***********************************************!*\
  !*** ./node_modules/lodash/_isFlattenable.js ***!
  \***********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var Symbol = __webpack_require__(/*! ./_Symbol */ "./node_modules/lodash/_Symbol.js"),
    isArguments = __webpack_require__(/*! ./isArguments */ "./node_modules/lodash/isArguments.js"),
    isArray = __webpack_require__(/*! ./isArray */ "./node_modules/lodash/isArray.js");

/** Built-in value references. */
var spreadableSymbol = Symbol ? Symbol.isConcatSpreadable : undefined;

/**
 * Checks if `value` is a flattenable `arguments` object or array.
 *
 * @private
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is flattenable, else `false`.
 */
function isFlattenable(value) {
  return isArray(value) || isArguments(value) ||
    !!(spreadableSymbol && value && value[spreadableSymbol]);
}

module.exports = isFlattenable;


/***/ },

/***/ "./node_modules/lodash/_nodeUtil.js"
/*!******************************************!*\
  !*** ./node_modules/lodash/_nodeUtil.js ***!
  \******************************************/
(module, exports, __webpack_require__) {

/* module decorator */ module = __webpack_require__.nmd(module);
var freeGlobal = __webpack_require__(/*! ./_freeGlobal */ "./node_modules/lodash/_freeGlobal.js");

/** Detect free variable `exports`. */
var freeExports =  true && exports && !exports.nodeType && exports;

/** Detect free variable `module`. */
var freeModule = freeExports && "object" == 'object' && module && !module.nodeType && module;

/** Detect the popular CommonJS extension `module.exports`. */
var moduleExports = freeModule && freeModule.exports === freeExports;

/** Detect free variable `process` from Node.js. */
var freeProcess = moduleExports && freeGlobal.process;

/** Used to access faster Node.js helpers. */
var nodeUtil = (function() {
  try {
    // Use `util.types` for Node.js 10+.
    var types = freeModule && freeModule.require && freeModule.require('util').types;

    if (types) {
      return types;
    }

    // Legacy `process.binding('util')` for Node.js < 10.
    return freeProcess && freeProcess.binding && freeProcess.binding('util');
  } catch (e) {}
}());

module.exports = nodeUtil;


/***/ },

/***/ "./node_modules/lodash/_objectToString.js"
/*!************************************************!*\
  !*** ./node_modules/lodash/_objectToString.js ***!
  \************************************************/
(module) {

/** Used for built-in method references. */
var objectProto = Object.prototype;

/**
 * Used to resolve the
 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
 * of values.
 */
var nativeObjectToString = objectProto.toString;

/**
 * Converts `value` to a string using `Object.prototype.toString`.
 *
 * @private
 * @param {*} value The value to convert.
 * @returns {string} Returns the converted string.
 */
function objectToString(value) {
  return nativeObjectToString.call(value);
}

module.exports = objectToString;


/***/ },

/***/ "./node_modules/lodash/_root.js"
/*!**************************************!*\
  !*** ./node_modules/lodash/_root.js ***!
  \**************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var freeGlobal = __webpack_require__(/*! ./_freeGlobal */ "./node_modules/lodash/_freeGlobal.js");

/** Detect free variable `self`. */
var freeSelf = typeof self == 'object' && self && self.Object === Object && self;

/** Used as a reference to the global object. */
var root = freeGlobal || freeSelf || Function('return this')();

module.exports = root;


/***/ },

/***/ "./node_modules/lodash/escapeRegExp.js"
/*!*********************************************!*\
  !*** ./node_modules/lodash/escapeRegExp.js ***!
  \*********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var toString = __webpack_require__(/*! ./toString */ "./node_modules/lodash/toString.js");

/**
 * Used to match `RegExp`
 * [syntax characters](http://ecma-international.org/ecma-262/7.0/#sec-patterns).
 */
var reRegExpChar = /[\\^$.*+?()[\]{}|]/g,
    reHasRegExpChar = RegExp(reRegExpChar.source);

/**
 * Escapes the `RegExp` special characters "^", "$", "\", ".", "*", "+",
 * "?", "(", ")", "[", "]", "{", "}", and "|" in `string`.
 *
 * @static
 * @memberOf _
 * @since 3.0.0
 * @category String
 * @param {string} [string=''] The string to escape.
 * @returns {string} Returns the escaped string.
 * @example
 *
 * _.escapeRegExp('[lodash](https://lodash.com/)');
 * // => '\[lodash\]\(https://lodash\.com/\)'
 */
function escapeRegExp(string) {
  string = toString(string);
  return (string && reHasRegExpChar.test(string))
    ? string.replace(reRegExpChar, '\\$&')
    : string;
}

module.exports = escapeRegExp;


/***/ },

/***/ "./node_modules/lodash/flatten.js"
/*!****************************************!*\
  !*** ./node_modules/lodash/flatten.js ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var baseFlatten = __webpack_require__(/*! ./_baseFlatten */ "./node_modules/lodash/_baseFlatten.js");

/**
 * Flattens `array` a single level deep.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Array
 * @param {Array} array The array to flatten.
 * @returns {Array} Returns the new flattened array.
 * @example
 *
 * _.flatten([1, [2, [3, [4]], 5]]);
 * // => [1, 2, [3, [4]], 5]
 */
function flatten(array) {
  var length = array == null ? 0 : array.length;
  return length ? baseFlatten(array, 1) : [];
}

module.exports = flatten;


/***/ },

/***/ "./node_modules/lodash/isArguments.js"
/*!********************************************!*\
  !*** ./node_modules/lodash/isArguments.js ***!
  \********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var baseIsArguments = __webpack_require__(/*! ./_baseIsArguments */ "./node_modules/lodash/_baseIsArguments.js"),
    isObjectLike = __webpack_require__(/*! ./isObjectLike */ "./node_modules/lodash/isObjectLike.js");

/** Used for built-in method references. */
var objectProto = Object.prototype;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/** Built-in value references. */
var propertyIsEnumerable = objectProto.propertyIsEnumerable;

/**
 * Checks if `value` is likely an `arguments` object.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is an `arguments` object,
 *  else `false`.
 * @example
 *
 * _.isArguments(function() { return arguments; }());
 * // => true
 *
 * _.isArguments([1, 2, 3]);
 * // => false
 */
var isArguments = baseIsArguments(function() { return arguments; }()) ? baseIsArguments : function(value) {
  return isObjectLike(value) && hasOwnProperty.call(value, 'callee') &&
    !propertyIsEnumerable.call(value, 'callee');
};

module.exports = isArguments;


/***/ },

/***/ "./node_modules/lodash/isArray.js"
/*!****************************************!*\
  !*** ./node_modules/lodash/isArray.js ***!
  \****************************************/
(module) {

/**
 * Checks if `value` is classified as an `Array` object.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is an array, else `false`.
 * @example
 *
 * _.isArray([1, 2, 3]);
 * // => true
 *
 * _.isArray(document.body.children);
 * // => false
 *
 * _.isArray('abc');
 * // => false
 *
 * _.isArray(_.noop);
 * // => false
 */
var isArray = Array.isArray;

module.exports = isArray;


/***/ },

/***/ "./node_modules/lodash/isObjectLike.js"
/*!*********************************************!*\
  !*** ./node_modules/lodash/isObjectLike.js ***!
  \*********************************************/
(module) {

/**
 * Checks if `value` is object-like. A value is object-like if it's not `null`
 * and has a `typeof` result of "object".
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is object-like, else `false`.
 * @example
 *
 * _.isObjectLike({});
 * // => true
 *
 * _.isObjectLike([1, 2, 3]);
 * // => true
 *
 * _.isObjectLike(_.noop);
 * // => false
 *
 * _.isObjectLike(null);
 * // => false
 */
function isObjectLike(value) {
  return value != null && typeof value == 'object';
}

module.exports = isObjectLike;


/***/ },

/***/ "./node_modules/lodash/isRegExp.js"
/*!*****************************************!*\
  !*** ./node_modules/lodash/isRegExp.js ***!
  \*****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var baseIsRegExp = __webpack_require__(/*! ./_baseIsRegExp */ "./node_modules/lodash/_baseIsRegExp.js"),
    baseUnary = __webpack_require__(/*! ./_baseUnary */ "./node_modules/lodash/_baseUnary.js"),
    nodeUtil = __webpack_require__(/*! ./_nodeUtil */ "./node_modules/lodash/_nodeUtil.js");

/* Node.js helper references. */
var nodeIsRegExp = nodeUtil && nodeUtil.isRegExp;

/**
 * Checks if `value` is classified as a `RegExp` object.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a regexp, else `false`.
 * @example
 *
 * _.isRegExp(/abc/);
 * // => true
 *
 * _.isRegExp('/abc/');
 * // => false
 */
var isRegExp = nodeIsRegExp ? baseUnary(nodeIsRegExp) : baseIsRegExp;

module.exports = isRegExp;


/***/ },

/***/ "./node_modules/lodash/isString.js"
/*!*****************************************!*\
  !*** ./node_modules/lodash/isString.js ***!
  \*****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var baseGetTag = __webpack_require__(/*! ./_baseGetTag */ "./node_modules/lodash/_baseGetTag.js"),
    isArray = __webpack_require__(/*! ./isArray */ "./node_modules/lodash/isArray.js"),
    isObjectLike = __webpack_require__(/*! ./isObjectLike */ "./node_modules/lodash/isObjectLike.js");

/** `Object#toString` result references. */
var stringTag = '[object String]';

/**
 * Checks if `value` is classified as a `String` primitive or object.
 *
 * @static
 * @since 0.1.0
 * @memberOf _
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a string, else `false`.
 * @example
 *
 * _.isString('abc');
 * // => true
 *
 * _.isString(1);
 * // => false
 */
function isString(value) {
  return typeof value == 'string' ||
    (!isArray(value) && isObjectLike(value) && baseGetTag(value) == stringTag);
}

module.exports = isString;


/***/ },

/***/ "./node_modules/lodash/isSymbol.js"
/*!*****************************************!*\
  !*** ./node_modules/lodash/isSymbol.js ***!
  \*****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var baseGetTag = __webpack_require__(/*! ./_baseGetTag */ "./node_modules/lodash/_baseGetTag.js"),
    isObjectLike = __webpack_require__(/*! ./isObjectLike */ "./node_modules/lodash/isObjectLike.js");

/** `Object#toString` result references. */
var symbolTag = '[object Symbol]';

/**
 * Checks if `value` is classified as a `Symbol` primitive or object.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
 * @example
 *
 * _.isSymbol(Symbol.iterator);
 * // => true
 *
 * _.isSymbol('abc');
 * // => false
 */
function isSymbol(value) {
  return typeof value == 'symbol' ||
    (isObjectLike(value) && baseGetTag(value) == symbolTag);
}

module.exports = isSymbol;


/***/ },

/***/ "./node_modules/lodash/toString.js"
/*!*****************************************!*\
  !*** ./node_modules/lodash/toString.js ***!
  \*****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var baseToString = __webpack_require__(/*! ./_baseToString */ "./node_modules/lodash/_baseToString.js");

/**
 * Converts `value` to a string. An empty string is returned for `null`
 * and `undefined` values. The sign of `-0` is preserved.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to convert.
 * @returns {string} Returns the converted string.
 * @example
 *
 * _.toString(null);
 * // => ''
 *
 * _.toString(-0);
 * // => '-0'
 *
 * _.toString([1, 2, 3]);
 * // => '1,2,3'
 */
function toString(value) {
  return value == null ? '' : baseToString(value);
}

module.exports = toString;


/***/ },

/***/ "./node_modules/react-string-replace/index.js"
/*!****************************************************!*\
  !*** ./node_modules/react-string-replace/index.js ***!
  \****************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

/* eslint-disable vars-on-top, no-var, prefer-template */
var isRegExp = __webpack_require__(/*! lodash/isRegExp */ "./node_modules/lodash/isRegExp.js");
var escapeRegExp = __webpack_require__(/*! lodash/escapeRegExp */ "./node_modules/lodash/escapeRegExp.js");
var isString = __webpack_require__(/*! lodash/isString */ "./node_modules/lodash/isString.js");
var flatten = __webpack_require__(/*! lodash/flatten */ "./node_modules/lodash/flatten.js");

/**
 * Given a string, replace every substring that is matched by the `match` regex
 * with the result of calling `fn` on matched substring. The result will be an
 * array with all odd indexed elements containing the replacements. The primary
 * use case is similar to using String.prototype.replace except for React.
 *
 * React will happily render an array as children of a react element, which
 * makes this approach very useful for tasks like surrounding certain text
 * within a string with react elements.
 *
 * Example:
 * matchReplace(
 *   'Emphasize all phone numbers like 884-555-4443.',
 *   /([\d|-]+)/g,
 *   (number, i) => <strong key={i}>{number}</strong>
 * );
 * // => ['Emphasize all phone numbers like ', <strong>884-555-4443</strong>, '.'
 *
 * @param {string} str
 * @param {regexp|str} match Must contain a matching group
 * @param {function} fn
 * @return {array}
 */
function replaceString(str, match, fn) {
  var curCharStart = 0;
  var curCharLen = 0;

  if (str === '') {
    return str;
  } else if (!str || !isString(str)) {
    throw new TypeError('First argument to react-string-replace#replaceString must be a string');
  }

  var re = match;

  if (!isRegExp(re)) {
    re = new RegExp('(' + escapeRegExp(re) + ')', 'gi');
  }

  var result = str.split(re);

  // Apply fn to all odd elements
  for (var i = 1, length = result.length; i < length; i += 2) {
    curCharLen = result[i].length;
    curCharStart += result[i - 1].length;
    result[i] = fn(result[i], i, curCharStart);
    curCharStart += curCharLen;
  }

  return result;
}

module.exports = function reactStringReplace(source, match, fn) {
  if (!Array.isArray(source)) source = [source];

  return flatten(source.map(function(x) {
    return isString(x) ? replaceString(x, match, fn) : x;
  }));
};


/***/ },

/***/ "./src/components/dash-comments/comments.css"
/*!***************************************************!*\
  !*** ./src/components/dash-comments/comments.css ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   actions: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.actions),
/* harmony export */   avatar: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.avatar),
/* harmony export */   "avatar-container": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["avatar-container"]),
/* harmony export */   avatarContainer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.avatarContainer),
/* harmony export */   body: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.body),
/* harmony export */   bubble: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.bubble),
/* harmony export */   button: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.button),
/* harmony export */   comment: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.comment),
/* harmony export */   "comment-actions": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["comment-actions"]),
/* harmony export */   commentActions: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.commentActions),
/* harmony export */   compose: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.compose),
/* harmony export */   content: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.content),
/* harmony export */   counter: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.counter),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "delete-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["delete-button"]),
/* harmony export */   "delete-icon": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["delete-icon"]),
/* harmony export */   deleteButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.deleteButton),
/* harmony export */   deleteIcon: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.deleteIcon),
/* harmony export */   input: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.input),
/* harmony export */   list: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.list),
/* harmony export */   metadata: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.metadata),
/* harmony export */   replies: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.replies),
/* harmony export */   "reply-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["reply-button"]),
/* harmony export */   "reply-label": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["reply-label"]),
/* harmony export */   replyButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.replyButton),
/* harmony export */   replyLabel: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.replyLabel),
/* harmony export */   "secondary-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["secondary-button"]),
/* harmony export */   secondaryButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__.secondaryButton)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./comments.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-comments/comments.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_comments_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/dash-featured-projects/featured-projects.css"
/*!*********************************************************************!*\
  !*** ./src/components/dash-featured-projects/featured-projects.css ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "featured-projects-author": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-author"]),
/* harmony export */   "featured-projects-error": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-error"]),
/* harmony export */   "featured-projects-list": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-list"]),
/* harmony export */   "featured-projects-loaded": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-loaded"]),
/* harmony export */   "featured-projects-placeholder": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-placeholder"]),
/* harmony export */   "featured-projects-placeholder-thumbnail": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-placeholder-thumbnail"]),
/* harmony export */   "featured-projects-project": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-project"]),
/* harmony export */   "featured-projects-root": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-root"]),
/* harmony export */   "featured-projects-thumbnail": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-thumbnail"]),
/* harmony export */   "featured-projects-title": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["featured-projects-title"]),
/* harmony export */   featuredProjectsAuthor: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsAuthor),
/* harmony export */   featuredProjectsError: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsError),
/* harmony export */   featuredProjectsList: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsList),
/* harmony export */   featuredProjectsLoaded: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsLoaded),
/* harmony export */   featuredProjectsPlaceholder: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsPlaceholder),
/* harmony export */   featuredProjectsPlaceholderThumbnail: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsPlaceholderThumbnail),
/* harmony export */   featuredProjectsProject: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsProject),
/* harmony export */   featuredProjectsRoot: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsRoot),
/* harmony export */   featuredProjectsThumbnail: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsThumbnail),
/* harmony export */   featuredProjectsTitle: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.featuredProjectsTitle),
/* harmony export */   wrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.wrapper)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./featured-projects.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-featured-projects/featured-projects.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/dash-stage-footer/stage-footer.css"
/*!***********************************************************!*\
  !*** ./src/components/dash-stage-footer/stage-footer.css ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "fire-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["fire-button"]),
/* harmony export */   "fire-reaction-icon": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["fire-reaction-icon"]),
/* harmony export */   "fire-reaction-off-icon": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["fire-reaction-off-icon"]),
/* harmony export */   fireButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__.fireButton),
/* harmony export */   fireReactionIcon: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__.fireReactionIcon),
/* harmony export */   fireReactionOffIcon: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__.fireReactionOffIcon),
/* harmony export */   "footer-buttons-row": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["footer-buttons-row"]),
/* harmony export */   footerButtonsRow: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__.footerButtonsRow),
/* harmony export */   "stage-footer-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["stage-footer-wrapper"]),
/* harmony export */   stageFooterWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__.stageFooterWrapper),
/* harmony export */   "views-count": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["views-count"]),
/* harmony export */   "views-icon": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["views-icon"]),
/* harmony export */   viewsCount: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__.viewsCount),
/* harmony export */   viewsIcon: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__.viewsIcon)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./stage-footer.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/dash-stage-footer/stage-footer.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_stage_footer_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/tw-cloud-variable-badge/cloud-variable-badge.css"
/*!*************************************************************************!*\
  !*** ./src/components/tw-cloud-variable-badge/cloud-variable-badge.css ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   badge: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.badge),
/* harmony export */   "cloud-icon": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__["cloud-icon"]),
/* harmony export */   cloudIcon: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.cloudIcon),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   selected: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.selected),
/* harmony export */   server: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.server),
/* harmony export */   servers: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.servers),
/* harmony export */   title: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__.title)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./cloud-variable-badge.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-cloud-variable-badge/cloud-variable-badge.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_cloud_variable_badge_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/tw-description/description.css"
/*!*******************************************************!*\
  !*** ./src/components/tw-description/description.css ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   description: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__.description),
/* harmony export */   divider: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__.divider),
/* harmony export */   header: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__.header),
/* harmony export */   "project-link": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__["project-link"]),
/* harmony export */   projectLink: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__.projectLink)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./description.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-description/description.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_description_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/tw-featured-projects/featured-projects.css"
/*!*******************************************************************!*\
  !*** ./src/components/tw-featured-projects/featured-projects.css ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   container: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   footer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.footer),
/* harmony export */   opened: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.opened),
/* harmony export */   "opener-container": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["opener-container"]),
/* harmony export */   "opener-content": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["opener-content"]),
/* harmony export */   openerContainer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.openerContainer),
/* harmony export */   openerContent: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.openerContent),
/* harmony export */   projects: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.projects),
/* harmony export */   transition: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__.transition)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./featured-projects.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-featured-projects/featured-projects.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_featured_projects_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/tw-invalid-embed/invalid-embed.css"
/*!***********************************************************!*\
  !*** ./src/components/tw-invalid-embed/invalid-embed.css ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   code: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_invalid_embed_css__WEBPACK_IMPORTED_MODULE_6__.code),
/* harmony export */   container: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_invalid_embed_css__WEBPACK_IMPORTED_MODULE_6__.container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   emphasis: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_invalid_embed_css__WEBPACK_IMPORTED_MODULE_6__.emphasis)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_invalid_embed_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./invalid-embed.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-invalid-embed/invalid-embed.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_invalid_embed_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_invalid_embed_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_invalid_embed_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_invalid_embed_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/tw-project-input/project-input.css"
/*!***********************************************************!*\
  !*** ./src/components/tw-project-input/project-input.css ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   input: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_project_input_css__WEBPACK_IMPORTED_MODULE_6__.input),
/* harmony export */   tooltip: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_project_input_css__WEBPACK_IMPORTED_MODULE_6__.tooltip)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_project_input_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./project-input.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/components/tw-project-input/project-input.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_project_input_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_project_input_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_project_input_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_project_input_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/lib/decorate-text.css"
/*!***********************************!*\
  !*** ./src/lib/decorate-text.css ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   emoji: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_decorate_text_css__WEBPACK_IMPORTED_MODULE_6__.emoji)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_decorate_text_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./decorate-text.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/lib/decorate-text.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_decorate_text_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_decorate_text_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_decorate_text_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_decorate_text_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/playground/interface.css"
/*!**************************************!*\
  !*** ./src/playground/interface.css ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "action-avatar": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["action-avatar"]),
/* harmony export */   "action-avatar-container": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["action-avatar-container"]),
/* harmony export */   "action-content": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["action-content"]),
/* harmony export */   "action-date": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["action-date"]),
/* harmony export */   actionAvatar: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.actionAvatar),
/* harmony export */   actionAvatarContainer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.actionAvatarContainer),
/* harmony export */   actionContent: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.actionContent),
/* harmony export */   actionDate: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.actionDate),
/* harmony export */   "actions-grid": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["actions-grid"]),
/* harmony export */   actionsGrid: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.actionsGrid),
/* harmony export */   center: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.center),
/* harmony export */   "commit-item": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["commit-item"]),
/* harmony export */   "commit-link": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["commit-link"]),
/* harmony export */   "commit-message": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["commit-message"]),
/* harmony export */   "commit-version": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["commit-version"]),
/* harmony export */   commitItem: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.commitItem),
/* harmony export */   commitLink: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.commitLink),
/* harmony export */   commitMessage: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.commitMessage),
/* harmony export */   commitVersion: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.commitVersion),
/* harmony export */   "commits-container": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["commits-container"]),
/* harmony export */   commitsContainer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.commitsContainer),
/* harmony export */   container: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "description-field": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["description-field"]),
/* harmony export */   descriptionField: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.descriptionField),
/* harmony export */   editor: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.editor),
/* harmony export */   footer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.footer),
/* harmony export */   "footer-columns": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["footer-columns"]),
/* harmony export */   "footer-content": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["footer-content"]),
/* harmony export */   "footer-section": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["footer-section"]),
/* harmony export */   "footer-text": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["footer-text"]),
/* harmony export */   footerColumns: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.footerColumns),
/* harmony export */   footerContent: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.footerContent),
/* harmony export */   footerSection: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.footerSection),
/* harmony export */   footerText: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.footerText),
/* harmony export */   infobox: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.infobox),
/* harmony export */   "is-disabled": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["is-disabled"]),
/* harmony export */   "is-selected": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["is-selected"]),
/* harmony export */   isDisabled: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.isDisabled),
/* harmony export */   isSelected: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.isSelected),
/* harmony export */   "load-more-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["load-more-button"]),
/* harmony export */   loadMoreButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.loadMoreButton),
/* harmony export */   "main-section": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["main-section"]),
/* harmony export */   mainSection: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.mainSection),
/* harmony export */   "player-only": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["player-only"]),
/* harmony export */   playerOnly: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.playerOnly),
/* harmony export */   "project-credit": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-credit"]),
/* harmony export */   "project-related-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-card"]),
/* harmony export */   "project-related-container": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-container"]),
/* harmony export */   "project-related-grid": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-grid"]),
/* harmony export */   "project-related-header": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-header"]),
/* harmony export */   "project-related-info": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-info"]),
/* harmony export */   "project-related-section": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-section"]),
/* harmony export */   "project-related-studio-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-studio-card"]),
/* harmony export */   "project-related-studio-thumb-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-studio-thumb-wrapper"]),
/* harmony export */   "project-related-thumb-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-thumb-wrapper"]),
/* harmony export */   "project-related-view-all": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["project-related-view-all"]),
/* harmony export */   projectCredit: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectCredit),
/* harmony export */   projectRelatedCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedCard),
/* harmony export */   projectRelatedContainer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedContainer),
/* harmony export */   projectRelatedGrid: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedGrid),
/* harmony export */   projectRelatedHeader: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedHeader),
/* harmony export */   projectRelatedInfo: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedInfo),
/* harmony export */   projectRelatedSection: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedSection),
/* harmony export */   projectRelatedStudioCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedStudioCard),
/* harmony export */   projectRelatedStudioThumbWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedStudioThumbWrapper),
/* harmony export */   projectRelatedThumbWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedThumbWrapper),
/* harmony export */   projectRelatedViewAll: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.projectRelatedViewAll),
/* harmony export */   section: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.section),
/* harmony export */   spinner: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.spinner),
/* harmony export */   tab: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.tab),
/* harmony export */   "tab-list": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["tab-list"]),
/* harmony export */   "tab-panel": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["tab-panel"]),
/* harmony export */   tabList: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.tabList),
/* harmony export */   tabPanel: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.tabPanel),
/* harmony export */   tabs: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.tabs),
/* harmony export */   "unshared-update": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["unshared-update"]),
/* harmony export */   unsharedUpdate: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.unsharedUpdate),
/* harmony export */   "wrapper-regulator": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["wrapper-regulator"]),
/* harmony export */   wrapperRegulator: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__.wrapperRegulator)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./interface.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/interface.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_interface_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/dash-stage-footer/fire-reaction-off.svg"
/*!****************************************************************!*\
  !*** ./src/components/dash-stage-footer/fire-reaction-off.svg ***!
  \****************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/59900a1f0afaace46fdfe95d78c056f6.svg";

/***/ },

/***/ "./src/components/dash-stage-footer/fire-reaction-on.svg"
/*!***************************************************************!*\
  !*** ./src/components/dash-stage-footer/fire-reaction-on.svg ***!
  \***************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/4e20ec1cacc5cb80a6c049bb4cae35f8.svg";

/***/ },

/***/ "./src/components/dash-stage-footer/views.svg"
/*!****************************************************!*\
  !*** ./src/components/dash-stage-footer/views.svg ***!
  \****************************************************/
(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjBweCIgaGVpZ2h0PSIyMHB4IiBpZD0iTGF5ZXJfMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSIwIDAgMjAgMjAiPjxzdHlsZT4uc3Qwe2ZpbGw6IzU3NTc1N308L3N0eWxlPjxnIGlkPSJ2aWV3cy1ncmF5XzAwMDAwMTQyODYzMzY2MzU4ODE1NDQ3NjUwMDAwMDEwNzM4MjU0MDY5Mjc0MjEzMjc4XyI+PGcgaWQ9InZpZXdzXzAwMDAwMTI3NzQyMzg3NzU3Nzk4MzQ0MDgwMDAwMDA1Njk4NjkzMTg1MDk4MTk2NjE2XyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMiAzLjgpIj48cGF0aCBpZD0iQ29tYmluZWQtU2hhcGVfMDAwMDAxMDMyMzU3MDM4MzkxNTE2NDM3OTAwMDAwMTc0MDA1OTAzNTQ5ODE1MTEwODRfIiBjbGFzcz0ic3QwIiBkPSJNMTUuNCA0LjRjLjcgMSAuOCAyLjcgMCAzLjcgMCAwLTIuMyA0LjQtNy40IDQuNFMuNiA4LjIuNiA4LjJjLS43LTEtLjgtMi43IDAtMy43Qy42IDQuNCAyLjkgMCA4IDBzNy40IDQuNCA3LjQgNC40ek04IDEwLjljMi41IDAgNC42LTIgNC42LTQuNnMtMi00LjYtNC42LTQuNi00LjYgMi00LjYgNC42IDIuMSA0LjYgNC42IDQuNnoiLz48Y2lyY2xlIGlkPSJPdmFsXzAwMDAwMDkwMjYzMjQxOTYxNzEyOTE4MTEwMDAwMDEwMzM3NDI0MjI2MzY5MTM4MDg5XyIgY2xhc3M9InN0MCIgY3g9IjcuOSIgY3k9IjYuMyIgcj0iMi4zIi8+PC9nPjwvZz48L3N2Zz4="

/***/ },

/***/ "./src/components/tw-cloud-variable-badge/clouddata.svg"
/*!**************************************************************!*\
  !*** ./src/components/tw-cloud-variable-badge/clouddata.svg ***!
  \**************************************************************/
(module) {

module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4NCjxzdmcgd2lkdGg9IjQwcHgiIGhlaWdodD0iNDBweCIgdmlld0JveD0iMCAwIDQwIDQwIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPg0KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNTIuNSAoNjc0NjkpIC0gaHR0cDovL3d3dy5ib2hlbWlhbmNvZGluZy5jb20vc2tldGNoIC0tPg0KICAgIDx0aXRsZT5FeHRlbnNpb25zL1NvZnR3YXJlL0Nsb3VkLURhdGEtQmxvY2s8L3RpdGxlPg0KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPg0KICAgIDxnIGlkPSJFeHRlbnNpb25zL1NvZnR3YXJlL0Nsb3VkLURhdGEtQmxvY2siIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS1vcGFjaXR5PSIwLjE1Ij4NCiAgICAgICAgPHBhdGggZD0iTTguNzkzMTg2MTYsMjguMTE1MTYzOCBMMzEuNjg3Njk4OSwyOC4xMTUxNjM4IEMzMy43ODcyNjI4LDI4LjExNTE2MzggMzUuNSwyNi4zNjc4MTIgMzUuNSwyNC4yMDU3NjcgQzM1LjUsMjIuMDQ1NzY1NiAzMy43ODYxMjA1LDIwLjI5NjM3MDIgMzEuNjg3Njk4OSwyMC4yOTYzNzAyIEMzMS4wOTQ5MTUxLDIwLjI5NjM3MDIgMzAuNTI4OTI3NSwyMC40MzQ0Njg1IDMwLjAwOTU3NTMsMjAuNjk4NTQwNSBMMjkuMTQ5MDI4LDIxLjEzNjA5OCBMMjkuMjg4MTc2NiwyMC4xODA3NzgzIEMyOS4yOTQ2MDc1LDIwLjEzNjYyNzIgMjkuMjk4ODQxLDIwLjA5MDUxMzQgMjkuMzAxMzkwMSwyMC4wMzgzODI3IEMyOS4zMDQyNzksMTkuOTc5MzA0NCAyOS4zMDQ4ODUyLDE5LjkyOTA5MzEgMjkuMzA0ODg1MiwxOS44MDc1ODE5IEMyOS4zMDQ4ODUyLDE1LjIxNDI1NjMgMjUuNjczMzMwMSwxMS41IDIxLjE5MTI0NzcsMTEuNSBDMTguNzMzNjgxMSwxMS41IDE2LjQ1NDAxODYsMTIuNjI3NjEzIDE0LjkxOTE5OCwxNC41Mzg4MzY0IEwxNC42Mzk1NDc3LDE0Ljg4NzA2ODggTDE0LjI2MjA4NDMsMTQuNjQ4MzQgQzEzLjc1NzcwNDYsMTQuMzI5MzQyMyAxMy4xODQ2NDY5LDE0LjE2MTk3NTEgMTIuNTc3NjEwMywxNC4xNjE5NzUxIEMxMC43Njk2MTk2LDE0LjE2MTk3NTEgOS4yOTMxODYxNiwxNS42NzIwODMyIDkuMjkzMTg2MTYsMTcuNTMzMjEwOSBDOS4yOTMxODYxNiwxNy45Mjg3NDY3IDkuMzU0NjU2MjcsMTguMjkxMTAyNyA5LjQ3OTM2ODYxLDE4LjYyNTM0MDMgTDkuNzg5NzgwOTEsMTkuNDU3MjY2NCBMOC45MTc0NzM4OCwxOS4yOTEzMjI2IEM4LjkxMjk3MzQxLDE5LjI5MDQ2NjUgOC44OTg3NTIwNSwxOS4yODkxMTYgOC44NzcwODgxNCwxOS4yODgyOTQ0IEM4Ljg1NjI3Mzg4LDE5LjI4NzUwNSA4LjgzOTkzNDc1LDE5LjI4NzM0NyA4Ljc5MzE4NjE2LDE5LjI4NzMxODMgQzYuNDI1NjQ5MzEsMTkuMjg3MzE4MyA0LjUsMjEuMjYzODgzMiA0LjUsMjMuNzAyODQyNyBDNC41LDI2LjE0NzIzNiA2LjQyMTU1NjY1LDI4LjExNTE2MzggOC43OTMxODYxNiwyOC4xMTUxNjM4IFoiIGlkPSJGaWxsLTEiIHN0cm9rZT0iIzAwMDAwMCIgZmlsbD0iIzRENEQ0RCIvPg0KICAgIDwvZz4NCjwvc3ZnPg=="

/***/ },

/***/ "./static/images/emojis/d.png"
/*!************************************!*\
  !*** ./static/images/emojis/d.png ***!
  \************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/ea503d14b3a71a9c61bf65c743d4b2c5.png";

/***/ },

/***/ "./static/images/emojis/dashy.png"
/*!****************************************!*\
  !*** ./static/images/emojis/dashy.png ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/b2969ea9437bdb94a2bffb6ce0af2a32.png";

/***/ },

/***/ "./static/images/emojis/fire.png"
/*!***************************************!*\
  !*** ./static/images/emojis/fire.png ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/8bd27a19bb196efea092a240ee17248a.png";

/***/ },

/***/ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--about.svg"
/*!****************************************************************************!*\
  !*** ./src/lib/tw-recolor/build.js!./src/playground/icons/icon--about.svg ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });

    const original = "<svg\n   viewBox=\"0 0 20 20\"\n   version=\"1.1\"\n   id=\"svg1\"\n   width=\"20\"\n   height=\"20\"\n   xmlns=\"http://www.w3.org/2000/svg\"\n   xmlns:svg=\"http://www.w3.org/2000/svg\">\n  <defs\n     id=\"defs1\" />\n  <path\n     d=\"m 16.425995,11.337955 c -0.002,0.01926 -0.0038,0.03853 -0.0058,0.05779 -0.123297,0.967101 -0.552905,1.862921 -1.277267,2.662416 -0.0077,0.0096 -0.01734,0.01926 -0.02697,0.0289 -0.531713,0.564463 -1.240663,1.061498 -2.167308,1.518078 -1.433312,0.703171 -2.779933,1.076912 -4.0109628,1.113515 -0.1926491,0.01155 -0.498962,0.02504 -0.915085,0.04238 -0.6781263,0.02697 -0.6993173,0.02697 -0.7551854,0.02697 H 6.4467516 c -0.096325,0.0096 -0.1907229,0.01541 -0.285122,0.01541 -0.5374915,0 -1.0537922,-0.159899 -1.4949599,-0.460432 C 4.0501915,15.923014 3.6514071,15.279563 3.5435232,14.530158 3.4818751,14.092843 3.5570065,13.645895 3.7612171,13.252891 4.1349567,12.530455 4.7822597,12.025713 5.56827,11.817652 5.5239605,11.058613 5.4565338,9.8892305 5.3679147,8.3075778 5.2985603,8.282533 5.2311337,8.255562 5.1637055,8.2266648 4.1831201,7.8028356 3.5743465,6.9147216 3.5743465,5.9090913 c 0,-0.3775934 0.086693,-0.7474807 0.2581511,-1.1019555 0.4758449,-1.0094842 1.4872537,-1.6105499 2.7067255,-1.6105499 0.1656781,0 0.3737395,0.013483 0.6935387,0.042384 0.015412,0.00192 0.030823,0.00385 0.048162,0.00578 0.017339,0.00192 0.034677,0.00385 0.050089,0.00578 0.057794,-0.00385 0.1175162,-0.00578 0.1830167,-0.00578 0.1753105,0 0.4681387,0.011557 1.4294595,0.094398 0.6954649,0.0655 1.252222,0.1444872 1.716509,0.2388848 0.01155,0.00385 0.02504,0.00578 0.03661,0.00771 1.980438,0.4450199 3.614106,1.6799043 4.860547,3.673826 0.0038,0.00771 0.0077,0.015412 0.01156,0.023119 0.250445,0.4122707 0.479697,0.9497623 0.716656,1.6895369 0.002,0.00771 0.0038,0.013483 0.0058,0.019265 0.190723,0.6164782 0.233107,1.3620324 0.134855,2.3464714 z\"\n     fill=\"none\"\n     stroke=\"#ffffff\"\n     stroke-width=\"1.04521\"\n     id=\"path1-2\"\n     style=\"stroke:#855cd6;stroke-opacity:1\" />\n  <path\n     d=\"m 14.317599,11.12796 c -0.06782,0.531136 -0.316523,1.033757 -0.745746,1.508255 -0.350238,0.372776 -0.870005,0.728601 -1.558919,1.067471 -1.175163,0.576214 -2.2312678,0.875784 -3.1686995,0.898131 -0.1807052,0.01155 -0.4829717,0.02543 -0.9066083,0.04238 -0.4236365,0.01695 -0.6467237,0.02543 -0.6694571,0.02543 H 6.3024168 c -0.1695321,0.0341 -0.3165233,0.0087 -0.4405899,-0.07629 -0.1242594,-0.08457 -0.1974661,-0.205941 -0.2203906,-0.364299 0.1583586,-0.305157 0.4687165,-0.435002 0.9320383,-0.38973 0.7228212,0.06782 1.1354771,0.08457 1.237003,0.05086 0,-0.248324 -0.011363,-0.581801 -0.033907,-0.999658 -0.04508,-0.576216 -0.073591,-0.926259 -0.084572,-1.050711 C 7.6353598,10.890811 7.5394196,9.1908718 7.403987,6.739214 7.3924299,6.5696819 7.3643018,6.4456168 7.3192218,6.3662448 c -0.056638,-0.033907 -0.1300378,-0.033907 -0.2203906,0 -0.1128918,0.033907 -0.2485171,0.05086 -0.4064905,0.05086 -0.2487098,0 -0.4775785,-0.044888 -0.6862178,-0.1354326 C 5.7970983,6.1913191 5.6926816,6.0672529 5.6926816,5.9087031 c 0,-0.056446 0.016953,-0.1184792 0.05086,-0.1864852 0.124452,-0.271058 0.3895373,-0.4064905 0.7964131,-0.4064905 0.090352,0 0.2541045,0.011363 0.4914484,0.033907 0.1920712,0.022733 0.3330913,0.028127 0.4236366,0.016953 0.090352,-0.011169 0.5253551,0.016953 1.3046222,0.084572 0.5987544,0.056638 1.0902044,0.124452 1.4743461,0.2034372 1.411929,0.3165232 2.586706,1.2258296 3.524717,2.7283033 0.157972,0.2600772 0.327312,0.6721536 0.508402,1.2370029 0.101334,0.3276965 0.118287,0.8301272 0.05047,1.5080612 z m -1.253955,0.711647 c 0.225786,-0.372777 0.339062,-0.77946 0.339062,-1.220049 0,-1.0616913 -0.581994,-2.1181816 -1.745405,-3.1686993 C 11.510311,7.3152335 11.1882,7.1117964 10.691357,6.8407384 10.024596,6.4908864 9.2620896,6.2986226 8.4036431,6.2647159 c 0.112892,2.5984564 0.2203906,4.5187881 0.321918,5.7613771 0.04508,0.406683 0.112892,1.011217 0.2034372,1.813216 0.5873885,0.03391 1.2541487,-0.09883 1.9997027,-0.398207 0.745553,-0.299184 1.378021,-0.697391 1.897983,-1.194619 0.01078,-0.01117 0.09016,-0.146799 0.236958,-0.406876 z\"\n     fill=\"#ffffff\"\n     stroke=\"none\"\n     stroke-width=\"0.149317\"\n     id=\"path2\"\n     style=\"fill:#855cd6;fill-opacity:1\" />\n</svg>\n";

    const getSRC = () => {
        const recolored = typeof Recolor === 'object' ? (
            original.replace(/#855cd6/gi, Recolor.primary)
        ) : original;
        return 'data:image/svg+xml;,' + encodeURIComponent(recolored);
    };

    /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getSRC);


/***/ },

/***/ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--cloud.svg"
/*!****************************************************************************!*\
  !*** ./src/lib/tw-recolor/build.js!./src/playground/icons/icon--cloud.svg ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });

    const original = "<svg\n   viewBox=\"0 0 20 20\"\n   version=\"1.1\"\n   id=\"svg1\"\n   width=\"20\"\n   height=\"20\"\n   xmlns=\"http://www.w3.org/2000/svg\"\n   xmlns:svg=\"http://www.w3.org/2000/svg\">\n  <defs\n     id=\"defs1\" />\n  <path\n     d=\"M 4.2158379,14.287785 H 16.03236 c 1.083646,0 1.96764,-0.90186 1.96764,-2.017754 0,-1.114839 -0.884583,-2.017753 -1.96764,-2.017753 -0.305952,0 -0.598075,0.07128 -0.866128,0.207571 l -0.444153,0.225837 0.07182,-0.493069 c 0.0033,-0.02279 0.0055,-0.04659 0.0068,-0.07349 0.0015,-0.03049 0.0018,-0.05641 0.0018,-0.119123 0,-2.3707488 -1.874351,-4.2877841 -4.187684,-4.2877841 -1.2684216,0 -2.4450213,0.5819938 -3.237187,1.5684315 L 7.233316,7.4603803 7.0384959,7.3371654 C 6.7781712,7.1725212 6.4823994,7.0861383 6.1690899,7.0861383 c -0.9331561,0 -1.6951865,0.7794105 -1.6951865,1.7399927 0,0.2041476 0.031726,0.3911701 0.096094,0.5636795 l 0.1602128,0.4293812 -0.450223,-0.085648 c -0.00232,-4.423e-4 -0.00966,-0.00114 -0.020844,-0.00155 -0.010743,-4.072e-4 -0.019176,-4.888e-4 -0.043304,-5.038e-4 -1.2219556,-1.49e-5 -2.2158389,1.0201481 -2.2158389,2.2789661 0,1.261622 0.9917713,2.277327 2.215838,2.277327 z\"\n     id=\"Fill-1\"\n     stroke=\"#000000\"\n     fill=\"#4d4d4d\"\n     style=\"fill:#855cd6;fill-opacity:1;stroke:none;stroke-width:0;stroke-dasharray:none\" />\n</svg>\n";

    const getSRC = () => {
        const recolored = typeof Recolor === 'object' ? (
            original.replace(/#855cd6/gi, Recolor.primary)
        ) : original;
        return 'data:image/svg+xml;,' + encodeURIComponent(recolored);
    };

    /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getSRC);


/***/ },

/***/ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--description.svg"
/*!**********************************************************************************!*\
  !*** ./src/lib/tw-recolor/build.js!./src/playground/icons/icon--description.svg ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });

    const original = "<svg\n   viewBox=\"0 0 20 20\"\n   version=\"1.1\"\n   id=\"svg1\"\n   width=\"20\"\n   height=\"20\"\n   xmlns=\"http://www.w3.org/2000/svg\"\n   xmlns:svg=\"http://www.w3.org/2000/svg\">\n  <defs\n     id=\"defs1\" />\n  <path\n     d=\"m 2.5,10 c 0,-4.142136 3.357864,-7.5 7.5,-7.5 4.142136,0 7.5,3.357864 7.5,7.5 0,4.142136 -3.357864,7.5 -7.5,7.5 -4.142136,0 -7.5,-3.357864 -7.5,-7.5 z m 8.375937,-1.5069753 c 0,-0.4747745 -0.384881,-0.859655 -0.859655,-0.859655 -0.4747747,0 -0.8596552,0.3848805 -0.8596552,0.859655 0,0.046546 0,5.8817163 0,5.9350923 0,0.474775 0.3848805,0.859655 0.8596552,0.859655 0.474774,0 0.859655,-0.38488 0.859655,-0.859655 0,-0.05338 0,-5.8885462 0,-5.9350923 z M 10.027135,6.7389803 c 0.474775,0 0.859655,-0.3848804 0.859655,-0.859655 0,-0.4747745 -0.38488,-0.859655 -0.859655,-0.859655 -0.4747746,0 -0.859655,0.3848805 -0.859655,0.859655 0,0.4747746 0.3848804,0.859655 0.859655,0.859655 z\"\n     id=\"path1\"\n     style=\"mix-blend-mode:normal;fill:#855cd6;fill-opacity:1;stroke-width:0\" />\n</svg>\n";

    const getSRC = () => {
        const recolored = typeof Recolor === 'object' ? (
            original.replace(/#855cd6/gi, Recolor.primary)
        ) : original;
        return 'data:image/svg+xml;,' + encodeURIComponent(recolored);
    };

    /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getSRC);


/***/ },

/***/ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--unshared.svg"
/*!*******************************************************************************!*\
  !*** ./src/lib/tw-recolor/build.js!./src/playground/icons/icon--unshared.svg ***!
  \*******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });

    const original = "<svg\n   viewBox=\"0 0 20 20\"\n   version=\"1.1\"\n   id=\"svg1\"\n   width=\"20\"\n   height=\"20\"\n   xmlns=\"http://www.w3.org/2000/svg\"\n   xmlns:svg=\"http://www.w3.org/2000/svg\">\n  <defs\n     id=\"defs1\" />\n  <path\n     d=\"M 2.5000001,16.477273 H 17.5 L 9.9999999,3.5227274 Z M 10.681818,14.431819 H 9.3181818 v -1.363637 h 1.3636362 z m 0,-2.727273 H 9.3181818 V 8.9772728 h 1.3636362 z\"\n     id=\"path2-2\"\n     style=\"fill:#855cd6;fill-opacity:1;stroke-width:1\" />\n</svg>\n";

    const getSRC = () => {
        const recolored = typeof Recolor === 'object' ? (
            original.replace(/#855cd6/gi, Recolor.primary)
        ) : original;
        return 'data:image/svg+xml;,' + encodeURIComponent(recolored);
    };

    /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getSRC);


/***/ },

/***/ "./src/lib/tw-recolor/build.js!./src/playground/icons/icon--whatsnew.svg"
/*!*******************************************************************************!*\
  !*** ./src/lib/tw-recolor/build.js!./src/playground/icons/icon--whatsnew.svg ***!
  \*******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });

    const original = "<svg\n   version=\"1.1\"\n   width=\"20\"\n   height=\"20\"\n   viewBox=\"0 0 20 19.999999\"\n   id=\"svg2\"\n   xmlns=\"http://www.w3.org/2000/svg\"\n   xmlns:svg=\"http://www.w3.org/2000/svg\">\n  <defs\n     id=\"defs2\" />\n  <path\n     d=\"m 10.662619,2.5251201 c 1.594996,0.1477509 3.042214,0.7622322 4.251368,1.8047193 0.161841,0.1395403 0.524233,0.4960397 0.668487,0.6578529 1.100085,1.2324656 1.735737,2.6947681 1.896414,4.362296 0.02815,0.2955119 0.02815,1.0061517 0,1.3016637 -0.139556,1.449404 -0.632148,2.731123 -1.485927,3.861569 -0.24745,0.328344 -0.431588,0.537072 -0.741197,0.840795 -0.357693,0.352976 -0.681397,0.61682 -1.077799,0.883022 -1.056678,0.707117 -2.217748,1.116383 -3.523061,1.241851 -0.295545,0.02815 -1.0062545,0.02815 -1.3017996,0 C 7.8420663,17.333477 6.5097694,16.80343 5.3498847,15.88876 4.7541166,15.418526 4.19,14.811081 3.7736509,14.1884 3.0558941,13.117757 2.6477667,11.965039 2.5211103,10.651652 c -0.028148,-0.295512 -0.028148,-1.0061417 0,-1.3016536 C 2.5938094,8.5912894 2.7544967,7.913492 3.0172057,7.2485928 3.3444123,6.4195214 3.8111851,5.6666742 4.4175239,4.9877025 4.5617678,4.8258791 4.9241697,4.4693797 5.0860113,4.3298394 6.3725625,3.2216774 7.9382458,2.5931337 9.6423004,2.5028471 c 0.1806137,-0.00911 0.8303386,0.00506 1.0203286,0.022273 z M 8.8389349,5.4579459 C 8.3627761,5.6185949 7.9593366,5.8754024 7.6708387,6.197895 7.4093042,6.4922427 7.2908492,6.7713232 7.2709127,7.1360231 c -0.012859,0.2474225 0.032806,0.3822955 0.1771002,0.5265233 0.09619,0.096179 0.1782647,0.1407146 0.2885081,0.1559615 0.098518,0.012858 0.2673869,-0.00304 0.3354182,-0.032802 0.073914,-0.032802 0.2451114,-0.204051 0.4069631,-0.405743 C 8.6559924,7.1583264 8.8717913,6.942562 9.0031357,6.8557884 9.2447336,6.6974781 9.5027445,6.6294544 9.8651363,6.6306389 c 0.2662227,0 0.4421487,0.03756 0.6391747,0.1325142 0.14308,0.069147 0.221651,0.1266421 0.353016,0.2579819 0.297894,0.2990351 0.415174,0.6039219 0.384677,1.0049672 -0.03524,0.4549865 -0.252158,0.8079729 -0.640349,1.041333 C 10.406977,9.1835382 10.22284,9.2468441 9.8592839,9.321894 9.3397385,9.4286018 9.2599923,9.4626187 9.2165956,9.602159 c -0.017618,0.057505 -0.019947,0.1336784 -0.019947,0.721179 0,0.595701 0.00203,0.663725 0.02106,0.732913 0.05984,0.216939 0.1782646,0.34593 0.3776302,0.412769 0.1161161,0.03867 0.3401062,0.03867 0.4503502,-0.001 0.147767,-0.05164 0.269746,-0.152451 0.329555,-0.270883 0.07037,-0.13955 0.07391,-0.163007 0.07979,-0.558191 l 0.0051,-0.3647 0.253323,-0.05629 c 0.408141,-0.08909 0.648554,-0.171208 0.904216,-0.3060608 0.494921,-0.2615051 0.817449,-0.6285436 0.979281,-1.1116751 0.09386,-0.280265 0.13018,-0.5394213 0.13018,-0.9451643 0,-0.3259955 -0.01407,-0.4655459 -0.06571,-0.6742843 C 12.560531,6.7726798 12.347061,6.3903944 12.058553,6.1007544 11.614056,5.6539685 10.979589,5.3713648 10.258319,5.299828 9.7505087,5.24941 9.3153975,5.2978032 8.8392387,5.4581383 Z M 9.2974961,13.688837 C 9.1426815,13.837772 9.0746602,13.982 9.0652843,14.188389 c -0.011745,0.231012 0.051639,0.408092 0.2005502,0.557007 0.094975,0.09496 0.1946878,0.157136 0.3225187,0.201702 0.1207939,0.041 0.3072701,0.04343 0.4233758,0.003 0.449175,-0.153623 0.660276,-0.655525 0.444487,-1.05657 C 10.392832,13.776261 10.327211,13.693 10.247465,13.6285 10.167678,13.56512 10.037528,13.499499 9.9589566,13.484262 9.7021101,13.435062 9.496882,13.498332 9.2974961,13.688313 Z\"\n     id=\"path1\"\n     style=\"fill:#855cd6;fill-opacity:1;stroke-width:1.01246\" />\n</svg>\n";

    const getSRC = () => {
        const recolored = typeof Recolor === 'object' ? (
            original.replace(/#855cd6/gi, Recolor.primary)
        ) : original;
        return 'data:image/svg+xml;,' + encodeURIComponent(recolored);
    };

    /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getSRC);


/***/ },

/***/ "./src/components/delete-button/icon--delete.svg?879e"
/*!*******************************************************!*\
  !*** ./src/components/delete-button/icon--delete.svg ***!
  \*******************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "6cc10ca8414099be5150.svg";

/***/ }

}]);
//# sourceMappingURL=src_playground_render-interface_jsx.js.map