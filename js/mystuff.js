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

/***/ "./src/playground/mystuff/mystuff.jsx"
/*!********************************************!*\
  !*** ./src/playground/mystuff/mystuff.jsx ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../lib/app-state-hoc.jsx */ "./src/lib/app-state-hoc.jsx");
/* harmony import */ var _app_target__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../app-target */ "./src/playground/app-target.js");
/* harmony import */ var _mystuff_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./mystuff.css */ "./src/playground/mystuff/mystuff.css");
/* harmony import */ var _components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../components/spinner/spinner.jsx */ "./src/components/spinner/spinner.jsx");
/* harmony import */ var _render_interface_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../render-interface.jsx */ "./src/playground/render-interface.jsx");
/* harmony import */ var _components_button_button_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/menu-bar/lazy-menu-bar.jsx */ "./src/components/menu-bar/lazy-menu-bar.jsx");
/* harmony import */ var _lib_brand__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../lib/brand */ "./src/lib/brand.js");
/* harmony import */ var _lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../lib/themes/guiHelpers */ "./src/lib/themes/guiHelpers.js");
/* harmony import */ var _lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../lib/themes/themePersistance */ "./src/lib/themes/themePersistance.js");
/* harmony import */ var _lib_dash_api_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../lib/dash-api.js */ "./src/lib/dash-api.js");
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
;















/* eslint-disable react/jsx-no-literals */

