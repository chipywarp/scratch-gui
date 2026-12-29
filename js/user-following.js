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

/***/ "./src/playground/user-following/user-following.jsx"
/*!**********************************************************!*\
  !*** ./src/playground/user-following/user-following.jsx ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _user_use_hash_id_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../user/use-hash-id.jsx */ "./src/playground/user/use-hash-id.jsx");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/app-state-hoc.jsx */ "./src/lib/app-state-hoc.jsx");
/* harmony import */ var _app_target__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../app-target */ "./src/playground/app-target.js");
/* harmony import */ var _user_following_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./user-following.css */ "./src/playground/user-following/user-following.css");
/* harmony import */ var _components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../components/spinner/spinner.jsx */ "./src/components/spinner/spinner.jsx");
/* harmony import */ var _render_interface_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../render-interface.jsx */ "./src/playground/render-interface.jsx");
/* harmony import */ var _components_button_button_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/menu-bar/lazy-menu-bar.jsx */ "./src/components/menu-bar/lazy-menu-bar.jsx");
/* harmony import */ var _lib_brand__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../lib/brand */ "./src/lib/brand.js");
/* harmony import */ var _lib_dash_api_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../lib/dash-api.js */ "./src/lib/dash-api.js");
/* harmony import */ var _lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../lib/themes/guiHelpers */ "./src/lib/themes/guiHelpers.js");
/* harmony import */ var _lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/themes/themePersistance */ "./src/lib/themes/themePersistance.js");
/* harmony import */ var _components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../components/dash-framed-avatar/framed-avatar.jsx */ "./src/components/dash-framed-avatar/framed-avatar.jsx");
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
;

















/* eslint-disable react/jsx-no-literals */

const theme = (0,_lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_15__.detectTheme)();
(0,_lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_14__.applyGuiColors)(theme);
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.defineMessages)({
  title: {
    "id": "dash.userFollowing.title",
    "defaultMessage": "{username}'s Following ({followingCount})"
  }
});
const UserFollowing = props => {
  const id = (0,_user_use_hash_id_jsx__WEBPACK_IMPORTED_MODULE_2__["default"])();
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    userData = _useState2[0],
    setUserData = _useState2[1];
  const _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]),
    _useState4 = _slicedToArray(_useState3, 2),
    following = _useState4[0],
    setFollowing = _useState4[1];
  const _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(40),
    _useState6 = _slicedToArray(_useState5, 2),
    limit = _useState6[0],
    _ = _useState6[1];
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
  const _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true),
    _useState12 = _slicedToArray(_useState11, 2),
    loading = _useState12[0],
    setLoading = _useState12[1];
  const _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState14 = _slicedToArray(_useState13, 2),
    error = _useState14[0],
    setError = _useState14[1];
  const fetchFollowing = async currentOffset => {
    setLoadMoreButtonDisabled(true);
    try {
      const followingRes = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_13__.requestDashApi)("/users/profiles/".concat(id, "/following?limit=").concat(limit, "&offset=").concat(currentOffset), {
        credentials: 'include'
      });
      if (!followingRes.ok) throw new Error('Failed to fetch following');
      const followingData = await followingRes.json();
      if (!followingData.ok) throw new Error(followingData.error);
      setFollowing(prevFollowing => [...prevFollowing, ...followingData.following]);
      setHasMore(followingData.following.length === limit);
    } catch (catchedError) {
      setError(catchedError.message);
    } finally {
      setLoading(false);
      setLoadMoreButtonDisabled(false);
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    document.title = "".concat(props.intl.formatMessage(messages.title, {
      username: 'User',
      followingCount: '?'
    }), " - ").concat(_lib_brand__WEBPACK_IMPORTED_MODULE_12__.APP_NAME);
    setLoading(true);
    setFollowing([]);
    setHasMore(true);
    setOffset(0);
    setError(null);
    const fetchData = async () => {
      const userReq = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_13__.requestDashApi)("/users/profiles/".concat(id));
      if (!userReq.ok) {
        setError('Failed to fetch user data');
        setLoading(false);
        return;
      }
      const user = await userReq.json();
      if (!user.ok) {
        setError(user.error);
        setLoading(false);
        return;
      }
      document.title = "".concat(props.intl.formatMessage(messages.title, {
        username: user.user.username,
        followingCount: user.user.profile.stats.following
      }), " - ").concat(_lib_brand__WEBPACK_IMPORTED_MODULE_12__.APP_NAME);
      setUserData(user.user);
      await fetchFollowing(0);
      setLoading(false);
    };
    fetchData();
  }, [id]);
  if (loading) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.spinner
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
      level: 'primary',
      showLazyMessages: true,
      large: true
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_9__.Footer, null));
  }
  if (error) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, "Error: ", error), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_9__.Footer, null));
  }
  if (!userData || !following) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, "Failed to load user data"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_9__.Footer, null));
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.container,
    dir: props.isRtl ? 'rtl' : 'ltr'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.userFollowingWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "{username}'s Following ({followingCount})",
    id: "dash.userFollowing.title",
    values: {
      username: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
        href: "user#".concat(userData.id)
      }, userData.username),
      followingCount: userData.profile.stats.following
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.followList
  }, following.length > 0 ? following.map(followed => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    key: followed.id,
    className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.followCard
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => window.open("./user#".concat(followed.id), '_blank')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
    avatarSrc: "https://api.dashblocks.org/users/avatars/".concat(followed.profile.avatarId),
    avatarClassName: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.followAvatar,
    className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.followAvatarContainer,
    frameId: followed.profile.avatarFrame
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.followUsername
  }, followed.username))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "This user is not following anyone",
    id: "dash.user.following.placeholder"
  }), hasMore && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
    className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.loadMoreButton,
    disabled: loadMoreButtonDisabled
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => {
      const newOffset = offset + limit;
      setOffset(newOffset);
      fetchFollowing(newOffset);
    }
  }, loadMoreButtonDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
    className: _user_following_css__WEBPACK_IMPORTED_MODULE_7__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Load more",
    id: "dash.messages.loadMore"
  }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_9__.Footer, null)));
};
UserFollowing.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_4__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool)
};
const mapStateToProps = state => ({
  isRtl: state.locales.isRtl
});
const mapDispatchToProps = () => ({});
const ConnectedUserFollowing = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_3__.connect)(mapStateToProps, mapDispatchToProps)(UserFollowing));
const WrappedUserFollowing = (0,_lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_5__["default"])(ConnectedUserFollowing);
(0,_app_target__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(WrappedUserFollowing, null));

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

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/user-following/user-following.css"
/*!*********************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/user-following/user-following.css ***!
  \*********************************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   container: () => (/* binding */ container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "follow-avatar": () => (/* binding */ _5),
