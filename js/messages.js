var GUI;
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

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

/***/ "./src/playground/messages/messages.jsx"
/*!**********************************************!*\
  !*** ./src/playground/messages/messages.jsx ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/app-state-hoc.jsx */ "./src/lib/app-state-hoc.jsx");
/* harmony import */ var _app_target__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../app-target */ "./src/playground/app-target.js");
/* harmony import */ var _messages_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./messages.css */ "./src/playground/messages/messages.css");
/* harmony import */ var _components_dash_comments_comments_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../components/dash-comments/comments.css */ "./src/components/dash-comments/comments.css");
/* harmony import */ var _lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../lib/decorate-text.jsx */ "./src/lib/decorate-text.jsx");
/* harmony import */ var _components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/dash-framed-avatar/framed-avatar.jsx */ "./src/components/dash-framed-avatar/framed-avatar.jsx");
/* harmony import */ var _components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/spinner/spinner.jsx */ "./src/components/spinner/spinner.jsx");
/* harmony import */ var _render_interface_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../render-interface.jsx */ "./src/playground/render-interface.jsx");
/* harmony import */ var _components_button_button_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../components/button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../components/menu-bar/lazy-menu-bar.jsx */ "./src/components/menu-bar/lazy-menu-bar.jsx");
/* harmony import */ var _lib_brand__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/brand */ "./src/lib/brand.js");
/* harmony import */ var _lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../lib/themes/guiHelpers */ "./src/lib/themes/guiHelpers.js");
/* harmony import */ var _lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../lib/themes/themePersistance */ "./src/lib/themes/themePersistance.js");
/* harmony import */ var _lib_dash_api__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../lib/dash-api */ "./src/lib/dash-api.js");
/* harmony import */ var _reducers_dash__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../reducers/dash */ "./src/reducers/dash.js");
/* harmony import */ var _icon_fired_svg__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./icon--fired.svg */ "./src/playground/messages/icon--fired.svg");
/* harmony import */ var _icon_fired_svg__WEBPACK_IMPORTED_MODULE_20___default = /*#__PURE__*/__webpack_require__.n(_icon_fired_svg__WEBPACK_IMPORTED_MODULE_20__);
/* harmony import */ var _icon_commented_svg__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./icon--commented.svg */ "./src/playground/messages/icon--commented.svg");
/* harmony import */ var _icon_commented_svg__WEBPACK_IMPORTED_MODULE_21___default = /*#__PURE__*/__webpack_require__.n(_icon_commented_svg__WEBPACK_IMPORTED_MODULE_21__);
/* harmony import */ var _icon_forked_svg__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./icon--forked.svg */ "./src/playground/messages/icon--forked.svg");
/* harmony import */ var _icon_forked_svg__WEBPACK_IMPORTED_MODULE_22___default = /*#__PURE__*/__webpack_require__.n(_icon_forked_svg__WEBPACK_IMPORTED_MODULE_22__);
/* harmony import */ var _icon_featured_svg__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./icon--featured.svg */ "./src/playground/messages/icon--featured.svg");
/* harmony import */ var _icon_featured_svg__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(_icon_featured_svg__WEBPACK_IMPORTED_MODULE_23__);
/* harmony import */ var _icon_promoted_svg__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./icon--promoted.svg */ "./src/playground/messages/icon--promoted.svg");
/* harmony import */ var _icon_promoted_svg__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(_icon_promoted_svg__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var _icon_demoted_svg__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./icon--demoted.svg */ "./src/playground/messages/icon--demoted.svg");
/* harmony import */ var _icon_demoted_svg__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(_icon_demoted_svg__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var _icon_new_follower_svg__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./icon--new-follower.svg */ "./src/playground/messages/icon--new-follower.svg");
/* harmony import */ var _icon_new_follower_svg__WEBPACK_IMPORTED_MODULE_26___default = /*#__PURE__*/__webpack_require__.n(_icon_new_follower_svg__WEBPACK_IMPORTED_MODULE_26__);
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



























/* eslint-disable react/jsx-no-literals */

const theme = (0,_lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_17__.detectTheme)();
(0,_lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_16__.applyGuiColors)(theme);