const theme = (0,_lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_13__.detectTheme)();
(0,_lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_12__.applyGuiColors)(theme);
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_3__.defineMessages)({
  title: {
    "id": "dash.mystuff.title",
    "defaultMessage": "My Stuff"
  },
  hoverText: {
    "id": "tw.studioview.hoverText",
    "defaultMessage": "{title} by {author}"
  },
  confirmDeleteProject: {
    "id": "dash.mystuff.confirmDeleteProject",
    "defaultMessage": "Are you sure you want to delete {projectName}? This action CANNOT be undone!"
  },
  confirmDeleteStudio: {
    "id": "dash.mystuff.confirmDeleteStudio",
    "defaultMessage": "Are you sure you want to delete {studioName}? This action CANNOT be undone!"
  },
  deletedOnlyFromProfile: {
    "id": "dash.mystuff.deletedOnlyFromProfile",
    "defaultMessage": "Project deleted from your profile, but it still accessable via ID - full deletion requested"
  }
});
const MyStuff = props => {
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    userData = _useState2[0],
    setUserData = _useState2[1];
  const _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]),
    _useState4 = _slicedToArray(_useState3, 2),
    projects = _useState4[0],
    setProjects = _useState4[1];
  const _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(40),
    _useState6 = _slicedToArray(_useState5, 1),
    limit = _useState6[0];
  const _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0),
    _useState8 = _slicedToArray(_useState7, 2),
    offset = _useState8[0],
    setOffset = _useState8[1];
  const _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true),
    _useState0 = _slicedToArray(_useState9, 2),
    hasMore = _useState0[0],
    setHasMore = _useState0[1];
  const _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState10 = _slicedToArray(_useState1, 2),
    loadMoreButtonDisabled = _useState10[0],
    setLoadMoreButtonDisabled = _useState10[1];
  const _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]),
    _useState12 = _slicedToArray(_useState11, 2),
    studios = _useState12[0],
    setStudios = _useState12[1];
  const _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0),
    _useState14 = _slicedToArray(_useState13, 2),
    studiosOffset = _useState14[0],
    setStudiosOffset = _useState14[1];
  const _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true),
    _useState16 = _slicedToArray(_useState15, 2),
    studiosHaveMore = _useState16[0],
    setStudiosHaveMore = _useState16[1];
  const _useState17 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState18 = _slicedToArray(_useState17, 2),
    loadMoreStudiosDisabled = _useState18[0],
    setLoadMoreStudiosDisabled = _useState18[1];
  const _useState19 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState20 = _slicedToArray(_useState19, 2),
    creatingStudio = _useState20[0],
    setCreatingStudio = _useState20[1];
  const _useState21 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true),
    _useState22 = _slicedToArray(_useState21, 2),
    loading = _useState22[0],
    setLoading = _useState22[1];
  const _useState23 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState24 = _slicedToArray(_useState23, 2),
    error = _useState24[0],
    setError = _useState24[1];
  const fetchProjects = async (userId, currentOffset) => {
    setLoadMoreButtonDisabled(true);
    try {
      const projectsRes = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_14__.requestDashApi)("/users/profiles/".concat(userId, "/projects?limit=").concat(limit, "&offset=").concat(currentOffset), {
        credentials: 'include'
      });
      const projectsData = await projectsRes.json();
      if (!projectsData.ok) throw new Error(projectsData.error);
      setProjects(prevProjects => currentOffset === 0 ? projectsData.projects || [] : [...prevProjects, ...(projectsData.projects || [])]);
      setHasMore((projectsData.projects || []).length === limit);
      setOffset(currentOffset);
    } catch (catchedError) {
      setError(catchedError.message);
    } finally {
      setLoadMoreButtonDisabled(false);
    }
  };
  const fetchStudios = async (userId, currentOffset) => {
    setLoadMoreStudiosDisabled(true);
    try {
      const studiosRes = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_14__.requestDashApi)("/users/profiles/".concat(userId, "/studios?limit=").concat(limit, "&offset=").concat(currentOffset), {
        credentials: 'include'
      });
      const studiosData = await studiosRes.json();
      if (!studiosData.ok) throw new Error(studiosData.error);
      setStudios(prevStudios => currentOffset === 0 ? studiosData.studios || [] : [...prevStudios, ...(studiosData.studios || [])]);
      setStudiosHaveMore((studiosData.studios || []).length === limit);
      setStudiosOffset(currentOffset);
    } catch (catchedError) {
      setError(catchedError.message);
    } finally {
      setLoadMoreStudiosDisabled(false);
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    document.title = "".concat(props.intl.formatMessage(messages.title), " - ").concat(_lib_brand__WEBPACK_IMPORTED_MODULE_11__.APP_NAME);
    const fetchFullProfile = async () => {
      setLoading(true);
      const session = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_14__["default"])();
      if (!session || !session.id) {
        setError('Not logged in');
        setLoading(false);
        return;
      }
      try {
        const userRes = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_14__.requestDashApi)("/users/profiles/".concat(session.id));
        const userDataResult = await userRes.json();
        if (!userDataResult.ok) throw new Error(userDataResult.error);
        setUserData(userDataResult.user);
        await Promise.all([fetchProjects(session.id, 0), fetchStudios(session.id, 0)]);
      } catch (catchedError) {
        setError(catchedError.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFullProfile();
  }, []);
  const handleCreateStudio = async () => {
    setCreatingStudio(true);
    try {
      const response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_14__.requestDashApi)('/studios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: 'Untitled Studio',
          description: ''
        }),
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.ok) throw new Error(data.error || 'Failed to create studio');
      window.location.href = "./studio#".concat(data.studio.id);
    } catch (catchedError) {
      // eslint-disable-next-line no-alert
      alert("Error creating studio: ".concat(catchedError.message));
    } finally {
      setCreatingStudio(false);
    }
  };
  const handleDeleteProject = async projectId => {
    const project = projects.find(p => p.id === projectId);
    if (!project ||
    // eslint-disable-next-line no-alert
    !window.confirm(props.intl.formatMessage(messages.confirmDeleteProject, {
      projectName: project.name
    }))) {
      return;
    }
    try {
      const res = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_14__.requestDashApi)("/projects/".concat(projectId), {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      if (res.status_code === 202) {
        // eslint-disable-next-line no-alert
        alert(props.intl.formatMessage(messages.deletedOnlyFromProfile));
      }
      setProjects(prevProjects => prevProjects.filter(p => p.id !== projectId));
    } catch (catchedError) {
      // eslint-disable-next-line no-alert
      alert("Error deleting ".concat(project.name, " project: ").concat(catchedError.message));
    }
  };
  const handleDeleteStudio = async studioId => {
    const studio = studios.find(item => item.id === studioId);
    if (!studio ||
    // eslint-disable-next-line no-alert
    !window.confirm(props.intl.formatMessage(messages.confirmDeleteStudio, {
      studioName: studio.name
    }))) {
      return;
    }
    try {
      const res = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_14__.requestDashApi)("/studios/".concat(studioId), {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setStudios(prevStudios => prevStudios.filter(item => item.id !== studioId));
    } catch (catchedError) {
      // eslint-disable-next-line no-alert
      alert("Error deleting ".concat(studio.name, " studio: ").concat(catchedError.message));
    }
  };
  if (loading) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.spinner
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      level: 'primary',
      showLazyMessages: true,
      large: true
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_8__.Footer, null));
  }
  if (error) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, "Error: ", error), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_8__.Footer, null));
  }
  if (!userData) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, "Failed to load user data"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_8__.Footer, null));
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.container,
    dir: props.isRtl ? 'rtl' : 'ltr'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.mystuffWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "My Stuff",
    id: "dash.mystuff.title"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.createButtons
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.createButton
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => {
      window.location.href = './editor';
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "New project",
    id: "dash.mystuff.createProject"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.createButton,
    disabled: creatingStudio
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: handleCreateStudio
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "New studio",
    id: "dash.mystuff.createStudio"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Projects",
    id: "dash.mystuff.projects"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.projectGrid
  }, projects.map(project => {
    var _project$stats;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      key: project.id,
      className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.projectCard
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.thumbWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
      draggable: false,
      src: "https://api.dashblocks.org/projects/thumbnails/".concat(project.thumbnailId || 1),
      alt: project.id
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.projectInfo
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h4", {
      // eslint-disable-next-line react/jsx-no-bind
      onClick: () => window.open("./#".concat(project.id), '_blank'),
      title: props.intl.formatMessage(messages.hoverText, {
        author: userData.username,
        title: project.name
      })
    }, project.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
      className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.seeInsideButton
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => window.open("./editor#".concat(project.id), '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "See inside",
      id: "tw.menuBar.seeInside"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.projectStats
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "{fires} fires" // TODO: Icon + count
      ,

      id: "dash.project.stats.fires",
      values: {
        fires: ((_project$stats = project.stats) === null || _project$stats === void 0 ? void 0 : _project$stats.fires) || 0
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
      className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.deleteProjectButton
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => handleDeleteProject(project.id)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Delete",
      id: "dash.mystuff.delete"
    }))));
  }), hasMore && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.loadMoreButton,
    disabled: loadMoreButtonDisabled
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => {
      const newOffset = offset + limit;
      setOffset(newOffset);
      fetchProjects(userData.id, newOffset);
    }
  }, loadMoreButtonDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Load more",
    id: "dash.messages.loadMore"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h3", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Studios",
    id: "dash.mystuff.studios"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.studioGrid
  }, studios.map(studio => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    key: studio.id,
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.studioCard
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => window.open("./studio#".concat(studio.id), '_blank')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.studioThumbWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    draggable: false,
    src: "https://api.dashblocks.org/studios/thumbnails/".concat(studio.thumbnailId || 1),
    alt: studio.id
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.studioInfo
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h4", null, studio.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.deleteProjectButton
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: event => {
      event.stopPropagation();
      handleDeleteStudio(studio.id);
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Delete",
    id: "dash.mystuff.delete"
  }))))), studiosHaveMore && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.loadMoreButton,
    disabled: loadMoreStudiosDisabled
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => fetchStudios(userData.id, studiosOffset + limit)
  }, loadMoreStudiosDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
    className: _mystuff_css__WEBPACK_IMPORTED_MODULE_6__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
    defaultMessage: "Load more",
    id: "dash.mystuff.loadMoreStudios"
  }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_8__.Footer, null)));
};
MyStuff.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_3__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool)
};
const mapStateToProps = state => ({
  isRtl: state.locales.isRtl
});
const mapDispatchToProps = () => ({});
const ConnectedMyStuff = (0,react_intl__WEBPACK_IMPORTED_MODULE_3__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_2__.connect)(mapStateToProps, mapDispatchToProps)(MyStuff));
const WrappedMyStuff = (0,_lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_4__["default"])(ConnectedMyStuff);
(0,_app_target__WEBPACK_IMPORTED_MODULE_5__["default"])(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(WrappedMyStuff, null));

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/mystuff/mystuff.css"
/*!*******************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/mystuff/mystuff.css ***!
  \*******************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   container: () => (/* binding */ container),