/* harmony export */   "follow-avatar-container": () => (/* binding */ _4),
/* harmony export */   "follow-card": () => (/* binding */ _3),
/* harmony export */   "follow-list": () => (/* binding */ _2),
/* harmony export */   "follow-username": () => (/* binding */ _6),
/* harmony export */   followAvatar: () => (/* binding */ followAvatar),
/* harmony export */   followAvatarContainer: () => (/* binding */ followAvatarContainer),
/* harmony export */   followCard: () => (/* binding */ followCard),
/* harmony export */   followList: () => (/* binding */ followList),
/* harmony export */   followUsername: () => (/* binding */ followUsername),
/* harmony export */   "load-more-button": () => (/* binding */ _7),
/* harmony export */   loadMoreButton: () => (/* binding */ loadMoreButton),
/* harmony export */   section: () => (/* binding */ section),
/* harmony export */   spinner: () => (/* binding */ spinner),
/* harmony export */   "user-following-wrapper": () => (/* binding */ _1),
/* harmony export */   userFollowingWrapper: () => (/* binding */ userFollowingWrapper)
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

.user-following_container_IeTq6 {
    position: absolute;
    left: 0;
    width: 100%;
    max-width: 100%;
    background: var(--page-background);
    color: var(--page-foreground);
}

.user-following_user-following-wrapper_WI2Zz {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    background: var(--ui-primary);
    margin: 0px;
    padding: 0.5rem;
    width: 100%;
}

.user-following_section_VeIwB {
    width: 100%;
    max-width: 900px;
    background: var(--ui-white);
    margin: 0px;
    padding: 0.75rem;
    border-radius: 0.5rem;
    border: 0.0625rem solid var(--ui-black-transparent);
}

.user-following_spinner_nfkQw {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 10vh;
}

.user-following_follow-list_WBxXL {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr));
    justify-items: center;
    gap: 0.5rem;
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    padding: 0.75rem;
}

.user-following_follow-card_NIzBu {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 0.5rem;
    width: 100%;
    max-width: 6.5rem;
    margin: 0;
    cursor: pointer;
}