// Browser support is not perfect yet
const isCommentMessage = message => ['project-commented', 'profile-commented', 'studio-commented', 'comment-replied'].includes(message.type);
const relativeTimeSupported = () => typeof Intl !== 'undefined' && typeof Intl.RelativeTimeFormat !== 'undefined';
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.defineMessages)({
  title: {
    "id": "dash.messages.title",
    "defaultMessage": "Messages"
  },
  donationPage: {
    "id": "dash.messages.promotedDashSupporter.donationPage",
    "defaultMessage": "donation page"
  },
  setDescription: {
    "id": "dash.messages.promotedDasherPlus.setDescription",
    "defaultMessage": "set a description"
  },
  creatingProject: {
    "id": "dash.messages.joined.creatingProject",
    "defaultMessage": "creating a project"
  },
  exploringOthers: {
    "id": "dash.messages.joined.exploringOthers",
    "defaultMessage": "exploring other projects"
  }
});
const Messages = props => {
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    userData = _useState2[0],
    setUserData = _useState2[1];
  const _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)([]),
    _useState4 = _slicedToArray(_useState3, 2),
    userMessages = _useState4[0],
    setUserMessages = _useState4[1];
  const _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState6 = _slicedToArray(_useState5, 2),
    markAllAsReadButtonDisabled = _useState6[0],
    setMarkAllAsReadButtonDisabled = _useState6[1];
  const _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(40),
    _useState8 = _slicedToArray(_useState7, 2),
    limit = _useState8[0],
    _ = _useState8[1];
  const _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(0),
    _useState0 = _slicedToArray(_useState9, 2),
    offset = _useState0[0],
    setOffset = _useState0[1];
  const _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(true),
    _useState10 = _slicedToArray(_useState1, 2),
    hasMore = _useState10[0],
    setHasMore = _useState10[1];
  const _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false),
    _useState12 = _slicedToArray(_useState11, 2),
    loadMoreButtonDisabled = _useState12[0],
    setLoadMoreButtonDisabled = _useState12[1];
  const _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(true),
    _useState14 = _slicedToArray(_useState13, 2),
    loading = _useState14[0],
    setLoading = _useState14[1];
  const _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(null),
    _useState16 = _slicedToArray(_useState15, 2),
    error = _useState16[0],
    setError = _useState16[1];
  const fetchMessages = async currentOffset => {
    setLoadMoreButtonDisabled(true);
    try {
      const messagesRes = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_18__.requestDashApi)("/session/messages?limit=".concat(limit, "&offset=").concat(currentOffset), {
        credentials: 'include'
      });
      if (!messagesRes.ok) throw new Error('Failed to fetch messages');
      const messagesData = await messagesRes.json();
      if (!messagesData.ok) throw new Error(messagesData.error);
      setUserMessages(prevUserMessages => [...prevUserMessages, ...messagesData.messages]);
      setHasMore(messagesData.messages.length === limit);
    } catch (catchedError) {
      setError(catchedError.message);
    } finally {
      setLoading(false);
      setLoadMoreButtonDisabled(false);
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    document.title = "".concat(props.intl.formatMessage(messages.title), " - ").concat(_lib_brand__WEBPACK_IMPORTED_MODULE_15__.APP_NAME);
    setLoading(true);
    const fetchData = async () => {
      const session = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_18__["default"])();
      if (!session || !session.id) {
        setError('Not logged in');
        setLoading(false);
        return;
      }
      setUserData(session);
      await fetchMessages(0);
      setLoading(false);
    };
    fetchData();
  }, []);
  const getMessageContent = message => {
    switch (message.type) {
      case 'joined':
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
          defaultMessage: "Welcome to Dash! Get started by {creatingProject} and {exploringOthers}",
          id: "dash.messages.joined",
          values: {
            creatingProject: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "editor"
            }, props.intl.formatMessage(messages.creatingProject)),
            exploringOthers: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "trending"
            }, props.intl.formatMessage(messages.exploringOthers))
          }
        }));
      case 'fired':
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
          className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messageIcon,
          src: (_icon_fired_svg__WEBPACK_IMPORTED_MODULE_20___default()),
          draggable: false
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
          defaultMessage: "{user} fired your project {project}",
          id: "dash.messages.fired",
          values: {
            user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "user#".concat(message.user.username)
            }, message.user.username),
            project: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "/#".concat(message.id)
            }, message.name)
          }
        }));
      case 'project-commented':
      case 'profile-commented':
      case 'studio-commented':
      case 'comment-replied':
        {
          const page = message.target || message.project;
          const path = {
            projects: '/',
            users: 'user',
            studios: 'studio?tab=comments'
          }[message.scope || 'projects'];
          const user = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
            href: "user#".concat(message.user.id)
          }, message.user.username);
          const place = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
            href: "".concat(path, "#").concat(page.id)
          }, page.name);
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
            className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.commentHeading
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
            alt: "",
            className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messageIcon,
            src: (_icon_commented_svg__WEBPACK_IMPORTED_MODULE_21___default()),
            draggable: false
          }), message.type === 'comment-replied' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
            id: "dash.messages.commentReplied",
            defaultMessage: "{user} replied to your comment on {place}",
            values: {
              user,
              place
            }
          }), message.type === 'profile-commented' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
            id: "dash.messages.profileCommented",
            defaultMessage: "{user} commented on your profile {place}",
            values: {
              user,
              place
            }
          }), message.type === 'studio-commented' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
            id: "dash.messages.studioCommented",
            defaultMessage: "{user} commented on your studio {place}",
            values: {
              user,
              place
            }
          }), message.type === 'project-commented' && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
            defaultMessage: "{user} commented on your project {project}",
            id: "dash.messages.projectCommented",
            values: {
              user,
              project: place
            }
          }));
        }
      case 'project-forked':
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
          className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messageIcon,
          src: (_icon_forked_svg__WEBPACK_IMPORTED_MODULE_22___default()),
          draggable: false
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
          defaultMessage: "{user} forked your project {project}, {checkItOut}!",
          id: "dash.messages.projectForked",
          values: {
            user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "user#".concat(message.user.username)
            }, message.user.username),
            project: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "/#".concat(message.project.id)
            }, message.project.name),
            checkItOut: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "/#".concat(message.fork.id)
            }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
              defaultMessage: "check it out",
              id: "dash.messages.projectForked.checkItOut"
            })))
          }
        }));
      case 'featured':
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
          className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messageIcon,
          src: (_icon_featured_svg__WEBPACK_IMPORTED_MODULE_23___default()),
          draggable: false
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
          defaultMessage: "Your project {project} got featured!",
          id: "dash.messages.featured",
          values: {
            project: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
              href: "/#".concat(message.id)
            }, message.name)
          }
        }));
      case 'promoted':
        {
          if (message.role === 'dash-supporter') {
            return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
              className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messageIcon,
              src: (_icon_promoted_svg__WEBPACK_IMPORTED_MODULE_24___default()) /* TODO: Maybe other icon? */,
              draggable: false
            }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage
            // eslint-disable-next-line max-len
            , {
              defaultMessage: "Thank you for your support, you are now Dash Supporter! Now you have exclusive benefits, read {donationPage} to learn more about this role",
              id: "dash.messages.promotedDashSupporter",
              values: {
                donationPage: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
                  href: "support"
                }, props.intl.formatMessage(messages.donationPage))
              }
            }));
          } else if (message.role === 'dasher+') {
            return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
              className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messageIcon,
              src: (_icon_promoted_svg__WEBPACK_IMPORTED_MODULE_24___default()),
              draggable: false
            }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage
            // eslint-disable-next-line max-len
            , {
              defaultMessage: "Congrats! You are now Dasher, now you can {setDescription} in your profile and upload projects with custom extensions",
              id: "dash.messages.promotedDasherPlus",
              values: {
                setDescription: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
                  href: "user#".concat(userData.username)
                }, props.intl.formatMessage(messages.setDescription))
              }
            }));
          } else if (message.role === 'dasher') {
            return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
              className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messageIcon,
              src: (_icon_demoted_svg__WEBPACK_IMPORTED_MODULE_25___default()),
              draggable: false
            }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
              defaultMessage: "You got demoted to New Dasher role",
              id: "dash.messages.demotedDasher"
            }));
          }
          break;
        }
      case 'new-follower':
        {
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("img", {
            className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messageIcon,
            src: (_icon_new_follower_svg__WEBPACK_IMPORTED_MODULE_26___default()),
            draggable: false
          }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
            defaultMessage: "{user} is now following you",
            id: "dash.messages.newFollower",
            values: {
              user: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("a", {
                href: "user#".concat(message.user.username)
              }, message.user.username)
            }
          }));
        }
      default:
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
          defaultMessage: "Unknown message type",
          id: "dash.messages.unknownMessageType"
        });
    }
  };
  const handleClickMarkAllAsReadButton = async () => {
    setMarkAllAsReadButtonDisabled(true);
    try {
      const res = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_18__.requestDashApi)('/session/messages/mark-all-as-read', {
        method: 'POST',
        credentials: 'include'
      });
      if (!res.ok) throw new Error('Failed to mark all messages as read');
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setUserData(prevUserData => _objectSpread(_objectSpread({}, prevUserData), {}, {
        profile: _objectSpread(_objectSpread({}, prevUserData.profile), {}, {
          unreadMessages: 0
        })
      }));
      const session = await (0,_lib_dash_api__WEBPACK_IMPORTED_MODULE_18__["default"])();
      (0,_reducers_dash__WEBPACK_IMPORTED_MODULE_19__.setSession)(session);
    } catch (catchedError) {
      setError(catchedError.message);
    } finally {
      setMarkAllAsReadButtonDisabled(false);
    }
  };
  if (loading) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
      className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.spinner
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
      level: 'primary',
      showLazyMessages: true,
      large: true
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_12__.Footer, null));
  }
  if (error) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, "Error: ", error), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_12__.Footer, null));
  }
  if (!userData || !userMessages) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", null, "Failed to load user data"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_12__.Footer, null));
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.container,
    dir: props.isRtl ? 'rtl' : 'ltr'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messagesWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Messages",
    id: "dash.messages.title"
  })), userData.profile.unreadMessages > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], {
    className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.markAllAsReadButton,
    disabled: markAllAsReadButtonDisabled
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: handleClickMarkAllAsReadButton
  }, markAllAsReadButtonDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Mark all as read",
    id: "dash.messages.markAllAsRead"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messagesGrid
  }, userMessages.map((message, index) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    key: index,
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_messages_css__WEBPACK_IMPORTED_MODULE_7__.messageContent, isCommentMessage(message) ? _messages_css__WEBPACK_IMPORTED_MODULE_7__.commentMessage : null, index < userData.profile.unreadMessages ? _messages_css__WEBPACK_IMPORTED_MODULE_7__.unreadMessage : null)
  }, getMessageContent(message), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.messageDate
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "{date}",
    id: "dash.messages.date",
    values: {
      date: (message.date ? new Date(message.date) : null) ? relativeTimeSupported() ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("span", {
        title: // eslint-disable-next-line max-len
        "".concat(props.intl.formatDate(new Date(message.date)), ", ").concat(props.intl.formatTime(new Date(message.date)))
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedRelative, {
        value: message.date
      })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedDate, {
        value: new Date(message.date)
      }) : '?'
    }
  })), isCommentMessage(message) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_components_dash_comments_comments_css__WEBPACK_IMPORTED_MODULE_8__.comment, _messages_css__WEBPACK_IMPORTED_MODULE_7__.commentPreview)
  }, message.comment ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react__WEBPACK_IMPORTED_MODULE_2__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
    avatarClassName: _components_dash_comments_comments_css__WEBPACK_IMPORTED_MODULE_8__.avatar,
    avatarSrc: "https://api.dashblocks.org/users/avatars/".concat(message.comment.author.avatarId),
    className: _components_dash_comments_comments_css__WEBPACK_IMPORTED_MODULE_8__.avatarContainer,
    frameId: message.comment.author.avatarFrame
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _components_dash_comments_comments_css__WEBPACK_IMPORTED_MODULE_8__.body
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement("div", {
    className: _components_dash_comments_comments_css__WEBPACK_IMPORTED_MODULE_8__.bubble,
    dir: "auto"
  }, (0,_lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_9__["default"])(message.comment.content, true)))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    id: "dash.messages.commentUnavailable",
    defaultMessage: "This comment or its project has been deleted."
  })))), hasMore && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], {
    className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.loadMoreButton,
    disabled: loadMoreButtonDisabled
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => {
      const newOffset = offset + limit;
      setOffset(newOffset);
      fetchMessages(newOffset);
    }
  }, loadMoreButtonDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    className: _messages_css__WEBPACK_IMPORTED_MODULE_7__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Load more",
    id: "dash.messages.loadMore"
  }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_12__.Footer, null)));
};
Messages.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_4__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool)
};
const mapStateToProps = state => ({
  isRtl: state.locales.isRtl
});
const mapDispatchToProps = () => ({});
const ConnectedMessages = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_3__.connect)(mapStateToProps, mapDispatchToProps)(Messages));
const WrappedMessages = (0,_lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_5__["default"])(ConnectedMessages);
(0,_app_target__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2__.createElement(WrappedMessages, null));

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/messages/messages.css"
/*!*********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/messages/messages.css ***!
  \*********************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "comment-heading": () => (/* binding */ _a),