/* harmony export */   "create-button": () => (/* binding */ _3),
/* harmony export */   "create-buttons": () => (/* binding */ _2),
/* harmony export */   createButton: () => (/* binding */ createButton),
/* harmony export */   createButtons: () => (/* binding */ createButtons),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "delete-project-button": () => (/* binding */ _e),
/* harmony export */   deleteProjectButton: () => (/* binding */ deleteProjectButton),
/* harmony export */   "load-more-button": () => (/* binding */ _d),
/* harmony export */   loadMoreButton: () => (/* binding */ loadMoreButton),
/* harmony export */   "mystuff-wrapper": () => (/* binding */ _1),
/* harmony export */   mystuffWrapper: () => (/* binding */ mystuffWrapper),
/* harmony export */   "project-card": () => (/* binding */ _9),
/* harmony export */   "project-grid": () => (/* binding */ _4),
/* harmony export */   "project-info": () => (/* binding */ _b),
/* harmony export */   "project-stats": () => (/* binding */ _f),
/* harmony export */   projectCard: () => (/* binding */ projectCard),
/* harmony export */   projectGrid: () => (/* binding */ projectGrid),
/* harmony export */   projectInfo: () => (/* binding */ projectInfo),
/* harmony export */   projectStats: () => (/* binding */ projectStats),
/* harmony export */   section: () => (/* binding */ section),
/* harmony export */   "see-inside-button": () => (/* binding */ _c),
/* harmony export */   seeInsideButton: () => (/* binding */ seeInsideButton),
/* harmony export */   spinner: () => (/* binding */ spinner),
/* harmony export */   "studio-card": () => (/* binding */ _6),
/* harmony export */   "studio-grid": () => (/* binding */ _5),
/* harmony export */   "studio-info": () => (/* binding */ _8),
/* harmony export */   "studio-thumb-wrapper": () => (/* binding */ _7),
/* harmony export */   studioCard: () => (/* binding */ studioCard),
/* harmony export */   studioGrid: () => (/* binding */ studioGrid),
/* harmony export */   studioInfo: () => (/* binding */ studioInfo),
/* harmony export */   studioThumbWrapper: () => (/* binding */ studioThumbWrapper),
/* harmony export */   "thumb-wrapper": () => (/* binding */ _a),
/* harmony export */   thumbWrapper: () => (/* binding */ thumbWrapper)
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