.user-following_follow-avatar-container_MwoQw {
    width: 4.5rem;
    height: 4.5rem;
}

.user-following_follow-avatar_rODMX {
    border-radius: 0.5rem;
}

.user-following_follow-username_f1jBC {
    font-size: 0.8rem;
    text-align: center;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: block;
}

.user-following_load-more-button_eLY4f {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: var(--ui-white);
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    cursor: pointer;
    border-radius: 0.25rem;
    grid-column: 1 / -1;
    width: 100%;
    display: block;
    justify-content: center;
}
`, "",{"version":3,"sources":["webpack://./src/playground/user-following/user-following.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;sDACsD;;AAEtD,+CAA+C;;AAE/C;;;;CAIC;;AAED,+CAA+C;;AAE/C,wDAAwD;;AAExD,iCAAiC;;AAEjC,+CAA+C;;AAE/C,2DAA2D;;AAE3D,oBAAoB;;AAEpB,oEAAoE;;AAEpE,wCAAwC;;AAExC,kBAAkB;;AAElB,kBAAkB;;AAElB,0DAA0D;;AAE1D,8FAA8F;;AAE9F;;;;;;IAMI,SAAS;IACT,UAAU;IACV,SAAS;AACb;;AAEA;;;;;IAKI,iBAAiB;IACjB,kBAAkB;AACtB;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,eAAe;AACnB;;AAEA;IACI,wBAAwB;IACxB,eAAe;IACf,0BAA0B;AAC9B;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,2DAA2D;IAC3D,WAAW;AACf;;AAEA;IACI,kBAAkB;IAClB,OAAO;IACP,WAAW;IACX,eAAe;IACf,kCAAkC;IAClC,6BAA6B;AACjC;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,WAAW;IACX,6BAA6B;IAC7B,WAAW;IACX,eAAe;IACf,WAAW;AACf;;AAEA;IACI,WAAW;IACX,gBAAgB;IAChB,2BAA2B;IAC3B,WAAW;IACX,gBAAgB;IAChB,qBAAqB;IACrB,mDAAmD;AACvD;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mBAAmB;IACnB,YAAY;AAChB;;AAEA;IACI,aAAa;IACb,4DAA4D;IAC5D,qBAAqB;IACrB,WAAW;IACX,mDAAmD;IACnD,qBAAqB;IACrB,gBAAgB;AACpB;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,2BAA2B;IAC3B,WAAW;IACX,WAAW;IACX,iBAAiB;IACjB,SAAS;IACT,eAAe;AACnB;;AAEA;IACI,aAAa;IACb,cAAc;AAClB;;AAEA;IACI,qBAAqB;AACzB;;AAEA;IACI,iBAAiB;IACjB,kBAAkB;IAClB,WAAW;IACX,mBAAmB;IACnB,gBAAgB;IAChB,uBAAuB;IACvB,cAAc;AAClB;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,eAAe;IACf,sBAAsB;IACtB,mBAAmB;IACnB,WAAW;IACX,cAAc;IACd,uBAAuB;AAC3B","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n\n/* tooltips should go over add buttons if they overlap */\n\n/* monitors go over add buttons */\n\n/* \"ask\" block text input goes above monitors */\n\n/* menu-bar should go over monitors, alerts and tutorials */\n\n/* behind menu-bar */\n\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n\n/* so it is draggable into other panes */\n\n/* behind modals */\n\n/* behind modals */\n\n/* in most interfaces, the context menu is always on top */\n\n/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */\n\nh1,\nh2,\nh3,\nh4,\nh5,\np {\n    margin: 0;\n    padding: 0;\n    border: 0;\n}\n\nh1,\nh2,\nh3,\nh4,\nh5 {\n    font-weight: bold;\n    line-height: 1.7em;\n}\n\nh1 {\n    font-weight: 2.5rem;\n}\n\nh2 {\n    font-weight: 2rem;\n}\n\nh3 {\n    font-size: 1.4rem;\n}\n\nh4 {\n    font-size: 1rem;\n}\n\na {\n    color: var(--link-color);\n    cursor: pointer;\n    text-decoration: underline;\n}\n\n* {\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    margin: 0px;\n}\n\n.container {\n    position: absolute;\n    left: 0;\n    width: 100%;\n    max-width: 100%;\n    background: var(--page-background);\n    color: var(--page-foreground);\n}\n\n.user-following-wrapper {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 0.5rem;\n    background: var(--ui-primary);\n    margin: 0px;\n    padding: 0.5rem;\n    width: 100%;\n}\n\n.section {\n    width: 100%;\n    max-width: 900px;\n    background: var(--ui-white);\n    margin: 0px;\n    padding: 0.75rem;\n    border-radius: 0.5rem;\n    border: 0.0625rem solid var(--ui-black-transparent);\n}\n\n.spinner {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 10vh;\n}\n\n.follow-list {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr));\n    justify-items: center;\n    gap: 0.5rem;\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    padding: 0.75rem;\n}\n\n.follow-card {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: flex-start;\n    gap: 0.5rem;\n    width: 100%;\n    max-width: 6.5rem;\n    margin: 0;\n    cursor: pointer;\n}\n\n.follow-avatar-container {\n    width: 4.5rem;\n    height: 4.5rem;\n}\n\n.follow-avatar {\n    border-radius: 0.5rem;\n}\n\n.follow-username {\n    font-size: 0.8rem;\n    text-align: center;\n    width: 100%;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    display: block;\n}\n\n.load-more-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    cursor: pointer;\n    border-radius: 0.25rem;\n    grid-column: 1 / -1;\n    width: 100%;\n    display: block;\n    justify-content: center;\n}\n"],"sourceRoot":""}]);
// Exports
var container = `user-following_container_IeTq6`;
var _1 = `user-following_user-following-wrapper_WI2Zz`;

var userFollowingWrapper = `user-following_user-following-wrapper_WI2Zz`;
var section = `user-following_section_VeIwB`;
var spinner = `user-following_spinner_nfkQw`;
var _2 = `user-following_follow-list_WBxXL`;

var followList = `user-following_follow-list_WBxXL`;
var _3 = `user-following_follow-card_NIzBu`;

var followCard = `user-following_follow-card_NIzBu`;
var _4 = `user-following_follow-avatar-container_MwoQw`;

var followAvatarContainer = `user-following_follow-avatar-container_MwoQw`;
var _5 = `user-following_follow-avatar_rODMX`;

var followAvatar = `user-following_follow-avatar_rODMX`;
var _6 = `user-following_follow-username_f1jBC`;

var followUsername = `user-following_follow-username_f1jBC`;
var _7 = `user-following_load-more-button_eLY4f`;

var loadMoreButton = `user-following_load-more-button_eLY4f`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./src/playground/user-following/user-following.css"
/*!**********************************************************!*\
  !*** ./src/playground/user-following/user-following.css ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   container: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "follow-avatar": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["follow-avatar"]),
/* harmony export */   "follow-avatar-container": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["follow-avatar-container"]),
/* harmony export */   "follow-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["follow-card"]),
/* harmony export */   "follow-list": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["follow-list"]),
/* harmony export */   "follow-username": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["follow-username"]),
/* harmony export */   followAvatar: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.followAvatar),
/* harmony export */   followAvatarContainer: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.followAvatarContainer),
/* harmony export */   followCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.followCard),
/* harmony export */   followList: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.followList),
/* harmony export */   followUsername: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.followUsername),
/* harmony export */   "load-more-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["load-more-button"]),
/* harmony export */   loadMoreButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.loadMoreButton),
/* harmony export */   section: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.section),
/* harmony export */   spinner: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.spinner),
/* harmony export */   "user-following-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["user-following-wrapper"]),
/* harmony export */   userFollowingWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__.userFollowingWrapper)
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
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./user-following.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/user-following/user-following.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_user_following_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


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
/******/ 			"user-following": 0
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
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors-node_modules_classnames_index_js-node_modules_css-loader_dist_runtime_api_js-node_mod-a64886","vendors-node_modules_microbit_microbit-universal-hex_dist_esm5_universal-hex_js-node_modules_-b8081a","src_addons_settings-store-singleton_js","src_components_tw-fancy-checkbox_checkbox_jsx-src_lib_brand_js-src_lib_detect-locale_js-src_l-7e08ad","src_addons_entry_js-src_lib_app-state-hoc_jsx-src_lib_tw-state-manager-hoc_jsx-src_playground-50f80e","src_playground_render-interface_jsx"], () => (__webpack_require__("./src/playground/user-following/user-following.jsx")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	GUI = __webpack_exports__;
/******/ 	
/******/ })()
;
//# sourceMappingURL=user-following.js.map