/* harmony export */   "comment-message": () => (/* binding */ _9),
/* harmony export */   "comment-preview": () => (/* binding */ _b),
/* harmony export */   commentHeading: () => (/* binding */ commentHeading),
/* harmony export */   commentMessage: () => (/* binding */ commentMessage),
/* harmony export */   commentPreview: () => (/* binding */ commentPreview),
/* harmony export */   container: () => (/* binding */ container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "load-more-button": () => (/* binding */ _7),
/* harmony export */   loadMoreButton: () => (/* binding */ loadMoreButton),
/* harmony export */   "mark-all-as-read-button": () => (/* binding */ _8),
/* harmony export */   markAllAsReadButton: () => (/* binding */ markAllAsReadButton),
/* harmony export */   "message-content": () => (/* binding */ _3),
/* harmony export */   "message-date": () => (/* binding */ _6),
/* harmony export */   "message-icon": () => (/* binding */ _5),
/* harmony export */   messageContent: () => (/* binding */ messageContent),
/* harmony export */   messageDate: () => (/* binding */ messageDate),
/* harmony export */   messageIcon: () => (/* binding */ messageIcon),
/* harmony export */   "messages-grid": () => (/* binding */ _2),
/* harmony export */   "messages-wrapper": () => (/* binding */ _1),
/* harmony export */   messagesGrid: () => (/* binding */ messagesGrid),
/* harmony export */   messagesWrapper: () => (/* binding */ messagesWrapper),
/* harmony export */   section: () => (/* binding */ section),
/* harmony export */   spinner: () => (/* binding */ spinner),
/* harmony export */   "unread-message": () => (/* binding */ _4),
/* harmony export */   unreadMessage: () => (/* binding */ unreadMessage)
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

.messages_container_emVF9 {
    position: absolute;
    left: 0;
    width: 100%;
    max-width: 100%;
    background: var(--page-background);
    color: var(--page-foreground);
}

.messages_messages-wrapper_PYI7c {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    background: var(--ui-primary);
    margin: 0px;
    padding: 0.5rem;
    width: 100%;
}

.messages_section_m7rU8 {
    width: 100%;
    max-width: 900px;
    background: var(--ui-white);
    margin: 0px;
    padding: 0.5rem;
    border-radius: 0.5rem;
    border: 0.0625rem solid var(--ui-black-transparent);
}

.messages_spinner_c_w0s {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 10vh;
}

.messages_messages-grid_CSBJu {
    display: flex;
    flex-direction: column;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
}

.messages_message-content_hWa7U {
    display: flex;
    align-items: flex-start;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
}

.messages_unread-message_C5jrc {
    background-color: var(--ui-black-transparent);
}

.messages_message-icon_egUvG {
    width: 1.5rem;
    height: 1.5rem;
}

.messages_message-date_Jq9V7 {
    margin-left: auto;
    font-size: 0.875rem;
}

.messages_load-more-button_b8yRi {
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

.messages_mark-all-as-read-button_rRbJ2 {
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

.messages_comment-message_rH_7q {
    flex-wrap: wrap;
}

.messages_comment-heading_OhmLO {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
}

.messages_comment-heading_OhmLO .messages_message-icon_egUvG {
    display: block;
    flex-shrink: 0;
}

.messages_comment-message_rH_7q .messages_comment-preview_NdOKC {
    box-sizing: border-box;
    flex-basis: 100%;
    min-width: 0;
    margin: 0;
    padding: 0.5rem;
    font-size: 0.875rem;
    line-height: 1.5;
}
`, "",{"version":3,"sources":["webpack://./src/playground/messages/messages.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;sDACsD;;AAEtD,+CAA+C;;AAE/C;;;;CAIC;;AAED,+CAA+C;;AAE/C,wDAAwD;;AAExD,iCAAiC;;AAEjC,+CAA+C;;AAE/C,2DAA2D;;AAE3D,oBAAoB;;AAEpB,oEAAoE;;AAEpE,wCAAwC;;AAExC,kBAAkB;;AAElB,kBAAkB;;AAElB,0DAA0D;;AAE1D,8FAA8F;;AAE9F;;;;;;IAMI,SAAS;IACT,UAAU;IACV,SAAS;AACb;;AAEA;;;;;IAKI,iBAAiB;IACjB,kBAAkB;AACtB;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,eAAe;AACnB;;AAEA;IACI,wBAAwB;IACxB,eAAe;IACf,0BAA0B;AAC9B;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,2DAA2D;IAC3D,WAAW;AACf;;AAEA;IACI,kBAAkB;IAClB,OAAO;IACP,WAAW;IACX,eAAe;IACf,kCAAkC;IAClC,6BAA6B;AACjC;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,WAAW;IACX,6BAA6B;IAC7B,WAAW;IACX,eAAe;IACf,WAAW;AACf;;AAEA;IACI,WAAW;IACX,gBAAgB;IAChB,2BAA2B;IAC3B,WAAW;IACX,eAAe;IACf,qBAAqB;IACrB,mDAAmD;AACvD;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mBAAmB;IACnB,YAAY;AAChB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;AACf;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;AACf;;AAEA;IACI,6CAA6C;AACjD;;AAEA;IACI,aAAa;IACb,cAAc;AAClB;;AAEA;IACI,iBAAiB;IACjB,mBAAmB;AACvB;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,aAAa;IACb,uBAAuB;AAC3B;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,eAAe;AACnB;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,WAAW;IACX,OAAO;IACP,YAAY;IACZ,uBAAuB;AAC3B;;AAEA;IACI,cAAc;IACd,cAAc;AAClB;;AAEA;IACI,sBAAsB;IACtB,gBAAgB;IAChB,YAAY;IACZ,SAAS;IACT,eAAe;IACf,mBAAmB;IACnB,gBAAgB;AACpB","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n\n/* tooltips should go over add buttons if they overlap */\n\n/* monitors go over add buttons */\n\n/* \"ask\" block text input goes above monitors */\n\n/* menu-bar should go over monitors, alerts and tutorials */\n\n/* behind menu-bar */\n\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n\n/* so it is draggable into other panes */\n\n/* behind modals */\n\n/* behind modals */\n\n/* in most interfaces, the context menu is always on top */\n\n/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */\n\nh1,\nh2,\nh3,\nh4,\nh5,\np {\n    margin: 0;\n    padding: 0;\n    border: 0;\n}\n\nh1,\nh2,\nh3,\nh4,\nh5 {\n    font-weight: bold;\n    line-height: 1.7em;\n}\n\nh1 {\n    font-weight: 2.5rem;\n}\n\nh2 {\n    font-weight: 2rem;\n}\n\nh3 {\n    font-size: 1.4rem;\n}\n\nh4 {\n    font-size: 1rem;\n}\n\na {\n    color: var(--link-color);\n    cursor: pointer;\n    text-decoration: underline;\n}\n\n* {\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    margin: 0px;\n}\n\n.container {\n    position: absolute;\n    left: 0;\n    width: 100%;\n    max-width: 100%;\n    background: var(--page-background);\n    color: var(--page-foreground);\n}\n\n.messages-wrapper {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 0.5rem;\n    background: var(--ui-primary);\n    margin: 0px;\n    padding: 0.5rem;\n    width: 100%;\n}\n\n.section {\n    width: 100%;\n    max-width: 900px;\n    background: var(--ui-white);\n    margin: 0px;\n    padding: 0.5rem;\n    border-radius: 0.5rem;\n    border: 0.0625rem solid var(--ui-black-transparent);\n}\n\n.spinner {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 10vh;\n}\n\n.messages-grid {\n    display: flex;\n    flex-direction: column;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n}\n\n.message-content {\n    display: flex;\n    align-items: flex-start;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n}\n\n.unread-message {\n    background-color: var(--ui-black-transparent);\n}\n\n.message-icon {\n    width: 1.5rem;\n    height: 1.5rem;\n}\n\n.message-date {\n    margin-left: auto;\n    font-size: 0.875rem;\n}\n\n.load-more-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    display: flex;\n    justify-content: center;\n}\n\n.mark-all-as-read-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.comment-message {\n    flex-wrap: wrap;\n}\n\n.comment-heading {\n    display: flex;\n    align-items: flex-start;\n    gap: 0.5rem;\n    flex: 1;\n    min-width: 0;\n    overflow-wrap: anywhere;\n}\n\n.comment-heading .message-icon {\n    display: block;\n    flex-shrink: 0;\n}\n\n.comment-message .comment-preview {\n    box-sizing: border-box;\n    flex-basis: 100%;\n    min-width: 0;\n    margin: 0;\n    padding: 0.5rem;\n    font-size: 0.875rem;\n    line-height: 1.5;\n}\n"],"sourceRoot":""}]);
// Exports
var container = `messages_container_emVF9`;
var _1 = `messages_messages-wrapper_PYI7c`;

var messagesWrapper = `messages_messages-wrapper_PYI7c`;
var section = `messages_section_m7rU8`;
var spinner = `messages_spinner_c_w0s`;
var _2 = `messages_messages-grid_CSBJu`;

var messagesGrid = `messages_messages-grid_CSBJu`;
var _3 = `messages_message-content_hWa7U`;

var messageContent = `messages_message-content_hWa7U`;
var _4 = `messages_unread-message_C5jrc`;

var unreadMessage = `messages_unread-message_C5jrc`;
var _5 = `messages_message-icon_egUvG`;

var messageIcon = `messages_message-icon_egUvG`;
var _6 = `messages_message-date_Jq9V7`;

var messageDate = `messages_message-date_Jq9V7`;
var _7 = `messages_load-more-button_b8yRi`;

var loadMoreButton = `messages_load-more-button_b8yRi`;
var _8 = `messages_mark-all-as-read-button_rRbJ2`;

var markAllAsReadButton = `messages_mark-all-as-read-button_rRbJ2`;
var _9 = `messages_comment-message_rH_7q`;

var commentMessage = `messages_comment-message_rH_7q`;
var _a = `messages_comment-heading_OhmLO`;

var commentHeading = `messages_comment-heading_OhmLO`;
var _b = `messages_comment-preview_NdOKC`;

var commentPreview = `messages_comment-preview_NdOKC`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./src/playground/messages/messages.css"
/*!**********************************************!*\
  !*** ./src/playground/messages/messages.css ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "comment-heading": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["comment-heading"]),
/* harmony export */   "comment-message": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["comment-message"]),
/* harmony export */   "comment-preview": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["comment-preview"]),
/* harmony export */   commentHeading: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.commentHeading),
/* harmony export */   commentMessage: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.commentMessage),
/* harmony export */   commentPreview: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.commentPreview),
/* harmony export */   container: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "load-more-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["load-more-button"]),
/* harmony export */   loadMoreButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.loadMoreButton),
/* harmony export */   "mark-all-as-read-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["mark-all-as-read-button"]),
/* harmony export */   markAllAsReadButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.markAllAsReadButton),
/* harmony export */   "message-content": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["message-content"]),
/* harmony export */   "message-date": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["message-date"]),
/* harmony export */   "message-icon": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["message-icon"]),
/* harmony export */   messageContent: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.messageContent),
/* harmony export */   messageDate: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.messageDate),
/* harmony export */   messageIcon: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.messageIcon),
/* harmony export */   "messages-grid": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["messages-grid"]),
/* harmony export */   "messages-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["messages-wrapper"]),
/* harmony export */   messagesGrid: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.messagesGrid),
/* harmony export */   messagesWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.messagesWrapper),
/* harmony export */   section: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.section),
/* harmony export */   spinner: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.spinner),
/* harmony export */   "unread-message": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["unread-message"]),
/* harmony export */   unreadMessage: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__.unreadMessage)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./messages.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/messages/messages.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_messages_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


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

/***/ "./src/playground/messages/icon--commented.svg"
/*!*****************************************************!*\
  !*** ./src/playground/messages/icon--commented.svg ***!
  \*****************************************************/
(module) {

module.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+Cjxzdmcgd2lkdGg9IjE2cHgiIGhlaWdodD0iMTZweCIgdmlld0JveD0iMCAwIDE2IDE2IiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgICA8dGl0bGU+Y29tbWVudDwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJjb21tZW50IiBmaWxsPSIjNEM5N0ZGIj4KICAgICAgICAgICAgPHBhdGggZD0iTTE1LDcuMjEyMzc0NTggQzE1LDEwLjM2NTEwNTkgMTEuODcwNjgsMTIuOTE2OTQ1NCA4LDEyLjkxNjk0NTQgQzcuNTAwNTU3NDEsMTIuOTE2OTQ1NCA3LjAwODkxODYyLDEyLjg3NzkyNjQgNi41NDA2OTExOSwxMi43OTIwODQ3IEwzLjgzODMwMDE3LDE0LjI1NDkwMDcgQzMuMzQ4MjI4ODgsMTQuNTIwMTc4NSAzLjAyMzY0ODIxLDE0LjI5MzU5OTUgMy4xMTM1MTU3OSwxMy43NDc2ODc1IEwzLjQ3MzgwMTU2LDExLjU1OTA4NTggQzEuOTU5ODY2MjIsMTAuNTIxMTgxNyAxLDguOTYwNDIzNjMgMSw3LjIxMjM3NDU4IEMxLDQuMDU5NjQzMjYgNC4xMzcxMjM3NSwxLjUgOCwxLjUgQzExLjg3MDY4LDEuNSAxNSw0LjA1OTY0MzI2IDE1LDcuMjEyMzc0NTggWiIgaWQ9ImNvbW1lbnQtaWNvbiI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+"

/***/ },

/***/ "./src/playground/messages/icon--demoted.svg"
/*!***************************************************!*\
  !*** ./src/playground/messages/icon--demoted.svg ***!
  \***************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/c058924e981e13347204015d00176570.svg";

/***/ },

/***/ "./src/playground/messages/icon--featured.svg"
/*!****************************************************!*\
  !*** ./src/playground/messages/icon--featured.svg ***!
  \****************************************************/
(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZwogICB3aWR0aD0iMTZweCIKICAgaGVpZ2h0PSIxNnB4IgogICB2aWV3Qm94PSIwIDAgMTYgMTYiCiAgIHZlcnNpb249IjEuMSIKICAgaWQ9InN2ZzEiCiAgIHNvZGlwb2RpOmRvY25hbWU9ImZhdm9yaXRlLnN2ZyIKICAgaW5rc2NhcGU6dmVyc2lvbj0iMS40ICg4NmE4YWQ3LCAyMDI0LTEwLTExKSIKICAgeG1sbnM6aW5rc2NhcGU9Imh0dHA6Ly93d3cuaW5rc2NhcGUub3JnL25hbWVzcGFjZXMvaW5rc2NhcGUiCiAgIHhtbG5zOnNvZGlwb2RpPSJodHRwOi8vc29kaXBvZGkuc291cmNlZm9yZ2UubmV0L0RURC9zb2RpcG9kaS0wLmR0ZCIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8c29kaXBvZGk6bmFtZWR2aWV3CiAgICAgaWQ9Im5hbWVkdmlldzEiCiAgICAgcGFnZWNvbG9yPSIjZmZmZmZmIgogICAgIGJvcmRlcmNvbG9yPSIjMDAwMDAwIgogICAgIGJvcmRlcm9wYWNpdHk9IjAuMjUiCiAgICAgaW5rc2NhcGU6c2hvd3BhZ2VzaGFkb3c9IjIiCiAgICAgaW5rc2NhcGU6cGFnZW9wYWNpdHk9IjAuMCIKICAgICBpbmtzY2FwZTpwYWdlY2hlY2tlcmJvYXJkPSIwIgogICAgIGlua3NjYXBlOmRlc2tjb2xvcj0iI2QxZDFkMSIKICAgICBpbmtzY2FwZTp6b29tPSIyNC4wNzUyNTUiCiAgICAgaW5rc2NhcGU6Y3g9IjUuNTY1ODgwOCIKICAgICBpbmtzY2FwZTpjeT0iMTEuODE3MTEzIgogICAgIGlua3NjYXBlOmN1cnJlbnQtbGF5ZXI9InN2ZzEiIC8+CiAgPCEtLSBHZW5lcmF0b3I6IFNrZXRjaCA0My4yICgzOTA2OSkgLSBodHRwOi8vd3d3LmJvaGVtaWFuY29kaW5nLmNvbS9za2V0Y2ggLS0+CiAgPHRpdGxlCiAgICAgaWQ9InRpdGxlMSI+ZmF2IGl0PC90aXRsZT4KICA8ZGVzYwogICAgIGlkPSJkZXNjMSI+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgPGRlZnMKICAgICBpZD0iZGVmczEiIC8+CiAgPHBhdGgKICAgICBkPSJNIDcuNzY3ODA0OSwxMy4zODIwNzcgMy41OTcxMTksMTUuNTczOTE5IEMgMy4yMzEyMjI5LDE1Ljc2NzQ3MyAyLjgwMjU3NjQsMTUuNDU2Mzc0IDIuODcyMzk3MiwxNS4wNDgwNTUgTCAzLjY2ODcwNzUsMTAuNDAzNjQ4IEMgMy42OTY5ODkzLDEwLjI0MTkxMSAzLjY0MzA3NzEsMTAuMDc2NjM5IDMuNTI1NTMwNyw5Ljk2MTc0NDMgTCAwLjE1MTE1NTA0LDYuNjczMDk3OSBDIC0wLjE0NDkyMDM2LDYuMzg0MDkzIDAuMDE4NTgzOTYsNS44ODEyMDY2IDAuNDI3Nzg2NzEsNS44MjExMDc3IEwgNS4wOTA3NTMxLDUuMTQ0MTExNSBDIDUuMjUzMzczNiw1LjEyMDI0ODYgNS4zOTM4OTg5LDUuMDE4NjEwOCA1LjQ2NjM3MTEsNC44NzEwMTUgTCA3LjU1MjE1NiwwLjY0NTUzMzE2IGMgMC4xODI5NDgxLC0wLjM3MTE5ODk2IDAuNzEyMzQ4NiwtMC4zNzExOTg5NiAwLjg5NjE4MDQsMCBMIDEwLjUzMzIzOCw0Ljg3MTAxNSBjIDAuMDcyNDcsMC4xNDc1OTU4IDAuMjEyOTk3LDAuMjQ5MjMzNiAwLjM3NTYxNywwLjI3MzA5NjUgbCA0LjY2Mjk2NiwwLjY3Njk5NjIgYyAwLjQwOTIwNSwwLjA2MDA5OSAwLjU3MzU5MiwwLjU2Mjk4NTMgMC4yNzY2MzMsMC44NTE5OTAyIGwgLTMuMzczNDkzLDMuMjg4NjQ2NCBjIC0wLjExODQyOSwwLjExNDg5NDcgLTAuMTcxNDU4LDAuMjgwMTY2NyAtMC4xNDQwNiwwLjQ0MTkwMzcgbCAwLjc5NjMxMSw0LjY0NDQwNyBjIDAuMDcwNzEsMC40MDgzMTkgLTAuMzU3OTQyLDAuNzE5NDE4IC0wLjcyMzgzOCwwLjUyNTg2NCBMIDguMjMyNjg3NiwxMy4zODIwNzcgYyAtMC4xNDU4MjgzLC0wLjA3NjkgLTAuMzE5MDU0NCwtMC4wNzY5IC0wLjQ2NDg4MjcsMCB6IgogICAgIGlkPSJmYXYtaWNvbiIKICAgICBzdHlsZT0iZmlsbDojZmZiZjAwO2ZpbGwtb3BhY2l0eToxO3N0cm9rZS13aWR0aDoxIiAvPgo8L3N2Zz4K"

/***/ },

/***/ "./src/playground/messages/icon--fired.svg"
/*!*************************************************!*\
  !*** ./src/playground/messages/icon--fired.svg ***!
  \*************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/4e20ec1cacc5cb80a6c049bb4cae35f8.svg";

/***/ },

/***/ "./src/playground/messages/icon--forked.svg"
/*!**************************************************!*\
  !*** ./src/playground/messages/icon--forked.svg ***!
  \**************************************************/
(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIyMC43NzcwNCIgaGVpZ2h0PSIyMy4wODU1OSIgdmlld0JveD0iMCwwLDIwLjc3NzA0LDIzLjA4NTU5Ij48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjI5LjYxMTQ4LC0xNjguNDU3MjEpIj48ZyBmaWxsPSIjODA4MDgwIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIj48cGF0aCBkPSJNMjMzLjA3NDMzLDE3MC43NjU3N2MtMC42Mzc0OSwwIC0xLjE1NDI4LDAuNTE2NzkgLTEuMTU0MjgsMS4xNTQyOGMwLDAuNjM3NDkgMC41MTY3OSwxLjE1NDI4IDEuMTU0MjgsMS4xNTQyOGMwLjYzNzQ5LDAgMS4xNTQyOCwtMC41MTY3OSAxLjE1NDI4LC0xLjE1NDI4YzAsLTAuNjM3NDkgLTAuNTE2NzksLTEuMTU0MjggLTEuMTU0MjgsLTEuMTU0Mjh6TTIzNi41MzcxNiwxNzEuOTIwMDVjMCwxLjUwNzc0IC0wLjk2MzYsMi43OTA0MiAtMi4zMDg1NiwzLjI2NTc5djEuMzUxMzNjMCwxLjI3NTAyIDEuMDMzNTgsMi4zMDg1NiAyLjMwODU2LDIuMzA4NTZjMS4zNzkwMiwwIDIuNjE2ODcsMC42MDQ2MSAzLjQ2Mjg0LDEuNTYzMTJjMC44NDU5NywtMC45NTg1MSAyLjA4MzgyLC0xLjU2MzEyIDMuNDYyODQsLTEuNTYzMTJjMS4yNzUwMiwwIDIuMzA4NTYsLTEuMDMzNTQgMi4zMDg1NiwtMi4zMDg1NnYtMS4zNTEzM2MtMS4zNDQ5NywtMC40NzUzNyAtMi4zMDg1NiwtMS43NTgwNSAtMi4zMDg1NiwtMy4yNjU3OWMwLC0xLjkxMjQ3IDEuNTUwMzEsLTMuNDYyODQgMy40NjI4NCwtMy40NjI4NGMxLjkxMjUzLDAgMy40NjI4NCwxLjU1MDM3IDMuNDYyODQsMy40NjI4NGMwLDEuNTA3NzQgLTAuOTYzNTksMi43OTA0MiAtMi4zMDg1NiwzLjI2NTc5djEuMzUxMzNjMCwyLjU0OTkyIC0yLjA2NzIsNC42MTcxMiAtNC42MTcxMiw0LjYxNzEyYy0xLjI3NTAyLDAgLTIuMzA4NTYsMS4wMzM1NCAtMi4zMDg1NiwyLjMwODU2djEuMzUxMzFjMS4zNDQ5NywwLjQ3NTMzIDIuMzA4NTYsMS43NTgwOCAyLjMwODU2LDMuMjY1OGMwLDEuOTEyNTMgLTEuNTUwMzEsMy40NjI4NCAtMy40NjI4NCwzLjQ2Mjg0Yy0xLjkxMjUzLDAgLTMuNDYyODQsLTEuNTUwMzEgLTMuNDYyODQsLTMuNDYyODRjMCwtMS41MDc3MiAwLjk2MzYsLTIuNzkwNDcgMi4zMDg1NiwtMy4yNjU4di0xLjM1MTMxYzAsLTEuMjc1MDIgLTEuMDMzNTQsLTIuMzA4NTYgLTIuMzA4NTYsLTIuMzA4NTZjLTIuNTQ5OTYsMCAtNC42MTcxMiwtMi4wNjcyIC00LjYxNzEyLC00LjYxNzEydi0xLjM1MTMzYy0xLjM0NDk1LC0wLjQ3NTM3IC0yLjMwODU2LC0xLjc1ODA1IC0yLjMwODU2LC0zLjI2NTc5YzAsLTEuOTEyNDcgMS41NTAzNywtMy40NjI4NCAzLjQ2Mjg0LC0zLjQ2Mjg0YzEuOTEyNDcsMCAzLjQ2Mjg0LDEuNTUwMzcgMy40NjI4NCwzLjQ2Mjg0ek0yNDAsMTg2LjkyNTY3Yy0wLjYzNzUxLDAgLTEuMTU0MjgsMC41MTY3NyAtMS4xNTQyOCwxLjE1NDI4YzAsMC42Mzc1MSAwLjUxNjc3LDEuMTU0MjggMS4xNTQyOCwxLjE1NDI4YzAuNjM3NTEsMCAxLjE1NDI4LC0wLjUxNjc3IDEuMTU0MjgsLTEuMTU0MjhjMCwtMC42Mzc1MSAtMC41MTY3NywtMS4xNTQyOCAtMS4xNTQyOCwtMS4xNTQyOHpNMjQ2LjkyNTY3LDE3My4wNzQzM2MwLjYzNzUxLDAgMS4xNTQyOCwtMC41MTY3OSAxLjE1NDI4LC0xLjE1NDI4YzAsLTAuNjM3NDkgLTAuNTE2NzcsLTEuMTU0MjggLTEuMTU0MjgsLTEuMTU0MjhjLTAuNjM3NTEsMCAtMS4xNTQyOCwwLjUxNjc5IC0xLjE1NDI4LDEuMTU0MjhjMCwwLjYzNzQ5IDAuNTE2NzcsMS4xNTQyOCAxLjE1NDI4LDEuMTU0Mjh6Ii8+PC9nPjwvZz48L3N2Zz48IS0tcm90YXRpb25DZW50ZXI6MTAuMzg4NTIyMTg0Nzc2ODY6MTEuNTQyNzkxMzE2NDE4NjU4LS0+Cg=="

/***/ },

/***/ "./src/playground/messages/icon--new-follower.svg"
/*!********************************************************!*\
  !*** ./src/playground/messages/icon--new-follower.svg ***!
  \********************************************************/
(module) {

module.exports = "data:image/svg+xml;base64,PHN2ZwogICB3aWR0aD0iMjQiCiAgIGhlaWdodD0iMjQiCiAgIHZpZXdCb3g9IjAgMCAyNCAyNCIKICAgdmVyc2lvbj0iMS4xIgogICBpZD0ic3ZnMSIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB4bWxuczpzdmc9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcwogICAgIGlkPSJkZWZzMSIgLz4KICA8cGF0aAogICAgIGQ9Ik0gMTIsMCBDIDkuMTE4NTE0MiwtMi45MjE3Mzg5ZS03IDYuNzgyNjA4MiwyLjMzNTkwNTYgNi43ODI2MDg2LDUuMjE3MzkxNSBjIDAuMDA5MzYsMS41MzcyMDkgMC42OTYxMzk4LDIuOTkyMDU5MiAxLjg3NzAzOCwzLjk3NjIyMyAtMy4yNDIzMDYsMS43MDc3MzM1IC01LjUyOTIxMiw1LjgyMzAxNzUgLTUuNTI5MjEyMSwxMC42MzI0NzM1IDFlLTcsMi4zMDUxODggMy45NzEwMzk2LDQuMTczOTEzIDguODY5NTY1NSw0LjE3MzkxMyA0Ljg5ODUyNSwwIDguODY5NTY1LC0xLjg2ODcyNSA4Ljg2OTU2NSwtNC4xNzM5MTMgMCwtNC43OTg2OTggLTIuMjc2MDE3LC04LjkwNzYxNiAtNS41MDY3OTMsLTEwLjYyMjI4MzMgMS4xNzUyNTQsLTAuOTkwNzI2MiAxLjg1MzgyNywtMi40NDkyODYzIDEuODU0NjIsLTMuOTg2NDEzMiBDIDE3LjIxNzM5MSwyLjMzNTkwNTYgMTQuODgxNDg2LC0yLjkyMTczODllLTcgMTIsMCBaIgogICAgIHN0eWxlPSJmaWxsOiM0MGEwZmY7c3Ryb2tlLXdpZHRoOjAiCiAgICAgaWQ9InBhdGg2IiAvPgo8L3N2Zz4K"

/***/ },

/***/ "./src/playground/messages/icon--promoted.svg"
/*!****************************************************!*\
  !*** ./src/playground/messages/icon--promoted.svg ***!
  \****************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/862a0dd71195ef9c70863af70c4fc30d.svg";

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
/******/ 			"messages": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors-node_modules_classnames_index_js-node_modules_css-loader_dist_runtime_api_js-node_mod-a64886","vendors-node_modules_microbit_microbit-universal-hex_dist_esm5_universal-hex_js-node_modules_-b8081a","src_addons_settings-store-singleton_js","src_components_tw-fancy-checkbox_checkbox_jsx-src_lib_brand_js-src_lib_detect-locale_js-src_l-7e08ad","src_addons_entry_js-src_lib_app-state-hoc_jsx-src_lib_tw-state-manager-hoc_jsx-src_playground-50f80e","src_playground_render-interface_jsx"], () => (__webpack_require__("./src/playground/messages/messages.jsx")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	GUI = __webpack_exports__;
/******/ 	
/******/ })()
;
//# sourceMappingURL=messages.js.map