.mystuff_container_ZTAeH {
    position: absolute;
    left: 0;
    width: 100%;
    max-width: 100%;
    background: var(--page-background);
    color: var(--page-foreground);
}

.mystuff_mystuff-wrapper_BKWOc {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    background: var(--ui-primary);
    margin: 0px;
    padding: 0.5rem;
    width: 100%;
}

.mystuff_section_m8mU8 {
    width: 100%;
    max-width: 900px;
    background: var(--ui-white);
    margin: 0px;
    padding: 0.5rem;
    border-radius: 0.5rem;
    border: 0.0625rem solid var(--ui-black-transparent);
}

.mystuff_create-buttons_pyfU_ {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
}

.mystuff_create-button_Azyrs {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: white;
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    display: inline-block;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
}

.mystuff_section_m8mU8 h3 {
    margin: 0.5rem 0;
}

.mystuff_spinner_RcdmE {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 10vh;
}

.mystuff_project-grid_ZvG3s {
    display: flex;
    flex-direction: column;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
}

.mystuff_studio-grid_BAlkj {
    display: flex;
    flex-direction: column;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.5rem;
    gap: 0.5rem;
}

.mystuff_studio-card_N2Yy1 {
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    overflow: hidden;
    background-color: var(--ui-secondary);
    cursor: pointer;
    display: flex;
    align-items: center;
}

.mystuff_studio-thumb-wrapper_GTdjV {
    flex: 0 1 13.5rem;
    max-width: 45%;
}

.mystuff_studio-thumb-wrapper_GTdjV img {
    display: block;
    aspect-ratio: 3 / 2;
    width: 100%;
    height: auto;
    object-fit: cover;
}

.mystuff_studio-info__z722 {
    padding: 0.75rem;
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    min-width: 0;
}

.mystuff_project-card_iuc_Y {
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    overflow: hidden;
    background-color: var(--ui-secondary);
    display: flex;
    align-items: center;
}

.mystuff_thumb-wrapper_ZVyC3 {
    height: 9rem;
}

.mystuff_thumb-wrapper_ZVyC3 img {
    aspect-ratio: 4 / 3;
    height: 9rem;
    background: #f3f4f6;
}

.mystuff_project-info_LCOI0 {
    padding: 0.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.mystuff_project-info_LCOI0 h4 {
    margin: 0 0 0.5rem 0;
    cursor: pointer;
}

.mystuff_project-info_LCOI0 p {
    font-size: 0.85rem;
    color: #4b5563;
    margin: 0;
}

.mystuff_see-inside-button_pT_9a {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: white;
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    display: inline-block;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
}

.mystuff_load-more-button_MpoMv {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: white;
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    display: inline-block;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
}

.mystuff_delete-project-button_TXtXJ {
    color: red;
}

.mystuff_project-stats_gHUFW {
    margin: 0 0 0.5rem 0;
    margin-left: auto;
}

.mystuff_project-stats_gHUFW p {
    text-align: center;
}
`, "",{"version":3,"sources":["webpack://./src/playground/mystuff/mystuff.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;sDACsD;;AAEtD,+CAA+C;;AAE/C;;;;CAIC;;AAED,+CAA+C;;AAE/C,wDAAwD;;AAExD,iCAAiC;;AAEjC,+CAA+C;;AAE/C,2DAA2D;;AAE3D,oBAAoB;;AAEpB,oEAAoE;;AAEpE,wCAAwC;;AAExC,kBAAkB;;AAElB,kBAAkB;;AAElB,0DAA0D;;AAE1D,8FAA8F;;AAE9F;;;;;;IAMI,SAAS;IACT,UAAU;IACV,SAAS;AACb;;AAEA;;;;;IAKI,iBAAiB;IACjB,kBAAkB;AACtB;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,eAAe;AACnB;;AAEA;IACI,wBAAwB;IACxB,eAAe;IACf,0BAA0B;AAC9B;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,2DAA2D;IAC3D,WAAW;AACf;;AAEA;IACI,kBAAkB;IAClB,OAAO;IACP,WAAW;IACX,eAAe;IACf,kCAAkC;IAClC,6BAA6B;AACjC;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,WAAW;IACX,6BAA6B;IAC7B,WAAW;IACX,eAAe;IACf,WAAW;AACf;;AAEA;IACI,WAAW;IACX,gBAAgB;IAChB,2BAA2B;IAC3B,WAAW;IACX,eAAe;IACf,qBAAqB;IACrB,mDAAmD;AACvD;;AAEA;IACI,aAAa;IACb,eAAe;IACf,WAAW;IACX,qBAAqB;AACzB;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,YAAY;IACZ,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,qBAAqB;IACrB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,gBAAgB;AACpB;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mBAAmB;IACnB,YAAY;AAChB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;AACf;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mDAAmD;IACnD,qBAAqB;IACrB,eAAe;IACf,WAAW;AACf;;AAEA;IACI,mDAAmD;IACnD,qBAAqB;IACrB,gBAAgB;IAChB,qCAAqC;IACrC,eAAe;IACf,aAAa;IACb,mBAAmB;AACvB;;AAEA;IACI,iBAAiB;IACjB,cAAc;AAClB;;AAEA;IACI,cAAc;IACd,mBAAmB;IACnB,WAAW;IACX,YAAY;IACZ,iBAAiB;AACrB;;AAEA;IACI,gBAAgB;IAChB,aAAa;IACb,OAAO;IACP,mBAAmB;IACnB,8BAA8B;IAC9B,WAAW;IACX,YAAY;AAChB;;AAEA;IACI,mDAAmD;IACnD,qBAAqB;IACrB,gBAAgB;IAChB,qCAAqC;IACrC,aAAa;IACb,mBAAmB;AACvB;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,mBAAmB;IACnB,YAAY;IACZ,mBAAmB;AACvB;;AAEA;IACI,gBAAgB;IAChB,aAAa;IACb,sBAAsB;IACtB,WAAW;AACf;;AAEA;IACI,oBAAoB;IACpB,eAAe;AACnB;;AAEA;IACI,kBAAkB;IAClB,cAAc;IACd,SAAS;AACb;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,YAAY;IACZ,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,qBAAqB;IACrB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,YAAY;IACZ,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,qBAAqB;IACrB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,UAAU;AACd;;AAEA;IACI,oBAAoB;IACpB,iBAAiB;AACrB;;AAEA;IACI,kBAAkB;AACtB","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n\n/* tooltips should go over add buttons if they overlap */\n\n/* monitors go over add buttons */\n\n/* \"ask\" block text input goes above monitors */\n\n/* menu-bar should go over monitors, alerts and tutorials */\n\n/* behind menu-bar */\n\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n\n/* so it is draggable into other panes */\n\n/* behind modals */\n\n/* behind modals */\n\n/* in most interfaces, the context menu is always on top */\n\n/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */\n\nh1,\nh2,\nh3,\nh4,\nh5,\np {\n    margin: 0;\n    padding: 0;\n    border: 0;\n}\n\nh1,\nh2,\nh3,\nh4,\nh5 {\n    font-weight: bold;\n    line-height: 1.7em;\n}\n\nh1 {\n    font-weight: 2.5rem;\n}\n\nh2 {\n    font-weight: 2rem;\n}\n\nh3 {\n    font-size: 1.4rem;\n}\n\nh4 {\n    font-size: 1rem;\n}\n\na {\n    color: var(--link-color);\n    cursor: pointer;\n    text-decoration: underline;\n}\n\n* {\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    margin: 0px;\n}\n\n.container {\n    position: absolute;\n    left: 0;\n    width: 100%;\n    max-width: 100%;\n    background: var(--page-background);\n    color: var(--page-foreground);\n}\n\n.mystuff-wrapper {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 0.5rem;\n    background: var(--ui-primary);\n    margin: 0px;\n    padding: 0.5rem;\n    width: 100%;\n}\n\n.section {\n    width: 100%;\n    max-width: 900px;\n    background: var(--ui-white);\n    margin: 0px;\n    padding: 0.5rem;\n    border-radius: 0.5rem;\n    border: 0.0625rem solid var(--ui-black-transparent);\n}\n\n.create-buttons {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem;\n    margin-bottom: 0.5rem;\n}\n\n.create-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: white;\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    display: inline-block;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.section h3 {\n    margin: 0.5rem 0;\n}\n\n.spinner {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 10vh;\n}\n\n.project-grid {\n    display: flex;\n    flex-direction: column;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n}\n\n.studio-grid {\n    display: flex;\n    flex-direction: column;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.5rem;\n    gap: 0.5rem;\n}\n\n.studio-card {\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    overflow: hidden;\n    background-color: var(--ui-secondary);\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n}\n\n.studio-thumb-wrapper {\n    flex: 0 1 13.5rem;\n    max-width: 45%;\n}\n\n.studio-thumb-wrapper img {\n    display: block;\n    aspect-ratio: 3 / 2;\n    width: 100%;\n    height: auto;\n    object-fit: cover;\n}\n\n.studio-info {\n    padding: 0.75rem;\n    display: flex;\n    flex: 1;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.5rem;\n    min-width: 0;\n}\n\n.project-card {\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    overflow: hidden;\n    background-color: var(--ui-secondary);\n    display: flex;\n    align-items: center;\n}\n\n.thumb-wrapper {\n    height: 9rem;\n}\n\n.thumb-wrapper img {\n    aspect-ratio: 4 / 3;\n    height: 9rem;\n    background: #f3f4f6;\n}\n\n.project-info {\n    padding: 0.75rem;\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.project-info h4 {\n    margin: 0 0 0.5rem 0;\n    cursor: pointer;\n}\n\n.project-info p {\n    font-size: 0.85rem;\n    color: #4b5563;\n    margin: 0;\n}\n\n.see-inside-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: white;\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    display: inline-block;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.load-more-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: white;\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    display: inline-block;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.delete-project-button {\n    color: red;\n}\n\n.project-stats {\n    margin: 0 0 0.5rem 0;\n    margin-left: auto;\n}\n\n.project-stats p {\n    text-align: center;\n}\n"],"sourceRoot":""}]);
// Exports
var container = `mystuff_container_ZTAeH`;
var _1 = `mystuff_mystuff-wrapper_BKWOc`;

var mystuffWrapper = `mystuff_mystuff-wrapper_BKWOc`;
var section = `mystuff_section_m8mU8`;
var _2 = `mystuff_create-buttons_pyfU_`;

var createButtons = `mystuff_create-buttons_pyfU_`;
var _3 = `mystuff_create-button_Azyrs`;

var createButton = `mystuff_create-button_Azyrs`;
var spinner = `mystuff_spinner_RcdmE`;
var _4 = `mystuff_project-grid_ZvG3s`;

var projectGrid = `mystuff_project-grid_ZvG3s`;
var _5 = `mystuff_studio-grid_BAlkj`;

var studioGrid = `mystuff_studio-grid_BAlkj`;
var _6 = `mystuff_studio-card_N2Yy1`;

var studioCard = `mystuff_studio-card_N2Yy1`;
var _7 = `mystuff_studio-thumb-wrapper_GTdjV`;

var studioThumbWrapper = `mystuff_studio-thumb-wrapper_GTdjV`;
var _8 = `mystuff_studio-info__z722`;

var studioInfo = `mystuff_studio-info__z722`;
var _9 = `mystuff_project-card_iuc_Y`;

var projectCard = `mystuff_project-card_iuc_Y`;
var _a = `mystuff_thumb-wrapper_ZVyC3`;

var thumbWrapper = `mystuff_thumb-wrapper_ZVyC3`;
var _b = `mystuff_project-info_LCOI0`;

var projectInfo = `mystuff_project-info_LCOI0`;
var _c = `mystuff_see-inside-button_pT_9a`;

var seeInsideButton = `mystuff_see-inside-button_pT_9a`;
var _d = `mystuff_load-more-button_MpoMv`;

var loadMoreButton = `mystuff_load-more-button_MpoMv`;
var _e = `mystuff_delete-project-button_TXtXJ`;

var deleteProjectButton = `mystuff_delete-project-button_TXtXJ`;
var _f = `mystuff_project-stats_gHUFW`;

var projectStats = `mystuff_project-stats_gHUFW`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./src/playground/mystuff/mystuff.css"
/*!********************************************!*\
  !*** ./src/playground/mystuff/mystuff.css ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   container: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.container),
/* harmony export */   "create-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["create-button"]),
/* harmony export */   "create-buttons": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["create-buttons"]),
/* harmony export */   createButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.createButton),
/* harmony export */   createButtons: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.createButtons),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "delete-project-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["delete-project-button"]),
/* harmony export */   deleteProjectButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.deleteProjectButton),
/* harmony export */   "load-more-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["load-more-button"]),
/* harmony export */   loadMoreButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.loadMoreButton),
/* harmony export */   "mystuff-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["mystuff-wrapper"]),
/* harmony export */   mystuffWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.mystuffWrapper),
/* harmony export */   "project-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["project-card"]),
/* harmony export */   "project-grid": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["project-grid"]),
/* harmony export */   "project-info": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["project-info"]),
/* harmony export */   "project-stats": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["project-stats"]),
/* harmony export */   projectCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.projectCard),
/* harmony export */   projectGrid: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.projectGrid),
/* harmony export */   projectInfo: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.projectInfo),
/* harmony export */   projectStats: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.projectStats),
/* harmony export */   section: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.section),
/* harmony export */   "see-inside-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["see-inside-button"]),
/* harmony export */   seeInsideButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.seeInsideButton),
/* harmony export */   spinner: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.spinner),
/* harmony export */   "studio-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["studio-card"]),
/* harmony export */   "studio-grid": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["studio-grid"]),
/* harmony export */   "studio-info": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["studio-info"]),
/* harmony export */   "studio-thumb-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["studio-thumb-wrapper"]),
/* harmony export */   studioCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.studioCard),
/* harmony export */   studioGrid: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.studioGrid),
/* harmony export */   studioInfo: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.studioInfo),
/* harmony export */   studioThumbWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.studioThumbWrapper),
/* harmony export */   "thumb-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["thumb-wrapper"]),
/* harmony export */   thumbWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__.thumbWrapper)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./mystuff.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/mystuff/mystuff.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_mystuff_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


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
/******/ 			"mystuff": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors-node_modules_classnames_index_js-node_modules_css-loader_dist_runtime_api_js-node_mod-a64886","vendors-node_modules_microbit_microbit-universal-hex_dist_esm5_universal-hex_js-node_modules_-b8081a","src_addons_settings-store-singleton_js","src_components_tw-fancy-checkbox_checkbox_jsx-src_lib_brand_js-src_lib_detect-locale_js-src_l-7e08ad","src_addons_entry_js-src_lib_app-state-hoc_jsx-src_lib_tw-state-manager-hoc_jsx-src_playground-50f80e","src_playground_render-interface_jsx"], () => (__webpack_require__("./src/playground/mystuff/mystuff.jsx")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	GUI = __webpack_exports__;
/******/ 	
/******/ })()
;
//# sourceMappingURL=mystuff.js.map