window.__ModuleLoader__.load({id:"@pa-ui/dsh",factory:require=>{var module={exports:{}};var exports=module.exports;const __css="/* src/client/ui/ui.module.css */\n.ui_rowSummary {\n  min-width: 0;\n  margin-left: 8px;\n  overflow: hidden;\n  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary));\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ui_rowBody {\n  margin: 4px 0 8px 22px;\n  padding: 10px 12px;\n  max-height: 320px;\n  overflow: auto;\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-bg-module-platform, var(--dsw-alias-interactive-bg-hover));\n  color: var(--dsw-alias-label-secondary);\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  line-height: 1.6;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.ui_rowBody:has([data-md]) {\n  white-space: normal;\n}\n.ui_icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  flex: none;\n  padding: 0;\n  border: 0;\n  border-radius: var(--dsw-radius-sm);\n  background: none;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .ui_icon:hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n    color: var(--dsw-alias-label-primary);\n  }\n}\n.ui_icon:focus-visible {\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n.ui_icon:disabled {\n  cursor: default;\n  opacity: .4;\n}\n.ui_icon[data-small] {\n  width: 22px;\n  height: 22px;\n}\n.ui_icon[data-small] svg {\n  width: 13px;\n  height: 13px;\n}\n\n/* src/client/chat/chat.module.css */\n.chat_paRow {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 6px;\n  min-width: 0;\n}\n.chat_bubble {\n  box-sizing: border-box;\n  min-width: 0;\n  max-width: min(100%, 640px);\n  padding: 9px 14px;\n  border-radius: 4px 16px 16px;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, var(--dsw-alias-bg-base));\n  color: var(--dsw-alias-label-primary);\n  font-size: var(--dsh-content-font-size, 14px);\n  line-height: 1.65;\n  overflow-wrap: anywhere;\n}\n.chat_bubble[data-tone=failed] {\n  box-shadow: inset 0 0 0 1px var(--dsw-alias-state-error-tertiary, var(--dsw-alias-border-l3));\n}\n.chat_bubble :is(p, ul, ol, pre, blockquote, table):first-child {\n  margin-top: 0;\n}\n.chat_bubble :is(p, ul, ol, pre, blockquote, table):last-child {\n  margin-bottom: 0;\n}\n.chat_files {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 8px;\n}\n.chat_files:first-child {\n  margin-top: 0;\n}\n.chat_file {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  max-width: 280px;\n  padding: 6px 12px 6px 8px;\n  border: .5px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-bg-base);\n  color: inherit;\n  font: inherit;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  cursor: pointer;\n}\n.chat_file span {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n@media (hover: hover) {\n  .chat_file:hover {\n    border-color: var(--dsw-alias-border-l4);\n  }\n}\n.chat_options {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n.chat_option {\n  min-height: 32px;\n  max-width: 100%;\n  padding: 5px 14px;\n  border: .5px solid var(--dsw-alias-border-l4);\n  border-radius: 16px;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: var(--dsh-content-font-size, 14px);\n  text-align: left;\n  overflow-wrap: anywhere;\n  cursor: pointer;\n  transition: background .1s ease, border-color .1s ease;\n}\n@media (hover: hover) {\n  .chat_option:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.chat_option:active:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-active);\n}\n.chat_option:disabled {\n  color: var(--dsw-alias-label-tertiary);\n  border-color: var(--dsw-alias-border-l2);\n  cursor: default;\n}\n.chat_option[data-chosen] {\n  color: var(--dsw-alias-label-secondary);\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: transparent;\n}\n:is(.chat_option, .chat_file):focus-visible {\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 1px;\n}\n.chat_meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 8px;\n  min-height: 0;\n}\n.chat_meta:has(.chat_reveal:empty):not(:has(> :not(.chat_reveal))) {\n  display: none;\n}\n.chat_reveal {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  height: 22px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.chat_reveal:empty {\n  display: none;\n}\n.chat_time {\n  padding: 0 4px;\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n}\n.chat_state {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n  overflow-wrap: anywhere;\n}\n.chat_state[data-tone=bad] {\n  color: var(--dsw-alias-state-error-primary);\n}\n.chat_channel {\n  display: inline-flex;\n  align-items: center;\n  height: 18px;\n  padding: 0 7px;\n  border-radius: 9px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  white-space: nowrap;\n}\n@media (hover: hover) {\n  .chat_reveal {\n    opacity: 0;\n    transition: opacity 80ms ease;\n  }\n  :is(.chat_paRow, .chat_userRow):is(:hover, :focus-within) .chat_reveal {\n    opacity: 1;\n  }\n}\n.chat_userRow {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 6px;\n}\n.chat_process {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 100%;\n  height: 24px;\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--dsw-alias-label-tertiary);\n  font: inherit;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  text-align: left;\n}\n.chat_process:not(:disabled) {\n  cursor: pointer;\n}\n.chat_process svg {\n  flex: none;\n  width: 12px;\n  height: 12px;\n  transition: transform .1s ease;\n}\n.chat_process[data-open] svg {\n  transform: rotate(180deg);\n}\n@media (hover: hover) {\n  .chat_process:hover:not(:disabled) {\n    color: var(--dsw-alias-label-secondary);\n  }\n}\n.chat_main {\n  --dsh-chat-user-width: 740px;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-width: 0;\n  background: var(--dsw-alias-bg-base);\n}\n.chat_main[data-phase=active] {\n  overflow: hidden;\n}\n.chat_main[data-phase=active] [data-composer-seat] {\n  position: sticky;\n  bottom: 0;\n  z-index: 9;\n  margin-top: auto;\n  will-change: transform;\n  overflow-anchor: none;\n  background:\n    linear-gradient(\n      180deg,\n      color-mix(in srgb, var(--dsw-alias-bg-base) 0%, transparent) 0px,\n      var(--dsw-alias-bg-base) 36px);\n}\n.chat_main[data-phase=active] [data-conversation-scroll] > [data-slot=\"conversation.session\"] > * {\n  flex: 1 0 auto;\n  min-height: auto;\n}\n.chat_main[data-phase=settling] [data-composer-seat] {\n  visibility: hidden;\n}\n.chat_main[data-readonly] [data-composer-seat] {\n  display: none;\n}\n.chat_brief {\n  padding: 10px 14px;\n  border-radius: var(--dsw-radius-md);\n  border: .5px solid var(--dsw-alias-border-l3);\n  color: var(--dsw-alias-label-secondary);\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  line-height: 1.6;\n  overflow-wrap: anywhere;\n}\n.chat_brief > span {\n  display: block;\n  margin-bottom: 2px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n}\n.chat_header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: none;\n  box-sizing: border-box;\n  min-height: 51px;\n  padding: 10px 28px 10px 20px;\n  padding-inline-start: calc(20px + max(0px, var(--dsh-frame-leading-clearance, 0px) - 20px));\n  border-bottom: .5px solid var(--dsw-alias-border-l3);\n}\n.chat_title {\n  min-width: 0;\n  margin: 0;\n  overflow: hidden;\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 30px;\n  color: var(--dsw-alias-label-primary);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.chat_sub {\n  flex: none;\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n}\n.chat_spacer {\n  flex: 1;\n}\n.chat_header .chat_stop {\n  height: 30px;\n  min-height: 30px;\n  padding-block: 0;\n}\n.chat_center {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 24px;\n  text-align: center;\n  color: var(--dsw-alias-label-secondary);\n}\n.chat_center p {\n  margin: 0;\n  max-width: 360px;\n  line-height: 1.6;\n  font-size: 14px;\n}\n.chat_blank {\n  flex: 1 0 auto;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  gap: 6px;\n  box-sizing: border-box;\n  width: 100%;\n  max-width: calc(var(--dsh-chat-content-width, 748px) + 32px);\n  margin: 0 auto;\n  padding: 32px 16px 24px;\n}\n.chat_blank h2 {\n  margin: 0;\n  font-size: 26px;\n  font-weight: 600;\n  line-height: 1.35;\n  color: var(--dsw-alias-label-primary);\n}\n.chat_blank p {\n  margin: 0 0 18px;\n  font-size: 15px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* src/client/sidebar/sidebar.module.css */\n.sidebar_top {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  gap: 8px;\n}\n.sidebar_top:not([data-wide]) {\n  align-items: center;\n}\n.sidebar_mode {\n  display: grid;\n  width: 100%;\n}\n.sidebar_mode [role=tab] {\n  padding: 0 8px;\n}\n.sidebar_below {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n.sidebar_top:not([data-wide]) .sidebar_below {\n  flex-direction: column;\n}\n.sidebar_railMode {\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: 0;\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .sidebar_railMode:hover {\n    background: var(--dsw-alias-interactive-bg-active);\n    color: var(--dsw-alias-label-primary);\n  }\n}\n.sidebar_mark {\n  display: none;\n}\n[data-sidebar-toggle] .sidebar_mark {\n  display: block;\n}\n.sidebar_brand {\n  font-size: 15px;\n  font-weight: 600;\n  letter-spacing: .01em;\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n}\n.sidebar_nav {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n  min-height: 0;\n  padding: 4px 4px 12px;\n  overflow-y: auto;\n}\n.sidebar_nav:not([data-wide]) {\n  align-items: center;\n}\n.sidebar_item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  box-sizing: border-box;\n  width: 100%;\n  height: 34px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: var(--dsw-radius-md);\n  background: none;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 14px;\n  text-align: left;\n  cursor: pointer;\n}\n.sidebar_nav:not([data-wide]) .sidebar_item {\n  width: 36px;\n  height: 36px;\n  justify-content: center;\n  padding: 0;\n}\n.sidebar_item[data-small] {\n  height: 32px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n}\n@media (hover: hover) {\n  .sidebar_item:hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.sidebar_item[aria-current=page] {\n  background: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-interactive-bg-hover));\n  color: var(--dsw-alias-label-primary);\n}\n.sidebar_glyph {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 16px;\n  color: var(--dsw-alias-label-secondary);\n}\n.sidebar_nav:not([data-wide]) .sidebar_glyph {\n  width: auto;\n}\n.sidebar_label {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.sidebar_badge {\n  flex: none;\n  padding: 0 7px;\n  border-radius: 9px;\n  background: var(--dsw-alias-state-warn-tertiary);\n  color: var(--dsw-alias-state-warn-label, var(--dsw-alias-label-primary));\n  font-size: 11px;\n  line-height: 18px;\n}\n.sidebar_heading {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  height: 28px;\n  margin-top: 10px;\n  padding: 0 8px;\n  border: 0;\n  background: none;\n  color: var(--dsw-alias-label-tertiary);\n  font: inherit;\n  font-size: 12px;\n  text-align: left;\n}\nbutton.sidebar_heading {\n  cursor: pointer;\n  border-radius: var(--dsw-radius-sm);\n}\n@media (hover: hover) {\n  button.sidebar_heading:hover {\n    color: var(--dsw-alias-label-secondary);\n  }\n}\n.sidebar_chevron {\n  width: 12px;\n  height: 12px;\n  transform: rotate(-90deg);\n  transition: transform .1s ease;\n}\n.sidebar_chevron[data-open] {\n  transform: none;\n}\n:is(.sidebar_item, .sidebar_heading, .sidebar_railMode):focus-visible {\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n.sidebar_item[data-rail] {\n  width: 36px;\n  height: 36px;\n  justify-content: center;\n  padding: 0;\n}\n.sidebar_item[data-rail] .sidebar_glyph {\n  width: auto;\n}\n.sidebar_top[data-wide] {\n  margin-right: 6px;\n}\n\n/* src/client/today/today.module.css */\n.today_pager {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n.today_scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  container-type: inline-size;\n}\n.today_page {\n  box-sizing: border-box;\n  width: 100%;\n  max-width: 1040px;\n  margin: 0 auto;\n  padding: 28px 28px 48px;\n  transition: opacity .12s ease;\n}\n.today_page[data-loading] {\n  opacity: .5;\n}\n.today_hero {\n  margin-bottom: 28px;\n}\n.today_hero h2 {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  margin: 0;\n  font-size: 26px;\n  font-weight: 600;\n  line-height: 1.3;\n  color: var(--dsw-alias-label-primary);\n}\n.today_hero h2 span {\n  font-size: 15px;\n  font-weight: 400;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_hero p {\n  margin: 4px 0 0;\n  font-size: 14px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-secondary);\n}\n.today_hero .today_stale {\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 13px;\n}\n.today_columns {\n  display: grid;\n  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);\n  gap: 40px;\n  align-items: start;\n}\n.today_side {\n  display: flex;\n  flex-direction: column;\n  gap: 32px;\n  min-width: 0;\n}\n.today_section {\n  min-width: 0;\n}\n.today_sectionHead {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  min-height: 28px;\n  margin-bottom: 8px;\n}\n.today_sectionHead h3 {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-secondary);\n}\n.today_empty {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 24px 20px;\n  border: .5px dashed var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-lg);\n  text-align: center;\n}\n.today_empty strong {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-secondary);\n}\n.today_empty span {\n  font-size: 13px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_schedule {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.today_allDay {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.today_allDayItem {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 36px;\n  padding: 6px 12px;\n  border: 0;\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 14px;\n  text-align: left;\n  cursor: pointer;\n}\n.today_allDayTag {\n  flex: none;\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_timeline {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n}\n.today_timeline:before {\n  content: \"\";\n  position: absolute;\n  top: 18px;\n  bottom: 18px;\n  left: 70px;\n  width: 1px;\n  background: var(--dsw-alias-border-l2);\n}\n.today_event {\n  position: relative;\n  display: grid;\n  grid-template-columns: 50px 9px minmax(0, 1fr);\n  gap: 0 16px;\n  align-items: start;\n  width: 100%;\n  padding: 8px 10px 8px 0;\n  border: 0;\n  border-radius: var(--dsw-radius-md);\n  background: none;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 14px;\n  line-height: 20px;\n  text-align: left;\n  cursor: pointer;\n}\n.today_time {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.today_time b {\n  font-weight: 500;\n}\n.today_time span {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_dot {\n  box-sizing: border-box;\n  width: 9px;\n  height: 9px;\n  margin-top: 6px;\n  border: 1.5px solid var(--dsw-alias-label-dimmed, var(--dsw-alias-border-l4));\n  border-radius: 50%;\n  background: var(--dsw-alias-bg-base);\n}\n.today_eventBody {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  padding: 0 8px;\n  margin-left: -8px;\n}\n.today_eventTop {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  min-width: 0;\n}\n.today_eventTitle {\n  min-width: 0;\n  font-weight: 500;\n  overflow-wrap: anywhere;\n}\n.today_faint {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0 10px;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_faint [data-warn] {\n  color: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary));\n}\n.today_notes {\n  display: -webkit-box;\n  overflow: hidden;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  font-size: 13px;\n  line-height: 19px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: pre-line;\n  overflow-wrap: anywhere;\n}\n.today_event[data-state=past] :is(.today_time b, .today_eventTitle) {\n  color: var(--dsw-alias-label-tertiary);\n  font-weight: 400;\n}\n.today_event[data-state=past] .today_dot {\n  border-color: var(--dsw-alias-border-l3);\n  background: var(--dsw-alias-border-l3);\n}\n.today_event[data-state=now] .today_dot {\n  border-color: var(--dsw-alias-state-business-primary);\n  background: var(--dsw-alias-state-business-primary);\n}\n.today_event[data-state=next] .today_dot {\n  border-color: var(--dsw-alias-state-business-primary);\n}\n@media (hover: hover) {\n  .today_event:hover .today_eventBody,\n  .today_allDayItem:hover {\n    border-radius: var(--dsw-radius-sm);\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n  .today_allDayItem:hover {\n    background: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-interactive-bg-hover));\n    border-radius: var(--dsw-radius-md);\n  }\n}\n.today_chip {\n  flex: none;\n  padding: 0 8px;\n  border-radius: 9px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n  white-space: nowrap;\n}\n.today_event[data-state=now] .today_chip,\n.today_chip[data-tone=active] {\n  background: var(--dsw-alias-state-business-tertiary);\n  color: var(--dsw-alias-state-business-primary);\n}\n.today_chip[data-tone=wait] {\n  background: var(--dsw-alias-state-warn-tertiary);\n  color: var(--dsw-alias-state-warn-label, var(--dsw-alias-label-primary));\n}\n.today_chip[data-tone=bad] {\n  background: var(--dsw-alias-state-error-tertiary);\n  color: var(--dsw-alias-state-error-primary);\n}\n.today_chip[data-tone=done] {\n  background: var(--dsw-alias-state-success-tertiary);\n  color: var(--dsw-alias-state-success-primary);\n}\n.today_now {\n  position: relative;\n  display: grid;\n  grid-template-columns: 50px minmax(0, 1fr);\n  gap: 0 16px;\n  align-items: center;\n  height: 20px;\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n.today_now span {\n  text-align: right;\n}\n.today_now i {\n  position: relative;\n  height: 1px;\n  background: currentColor;\n  opacity: .7;\n}\n.today_now i:before {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  top: -3px;\n  width: 9px;\n  height: 7px;\n  border-radius: 4px;\n  background: currentColor;\n}\n.today_todos ul,\n.today_cards,\n.today_reminders {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.today_add {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  height: 38px;\n  padding: 0 12px;\n  margin-bottom: 6px;\n  border: .5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md);\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_add:focus-within {\n  border-color: var(--dsw-alias-state-business-primary);\n}\n.today_add svg {\n  flex: none;\n  width: 14px;\n  height: 14px;\n}\n.today_add input {\n  flex: 1;\n  min-width: 0;\n  padding: 0;\n  border: 0;\n  outline: 0;\n  background: none;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 14px;\n}\n.today_add input::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_none {\n  margin: 10px 2px;\n  font-size: 13px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_todo {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 7px 4px 7px 12px;\n  border-radius: var(--dsw-radius-md);\n}\n@media (hover: hover) {\n  .today_todo:hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.today_check {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  box-sizing: border-box;\n  width: 16px;\n  height: 16px;\n  margin-top: 2px;\n  padding: 0;\n  border: 1.5px solid var(--dsw-alias-label-caption, var(--dsw-alias-border-l4));\n  border-radius: 50%;\n  background: none;\n  color: var(--dsw-alias-bg-base);\n  cursor: pointer;\n}\n.today_check:after {\n  content: \"\";\n  position: absolute;\n  inset: -10px;\n}\n.today_check svg {\n  width: 10px;\n  height: 10px;\n}\n.today_check[aria-checked=true] {\n  border-color: var(--dsw-alias-state-success-primary);\n  background: var(--dsw-alias-state-success-primary);\n}\n@media (hover: hover) {\n  .today_check:hover {\n    border-color: var(--dsw-alias-state-success-primary);\n  }\n}\n.today_todoBody {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 14px;\n  line-height: 20px;\n  text-align: left;\n  cursor: pointer;\n}\n.today_todoTitle {\n  overflow-wrap: anywhere;\n}\n.today_todo[data-done] .today_todoTitle {\n  color: var(--dsw-alias-label-tertiary);\n  text-decoration: line-through;\n}\n.today_due {\n  flex: none;\n  font-size: 12px;\n  line-height: 20px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n}\n.today_due[data-tone=overdue] {\n  color: var(--dsw-alias-state-error-primary);\n}\n.today_due[data-tone=today] {\n  color: var(--dsw-alias-label-secondary);\n}\n.today_todoActions {\n  display: inline-flex;\n  height: 20px;\n  align-items: center;\n}\n@media (hover: hover) {\n  .today_todoActions {\n    width: 0;\n    overflow: hidden;\n  }\n  .today_todo:is(:hover, :focus-within) .today_todoActions {\n    width: auto;\n    overflow: visible;\n  }\n}\n.today_doneToggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 28px;\n  margin-top: 6px;\n  padding: 0 8px 0 12px;\n  border: 0;\n  border-radius: var(--dsw-radius-sm);\n  background: none;\n  color: var(--dsw-alias-label-tertiary);\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n.today_doneToggle svg {\n  width: 12px;\n  height: 12px;\n  transform: rotate(-90deg);\n  transition: transform .1s ease;\n}\n.today_doneToggle svg[data-open] {\n  transform: none;\n}\n.today_cards {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.today_card {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 14px;\n  border: .5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-lg);\n  font-size: 14px;\n  line-height: 20px;\n}\n.today_cardTop {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n.today_card p {\n  margin: 0;\n  font-size: 13px;\n  color: var(--dsw-alias-label-secondary);\n  overflow-wrap: anywhere;\n}\n.today_card p span {\n  margin-right: 8px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_reminders li {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 5px 0;\n  font-size: 14px;\n  line-height: 20px;\n}\n.today_reminders svg {\n  flex: none;\n  margin-top: 3px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_reminderTime {\n  flex: none;\n  min-width: 84px;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n.today_channels {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n  margin-right: 8px;\n  overflow: hidden;\n}\n.today_channel {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  border-radius: 4px;\n}\n.today_channel i {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--dsw-alias-state-success-primary);\n}\n.today_channel[data-tone=wait] i {\n  background: var(--dsw-alias-state-warn-primary);\n}\n.today_channel[data-tone=bad] i {\n  background: var(--dsw-alias-state-error-primary);\n}\n.today_channel em {\n  font-style: normal;\n  color: var(--dsw-alias-label-secondary);\n}\n.today_dialog {\n  width: min(440px, calc(100vw - 32px));\n}\n.today_form {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.today_fields {\n  display: grid;\n  grid-template-columns: 1.4fr 1fr 1fr;\n  gap: 10px;\n}\n.today_field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.today_field label {\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_textarea {\n  box-sizing: border-box;\n  width: 100%;\n  padding: 8px 10px;\n  border: .5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md);\n  outline: 0;\n  background: none;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 14px;\n  line-height: 20px;\n  resize: vertical;\n}\n.today_textarea:focus {\n  border-color: var(--dsw-alias-state-business-primary);\n}\n.today_hint,\n.today_formError {\n  margin: 0;\n  font-size: 13px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-tertiary);\n}\n.today_formError {\n  color: var(--dsw-alias-state-error-primary);\n}\n.today_dialogFooter {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n}\n.today_grow {\n  flex: 1;\n}\n.today_danger {\n  color: var(--dsw-alias-state-error-primary) !important;\n}\n:is(.today_event, .today_allDayItem, .today_check, .today_todoBody, .today_doneToggle, .today_channel):focus-visible {\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 1px;\n}\n@container (max-width: 720px) {\n  .today_columns {\n    grid-template-columns: minmax(0, 1fr);\n    gap: 32px;\n  }\n  .today_page {\n    padding: 20px 16px 40px;\n  }\n  .today_hero {\n    margin-bottom: 20px;\n  }\n}\n@media (max-width: 480px) {\n  .today_fields {\n    grid-template-columns: 1fr 1fr;\n  }\n  .today_fields > :first-child:nth-last-child(3) {\n    grid-column: 1 / -1;\n  }\n  .today_channel em {\n    display: none;\n  }\n}\n\n/* src/client/pa.css */\n:root[data-pa-ui=pa] nav:has(+ * > [data-slot=\"sidebar.workspaces\"]) {\n  display: none;\n}\n:root[data-pa-ui=pa] button:has([data-slot=\"sidebar.brand.name\"]) {\n  visibility: hidden;\n  pointer-events: none;\n}\n:root[data-pa-ui=pa] button:has([data-slot=\"sidebar.brand.name\"]) > * {\n  visibility: visible;\n}\n:root[data-pa-ui=pa] [data-chat-flow-kind=pa-say] {\n  --dsh-chat-flow-gap: 10px;\n}\n:root[data-pa-ui=pa] [data-chat-flow-kind=turn-process] {\n  --dsh-chat-flow-gap: 10px !important;\n}\n:root[data-pa-ui=pa] [data-chat-flow-kind=turn-process] + * {\n  --dsh-chat-flow-gap: 6px !important;\n}\n:root[data-pa-ui=pa] [data-chat-flow-kind=user],\n:root[data-pa-ui=pa] [data-chat-flow-kind=steering] {\n  --dsh-chat-flow-gap: 16px;\n}\n:root[data-pa-ui=pa] [data-composer-dock] {\n  visibility: hidden;\n  height: 12px;\n  min-height: 0;\n  overflow: hidden;\n  padding-block: 0;\n}\n:root[data-pa-ui=pa] [data-sidebar-drawer] [data-global-panel]:has([data-pa-today]) {\n  padding-top: 0;\n}\n:root[data-pa-ui=pa] [data-dockkit-add-tab] {\n  display: none;\n}\n";{let s=document.querySelector("style[data-pa-ui]");if(!s){s=document.createElement("style");s.setAttribute("data-pa-ui","");document.head.append(s)}s.textContent=__css}
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: !0 });
}, __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);

// src/client/chat/Main.tsx
var import_react = require("react"), import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// src/shared/time.ts
var cache = /* @__PURE__ */ new Map();
function formatter(timeZone) {
  let f = cache.get(timeZone);
  return f || (f = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }), cache.set(timeZone, f)), f;
}
function zoned(ms, timeZone) {
  let p = {};
  for (let { type, value } of formatter(timeZone).formatToParts(ms)) p[type] = value;
  return { date: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour), minute: Number(p.minute), second: Number(p.second) };
}
var dateOf = (ms, timeZone) => zoned(ms, timeZone).date;
function zonedMs(date, time, timeZone) {
  let guess = Date.parse(`${date}T${time.length === 5 ? `${time}:00` : time}Z`), ms = guess;
  for (let i = 0; i < 2; i++) {
    let z = zoned(ms, timeZone), shown = Date.parse(`${z.date}T${pad(z.hour)}:${pad(z.minute)}:${pad(z.second)}Z`);
    ms += guess - shown;
  }
  return ms;
}
function pad(n) {
  return String(n).padStart(2, "0");
}
function addDays(date, days) {
  let d = /* @__PURE__ */ new Date(`${date}T00:00:00Z`);
  return d.setUTCDate(d.getUTCDate() + days), d.toISOString().slice(0, 10);
}
function daysBetween(from, to) {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 864e5);
}
function isDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}
function zonedIso(date, time, timeZone) {
  let ms = zonedMs(date, time, timeZone), offset = Math.round((Date.parse(`${date}T${time}:00Z`) - ms) / 6e4), sign = offset < 0 ? "-" : "+", abs = Math.abs(offset);
  return `${date}T${time}:00${sign}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`;
}

// src/client/today/timeline.ts
var POINT_MS = 30 * 6e4;
function planDay(events, date, timeZone, now) {
  let dayStart = zonedMs(date, "00:00", timeZone), dayEnd = zonedMs(addDays(date, 1), "00:00", timeZone), allDay = [], slots = [];
  for (let event of events) {
    if (event.allDay || isDate(event.start)) {
      allDay.push(event);
      continue;
    }
    let startMs = Date.parse(event.start);
    if (Number.isNaN(startMs)) continue;
    let parsed2 = event.end ? Date.parse(event.end) : NaN, endMs = Number.isNaN(parsed2) || parsed2 <= startMs ? startMs + POINT_MS : parsed2;
    slots.push({ event, startMs, endMs, state: "later", fromBefore: startMs < dayStart, toAfter: endMs > dayEnd, clash: !1 });
  }
  slots.sort((a, b) => a.startMs - b.startMs || a.endMs - b.endMs);
  for (let i = 0; i < slots.length; i++) for (let j = i + 1; j < slots.length; j++) {
    let a = slots[i], b = slots[j];
    a.event.end && b.event.end && b.startMs < a.endMs && (a.clash = b.clash = !0);
  }
  let isToday = now >= dayStart && now < dayEnd, current = [], next = null;
  for (let slot of slots)
    slot.endMs <= now ? slot.state = "past" : slot.startMs <= now ? (slot.state = "now", current.push(slot)) : isToday && !next && (slot.state = "next", next = slot);
  let index = slots.findIndex((s) => s.startMs > now);
  return { allDay, slots, nowIndex: isToday ? index < 0 ? slots.length : index : null, current: isToday ? current : [], next };
}
function clock(ms, timeZone) {
  let z = zoned(ms, timeZone);
  return `${pad(z.hour)}:${pad(z.minute)}`;
}
var WEEK = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"], weekday = (date) => WEEK[(/* @__PURE__ */ new Date(`${date}T00:00:00Z`)).getUTCDay()];
function dayTitle(date, today) {
  let diff = daysBetween(today, date);
  return diff === 0 ? "今天" : diff === 1 ? "明天" : diff === 2 ? "后天" : diff === -1 ? "昨天" : diff === -2 ? "前天" : shortDate(date, today);
}
function shortDate(date, today) {
  let [y, m, d] = date.split("-").map(Number);
  return `${y === Number(today.slice(0, 4)) ? "" : `${y}年`}${m}月${d}日`;
}
function duration(ms) {
  let min = Math.max(1, Math.round(ms / 6e4));
  if (min < 60) return `${min} 分钟`;
  let h = Math.floor(min / 60), m = min % 60;
  return h >= 24 ? `${Math.floor(h / 24)} 天` : m === 0 ? `${h} 小时` : `${h} 小时 ${m} 分`;
}
function headline(plan, now, hasAgenda) {
  if (!hasAgenda) return "";
  if (plan.current.length > 0) {
    let slot = plan.current[0], left = slot.event.end ? `，还有 ${duration(slot.endMs - now)}` : "";
    return `正在：${slot.event.title}${left}`;
  }
  return plan.next ? `下一件：${plan.next.event.title}，${duration(plan.next.startMs - now)}后` : plan.slots.length > 0 ? "今天的日程都过完了" : "今天没有安排";
}
function dueView(due, timeZone, now) {
  if (!due) return null;
  let today = dateOf(now, timeZone);
  if (isDate(due)) {
    let diff = daysBetween(today, due);
    return diff < 0 ? { text: diff === -1 ? "昨天到期" : `逾期 ${-diff} 天`, tone: "overdue" } : { text: dayTitle(due, today), tone: diff === 0 ? "today" : "normal" };
  }
  let ms = Date.parse(due);
  if (Number.isNaN(ms)) return null;
  let date = dateOf(ms, timeZone), time = clock(ms, timeZone), text = date === today ? `今天 ${time}` : `${dayTitle(date, today)} ${time}`;
  return ms < now ? { text: date === today ? `${time} 已过` : `逾期 ${Math.max(1, daysBetween(date, today))} 天`, tone: "overdue" } : { text, tone: date === today ? "today" : "normal" };
}
var dueMs = (todo, timeZone) => {
  if (!todo.due) return 1 / 0;
  let ms = isDate(todo.due) ? zonedMs(addDays(todo.due, 1), "00:00", timeZone) - 1 : Date.parse(todo.due);
  return Number.isNaN(ms) ? 1 / 0 : ms;
};
function splitTodos(todos, timeZone, now) {
  let today = dateOf(now, timeZone), open = todos.filter((t) => !t.done).sort((a, b) => dueMs(a, timeZone) - dueMs(b, timeZone) || a.createdAt.localeCompare(b.createdAt)), done = todos.filter((t) => t.done && t.doneAt !== void 0 && dateOf(Date.parse(t.doneAt), timeZone) === today).sort((a, b) => b.doneAt.localeCompare(a.doneAt));
  return { open, done };
}
var STATUS = {
  working: { text: "进行中", tone: "active" },
  active: { text: "进行中", tone: "active" },
  running: { text: "进行中", tone: "active" },
  open: { text: "进行中", tone: "active" },
  "in-progress": { text: "进行中", tone: "active" },
  in_progress: { text: "进行中", tone: "active" },
  waiting: { text: "等待中", tone: "wait" },
  "waiting-user": { text: "等你", tone: "wait" },
  waiting_user: { text: "等你", tone: "wait" },
  "waiting-external": { text: "等对方", tone: "wait" },
  scheduled: { text: "已安排", tone: "wait" },
  paused: { text: "搁置", tone: "wait" },
  blocked: { text: "卡住了", tone: "bad" },
  failed: { text: "出错", tone: "bad" },
  stuck: { text: "卡住了", tone: "bad" },
  done: { text: "完成", tone: "done" },
  closed: { text: "完成", tone: "done" }
};
function cardStatus(card) {
  let text = card.status.trim();
  return STATUS[text] ?? { text: text || "进行中", tone: /卡|失败|出错|异常/.test(text) ? "bad" : /等|待|搁|暂停/.test(text) ? "wait" : /完成|办好|结束/.test(text) ? "done" : "active" };
}
function upcoming(reminders, now) {
  return reminders.filter((r) => Date.parse(r.at) > now - 6e4).sort((a, b) => Date.parse(a.at) - Date.parse(b.at)).slice(0, 5);
}
function whenText(iso, timeZone, now) {
  if (isDate(iso)) return dayTitle(iso, dateOf(now, timeZone));
  let ms = Date.parse(iso);
  if (Number.isNaN(ms)) return iso;
  let today = dateOf(now, timeZone), date = dateOf(ms, timeZone);
  return date === today ? `今天 ${clock(ms, timeZone)}` : `${dayTitle(date, today)} ${clock(ms, timeZone)}`;
}
function agoText(iso, now) {
  let ms = iso ? Date.parse(iso) : NaN;
  return Number.isNaN(ms) ? "" : now - ms < 6e4 ? "刚刚更新" : `${duration(now - ms)}前更新`;
}
function greeting(now, timeZone) {
  let { hour } = zoned(now, timeZone);
  return hour < 5 ? "夜深了" : hour < 11 ? "早上好" : hour < 13 ? "中午好" : hour < 18 ? "下午好" : "晚上好";
}
var EVERY = { day: "每天", weekday: "每个工作日", week: "每周", month: "每月", year: "每年" }, repeatText = (repeat) => EVERY[repeat.every] ?? "定期";

// src/client/ui/ui.module.css
var ui_default = {
  rowSummary: "ui_rowSummary",
  rowBody: "ui_rowBody",
  icon: "ui_icon"
};

// src/client/chat/chat.module.css
var chat_default = {
  paRow: "chat_paRow",
  bubble: "chat_bubble",
  files: "chat_files",
  file: "chat_file",
  options: "chat_options",
  option: "chat_option",
  meta: "chat_meta",
  reveal: "chat_reveal",
  time: "chat_time",
  state: "chat_state",
  channel: "chat_channel",
  userRow: "chat_userRow",
  process: "chat_process",
  main: "chat_main",
  brief: "chat_brief",
  header: "chat_header",
  title: "chat_title",
  sub: "chat_sub",
  spacer: "chat_spacer",
  stop: "chat_stop",
  center: "chat_center",
  blank: "chat_blank"
};

// src/client/chat/Main.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function Main(props) {
  let { sessionId, controller, usePa, useSession, useConversation, useSessions, useSessionStatus, renderFactorySlot } = props, mainId = usePa((s) => s.mainId), phase = usePa((s) => s.phase), error = usePa((s) => s.error), isMain = sessionId !== void 0 && sessionId === mainId, child = useSessions((s) => isMain || sessionId === void 0 || mainId === void 0 ? void 0 : s.projectionsBySession[mainId]?.values?.subagentCatalog?.find((c) => c.id === sessionId)), orphan = useSessions((s) => sessionId !== void 0 && !isMain && s.byId[sessionId]?.parentId === void 0), childTitle = useSessions((s) => sessionId === void 0 ? void 0 : s.byId[sessionId]?.displayTitle), running = useSessions((s) => sessionId !== void 0 && s.byId[sessionId]?.running === !0), asking = useSessionStatus((s) => sessionId !== void 0 && s.get(sessionId)?.pendingInteraction != null), blank = useSessions((s) => sessionId !== void 0 && s.byId[sessionId]?.blank === !0), openState = useSession((s) => s?.openState), order = useConversation((s) => s?.views?.get?.("chat")?.order?.length), slots = (0, import_react.useMemo)(() => ({ views: ChatBody, widthControls: NoWidthControls }), []);
  if (phase === "error") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: chat_default.main, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { title: "对话" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: chat_default.center, role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
        "对话没能打开：",
        error
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", onClick: () => {
        controller.retry();
      }, children: "再试一次" })
    ] })
  ] });
  if (sessionId === void 0 || child === void 0 && orphan) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: chat_default.main, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { title: "对话" }) });
  let settling = openState === "loading" && !blank && !(order !== void 0 && order > 0);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: chat_default.main, "data-phase": settling ? "settling" : "active", "data-readonly": !isMain && !asking || void 0, children: [
    isMain ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { title: "对话" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      Header,
      {
        title: child?.label ?? childTitle ?? "子任务",
        before: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Tooltip, { label: "回到对话", side: "bottom", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: ui_default.icon, "aria-label": "回到对话", onClick: () => {
          controller.openChat();
        }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconChevronLeftOutlineRegular, {}) }) }),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.StateDot, { state: running ? "ongoing" : "done" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: chat_default.sub, children: running ? "进行中" : "已结束" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: chat_default.spacer }),
          running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { variant: "outline", className: chat_default.stop, onClick: () => {
            controller.stopTask(sessionId).catch(() => {
            });
          }, children: "停下" })
        ]
      }
    ),
    renderFactorySlot("conversation.content", { variant: "main", phase: settling ? "settling" : "active", hero: !1 }, { slots })
  ] });
}
function Header({ title, before, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: chat_default.header, children: [
    before,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: chat_default.title, children: title }),
    children
  ] });
}
function ChatBody({ sessionId, useSessions, useSession, renderSlot }) {
  let blank = useSessions((s) => s.byId[sessionId]?.blank === !0 && s.byId[sessionId]?.parentId === void 0), pending = useSession((s) => (s?.pendingSubmissions?.length ?? 0) > 0 || s?.running === !0);
  return blank && !pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Welcome, {}) : renderSlot("conversation.session", { view: "chat" });
}
var NoWidthControls = () => null;
function Welcome() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: chat_default.blank, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: greeting(Date.now(), Intl.DateTimeFormat().resolvedOptions().timeZone) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "有什么要我办的，直接说。" })
  ] });
}

// src/client/chat/nodes.tsx
var import_react3 = require("react"), import_dsh_client_ui_primitives5 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/ui/Markdown.tsx
var import_dsh_client_ui_primitives2 = require("@deepseek-ai/dsh-client-ui-primitives"), import_jsx_runtime2 = require("react/jsx-runtime"), LABELS = {
  code: { copyLabel: "复制", copiedLabel: "已复制", toolbarLabels: { codeLabel: "代码", wrapLabel: "自动换行", unwrapLabel: "不换行" } },
  footnotes: "脚注"
};
function Markdown({ text, streaming = !1 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { "data-md": "", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.MarkdownText, { text, streaming, labels: LABELS }) });
}

// src/client/ui/Row.tsx
var import_react2 = require("react"), import_dsh_client_ui_primitives3 = require("@deepseek-ai/dsh-client-ui-primitives");
var import_jsx_runtime3 = require("react/jsx-runtime");
function Row({ icon, title, summary, running, defaultOpen = !1, children }) {
  let [open, setOpen] = (0, import_react2.useState)(defaultOpen), expandable = children != null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    import_dsh_client_ui_primitives3.DisclosureRow,
    {
      icon,
      title,
      open: open && expandable,
      expandable,
      running,
      expandOnRowClick: !0,
      onToggle: () => {
        setOpen((v) => !v);
      },
      collapsedContent: summary ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: ui_default.rowSummary, children: summary }) : void 0,
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: ui_default.rowBody, children })
    }
  );
}
var firstLine = (text) => text.trim().split(`
`, 1)[0].replaceAll("**", "").replace(/^(#+|[-*])\s+/, "");

// src/client/chat/Bubble.tsx
var import_dsh_client_ui_primitives4 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/chat/classify.ts
var dict = (v) => typeof v == "object" && v !== null ? v : {}, str = (v) => typeof v == "string" ? v : "";
function contentText(content) {
  return content.map((b) => str(dict(b).text)).filter(Boolean).join(`
`).trim();
}
function channelOf(source) {
  return str(dict(dict(source).paMessage).channel) || void 0;
}
var CHANNELS = {
  feishu: "飞书",
  lark: "飞书",
  telegram: "Telegram",
  discord: "Discord",
  whatsapp: "WhatsApp",
  imessage: "iMessage",
  wechat: "微信",
  weixin: "微信",
  qq: "QQ",
  slack: "Slack",
  email: "邮件",
  sms: "短信",
  web: "网页"
};
function channelLabel(id) {
  return CHANNELS[id] ?? CHANNELS[id.split(/[:/-]/)[0] ?? ""] ?? id;
}
var STOP = {
  completed: "子任务完成",
  aborted: "子任务被停下",
  error: "子任务出错",
  "max-tokens": "子任务没做完",
  refusal: "子任务被拒绝"
}, stripTags = (text) => text.replace(/<\/?[a-z][\w-]*(?:\s[^<>]*)?>/gi, "").trim(), INBOX_HEAD = /^【助理收件箱】[^\n]*\n*/;
function settledText(content) {
  let parts = content.map((b) => str(dict(b).text)), at = parts.indexOf("Its closing message:");
  return at < 0 ? "" : parts.slice(at + 1).join(`
`).trim();
}
var GUIDANCE = /\s*Your final answer is delivered automatically[\s\S]*$/, taskText = (text) => text.replace(GUIDANCE, "").trim();
function noteOf(source, content) {
  let s = dict(source), kind = str(s.kind), text = contentText(content);
  if (kind === "pa-agentmsg" || INBOX_HEAD.test(text)) {
    let body = text.replace(INBOX_HEAD, "").trim(), items = Array.isArray(s.messageIds) ? s.messageIds.length : 0;
    return { icon: "inbox", title: items > 1 ? `收件箱 · ${items} 条` : "收件箱", body };
  }
  if (kind === "plugin:pa-memory" || kind.includes("memory")) return { icon: "memory", title: "想起了相关的记忆", body: stripTags(text) };
  switch (kind) {
    case "subagent-settled":
      return { icon: "task", title: STOP[str(s.stopReason)] ?? "子任务结束", body: settledText(content), task: str(s.senderSessionId) };
    case "agent-message":
    case "team-message":
      return { icon: "task", title: "子任务来消息", body: text.replace(/^Agent \S+ sent a message:\s*/, ""), task: str(s.senderSessionId) };
    case "tool-jobs":
      return { icon: "task", title: "后台任务有结果", body: text };
    case "time-context":
      return { icon: "clock", title: "时间", body: stripTags(text) };
    case "runtime-context":
      return { icon: "system", title: "环境信息", body: stripTags(text) };
    case "schedule":
      return { icon: "clock", title: "定时任务", body: text };
    case "webhook":
      return { icon: "mail", title: "外部通知", body: text };
    case "goal":
      return { icon: "plan", title: "继续进行中的目标", body: text };
    case "retry":
      return { icon: "system", title: "接着上次继续", body: text };
    case "session-reference":
      return { icon: "memory", title: "翻看了以前的对话", body: text };
    case "skill-invocation":
      return { icon: "plan", title: str(s.name) ? `用上了「${str(s.name)}」` : "用上了一项技能", body: text };
    case "agent-instructions":
      return { icon: "system", title: "读了说明", body: text };
    case "model-selection":
      return { icon: "system", title: "换了模型", body: text };
    case "compact-checkpoint":
      return { icon: "system", title: "整理了之前的对话", body: text };
    default:
      return { icon: "system", title: "系统提示", body: stripTags(text) };
  }
}
function turnFacts(nodes) {
  let facts = { said: !1, web: !1 };
  for (let node of nodes)
    node && (node.kind === "pa-say" && dict(node.data).text ? facts.said = !0 : (node.kind === "user" || node.kind === "steering") && !channelOf(dict(node.data).source) && (facts.web = !0));
  return facts;
}
function replyView(facts, closed) {
  return closed && facts.web && !facts.said ? "unsaid" : "inner";
}
function replyAfter(order, get, saySeq) {
  let reply;
  for (let i = order.length - 1; i >= 0; i--) {
    let node = get(order[i]);
    if (node) {
      if (node.anchorSeq <= saySeq) break;
      if (node.kind === "user" || node.kind === "steering") {
        let content = dict(node.data).content;
        reply = Array.isArray(content) ? contentText(content).replace(/^\[点了按钮\]\s*/, "") : "";
      }
    }
  }
  return reply;
}
function sayOutcome(args, result, interrupted = !1) {
  let to = args.to?.trim() || void 0, hint = to ? { channel: to } : {};
  if (!result) return interrupted ? { state: "stopped", ...hint } : { state: "sending", ...hint };
  let text = result.text.trim();
  if (result.isError) return { state: "failed", error: text.replace(/^(Error:\s*)?失败[：:]\s*/, "") || "没发出去", ...hint };
  let channel = /已送达[（(]([^）)]+)[）)]/.exec(text)?.[1];
  return channel ? { state: "sent", channel } : text.startsWith("排队中") ? { state: "queued", ...hint } : text.startsWith("发送结果不明") ? { state: "unsure", ...hint } : { state: "sent", ...hint };
}
function sayArgs(value) {
  let v = dict(value), list = (x) => Array.isArray(x) ? x.filter((i) => typeof i == "string" && i.trim() !== "") : [];
  return {
    text: str(v.text),
    options: [...new Set(list(v.options))],
    files: list(v.files),
    ...str(v.to) ? { to: str(v.to) } : {},
    ...str(v.topic) ? { topic: str(v.topic) } : {}
  };
}

// src/client/ui/time.ts
function messageTime(ms, now = Date.now()) {
  let d = new Date(ms), n = new Date(now), clock2 = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  if (d.toDateString() === n.toDateString()) return clock2;
  let md = `${d.getMonth() + 1}月${d.getDate()}日 ${clock2}`;
  return d.getFullYear() === n.getFullYear() ? md : `${d.getFullYear()}年${md}`;
}

// src/client/chat/Bubble.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function ChannelTag({ channel, prefix = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: chat_default.channel, title: `${prefix}${channelLabel(channel)}`, children: [
    prefix,
    channelLabel(channel)
  ] });
}
function CopyButton({ text }) {
  let { copied, onCopy } = (0, import_dsh_client_ui_primitives4.useClipboardCopy)(text), label = copied ? "已复制" : "复制";
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_dsh_client_ui_primitives4.Tooltip, { label, side: "bottom", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: ui_default.icon, "data-small": "", "aria-label": label, onClick: onCopy, children: copied ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_dsh_client_ui_primitives4.IconCheckOutlineRegular, {}) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_dsh_client_ui_primitives4.IconCopyOutlineRegular, {}) }) });
}
function Meta({ text, time, side, children }) {
  let stamp = time === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: chat_default.time, children: messageTime(time) });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: chat_default.meta, "data-side": side, children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: chat_default.reveal, children: [
      side === "right" && stamp,
      text !== "" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CopyButton, { text }),
      side === "left" && stamp
    ] })
  ] });
}
function Bubble({ children, tone }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: chat_default.bubble, "data-tone": tone, children });
}

// src/client/chat/nodes.tsx
var import_jsx_runtime5 = require("react/jsx-runtime"), NOTE_ICONS = {
  inbox: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconQueueOutlineRegular, { size: 14 }),
  task: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconUsersOutlineRegular, { size: 14 }),
  memory: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconSparkleRegular, { size: 14 }),
  clock: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconClockOutlineRegular, { size: 14 }),
  plan: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconAlarmClockOutlineRegular, { size: 14 }),
  system: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconContextInjectionOutlineRegular, { size: 14 }),
  mail: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconGlobeOutlineRegular, { size: 14 })
}, turnOf = (node) => node.location.kind === "turn" || node.location.kind === "step" ? node.location.turn : void 0;
function turnNodes(snapshot, turn) {
  return snapshot.locations.getTurn(turn).map((key) => snapshot.nodes.get(key));
}
var textBlocks = (data) => data.blocks.filter((b) => b.kind === "text").map((b) => b.text).join(`

`).trim(), Step = (0, import_react3.memo)(function({ node, groupPart, sessionId, turnProcess, loadImage, useChat, usePa, renderFactorySlot }) {
  let data = node.data, turn = turnOf(node), isMain = usePa((s) => s.mainId) === sessionId, view = useChat((s) => isMain ? turn === void 0 ? "inner" : replyView(turnFacts(turnNodes(s, turn.turn)), turn.status === "closed") : "plain"), running = data.status === "running", folded = turnProcess !== void 0 && turnProcess.foldable && !turnProcess.open, reasoning = groupPart === "response" || groupPart === void 0 && folded ? [] : data.blocks.filter((b) => b.kind === "reasoning" && b.text.trim() !== ""), text = groupPart === "reasoning" ? "" : textBlocks(data), images = groupPart === "reasoning" ? [] : data.blocks.filter((b) => b.kind === "image").map((b) => ({ attachment: b.attachment })), body = null;
  return text !== "" && (view === "plain" ? body = /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: chat_default.paRow, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Bubble, { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Markdown, { text, streaming: running }) }),
    !running && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Meta, { text, time: data.time, side: "left" })
  ] }) : view === "unsaid" ? body = /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Row, { icon: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconEditOutlineRegular, { size: 14 }), title: "这轮没有回你，点开看它写了什么", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Markdown, { text }) }) : folded || (body = /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Row, { icon: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconEditOutlineRegular, { size: 14 }), title: "内部备注", summary: firstLine(text), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Markdown, { text }) }))), reasoning.length === 0 && body === null && images.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
    reasoning.map((block, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Row, { icon: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconThinkOutlineRegular, { size: 14 }), title: running ? "正在想" : "想了想", running, summary: firstLine(block.text), children: renderFactorySlot("conversation.chat.reasoning.content", { text: block.text, running }) }, i)),
    body,
    images.length > 0 && renderFactorySlot("conversation.images.content", { images, loadImage, align: "start" })
  ] });
}), UserRow = (0, import_react3.memo)(function({ node, sessionId, loadImage, usePa, renderFactorySlot }) {
  let data = node.data, isMain = usePa((s) => s.mainId) === sessionId, channel = channelOf(data.source), content = (0, import_react3.useMemo)(() => {
    let attachments = [], extraBlocks = [];
    for (let block of data.content)
      block.type !== "text" && (block.type === "image" && block.attachment ? attachments.push({ type: "image", image: { attachment: block.attachment } }) : block.type === "file" && block.attachment ? attachments.push({ type: "file", file: block.attachment }) : extraBlocks.push(block));
    return { text: data.content.filter((b) => b.type === "text").map((b) => b.text).join(""), attachments, extraBlocks, ...data.referenceLabels ? { referenceLabels: data.referenceLabels } : {} };
  }, [data.content, data.referenceLabels]), facts = (0, import_react3.useMemo)(() => ({
    ...data.referenceLabels ? { sessionLabels: data.referenceLabels } : {},
    ...data.skillNames ? { skillNames: data.skillNames } : {}
  }), [data.referenceLabels, data.skillNames]);
  return !isMain && content.attachments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: chat_default.brief, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "交代的事" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Markdown, { text: taskText(content.text) })
  ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: chat_default.userRow, "data-chat-steering-batch": node.kind === "steering" && data.batchStart === !0 ? "start" : void 0, children: [
    renderFactorySlot("conversation.chat.user.content", { content, loadImage, facts, interactive: !0 }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Meta, { text: content.text, time: data.time, side: "right", children: channel !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChannelTag, { channel, prefix: "来自" }) })
  ] });
}), NoteRow = (0, import_react3.memo)(function(props) {
  let { content, source } = props.node.data, note = (0, import_react3.useMemo)(() => noteOf(source, content), [source, content]);
  if (channelOf(source) !== void 0) return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(UserRow, { ...props });
  let task = note.task === void 0 ? void 0 : props.controller.taskLabel(note.task);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    Row,
    {
      icon: NOTE_ICONS[note.icon],
      title: task === void 0 ? note.title : `${note.title} · ${task}`,
      summary: note.icon === "system" || note.icon === "clock" ? void 0 : firstLine(note.body),
      children: note.body === "" ? null : note.body
    }
  );
}), Process = (0, import_react3.memo)(function({ node, sessionId, turnProcess, useChat, usePa }) {
  let turn = turnOf(node), isMain = usePa((s) => s.mainId) === sessionId, facts = useChat((s) => {
    let nodes = turn === void 0 ? [] : turnNodes(s, turn.turn), steps2 = nodes.filter((n) => n?.kind === "tool-call" && n.visibility !== "hidden").length, inner = isMain && replyView(turnFacts(nodes), !0) === "inner" && nodes.some((n) => n?.kind === "assistant-step" && textBlocks(n.data) !== "");
    return steps2 * 2 + (inner ? 1 : 0);
  });
  if (turn?.status !== "closed" || turnProcess === void 0) return null;
  let steps = facts >> 1, reason = turn.end?.data.reason.kind, stopped = reason === "aborted" || reason === "interrupted", hasContent = turnProcess.hasContent || (facts & 1) === 1;
  if (!hasContent && !stopped && steps === 0) return null;
  let pinned = stopped || reason === "error", canFold = turnProcess.foldable && hasContent && !pinned, elapsed = turn.start && turn.end ? duration2(turn.end.time - turn.start.time) : "", label = stopped ? "已停下" : reason === "error" ? "出错了" : steps > 0 ? `做了 ${steps} 步` : "想了想", open = !turnProcess.foldable || turnProcess.open;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    "button",
    {
      type: "button",
      className: chat_default.process,
      disabled: !canFold,
      "data-open": canFold && open || void 0,
      "aria-expanded": canFold ? open : void 0,
      onClick: () => {
        turnProcess.setOpen(!open);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
          label,
          !pinned && elapsed ? ` · ${elapsed}` : ""
        ] }),
        canFold && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.IconChevronDownOutlineRegular, {})
      ]
    }
  );
}), duration2 = (ms) => ms < 6e4 ? `${Math.max(1, Math.round(ms / 1e3))} 秒` : duration(ms), Nothing = () => null;

// src/client/chat/Say.tsx
var import_react4 = require("react"), import_dsh_client_ui_primitives6 = require("@deepseek-ai/dsh-client-ui-primitives");
var import_jsx_runtime6 = require("react/jsx-runtime");
function turnClosed(s, turn) {
  return s.locations.getTurn(turn).some((key) => {
    let node = s.nodes.get(key);
    return node?.kind === "turn-process" && node.location?.turn?.status === "closed";
  });
}
var Say = (0, import_react4.memo)(function({ node, openFile, useChat, controller }) {
  let data = node.data, reply = useChat((s) => data.options.length === 0 ? void 0 : replyAfter(s.order, (key) => s.nodes.get(key), node.anchorSeq)), stopped = useChat((s) => data.result === void 0 && (data.interrupted || turnClosed(s, node.location?.turn?.turn ?? data.turn))), streaming = data.streaming && !stopped, outcome = sayOutcome(data, data.result, stopped);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: chat_default.paRow, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Bubble, { tone: outcome.state === "failed" ? "failed" : void 0, children: [
      data.text !== "" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Markdown, { text: data.text, streaming }),
      data.files.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: chat_default.files, children: data.files.map((path) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { type: "button", className: chat_default.file, title: path, onClick: () => {
        openFile(path);
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_dsh_client_ui_primitives6.FileTypeIcon, { path }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: path.split("/").pop() })
      ] }, path)) })
    ] }),
    !streaming && !stopped && data.options.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Options, { options: data.options, reply, controller }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Meta, { text: streaming ? "" : data.text, time: streaming ? void 0 : data.time, side: "left", children: [
      outcome.channel !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChannelTag, { channel: outcome.channel, prefix: outcome.state === "sent" ? "已发到" : "发往" }),
      outcome.state === "queued" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: chat_default.state, children: "排队中，通道恢复后会发出" }),
      outcome.state === "unsure" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: chat_default.state, children: "不确定对方有没有收到" }),
      outcome.state === "stopped" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: chat_default.state, children: "停下了，没说完" }),
      outcome.state === "failed" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: chat_default.state, "data-tone": "bad", children: [
        "没发出去",
        outcome.error ? `：${outcome.error}` : ""
      ] })
    ] })
  ] });
});
function Options({ options, reply, controller }) {
  let [picked, setPicked] = (0, import_react4.useState)(), [error, setError] = (0, import_react4.useState)(), done = reply !== void 0 || picked !== void 0, chosen = reply ?? picked;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: chat_default.options, role: "group", "aria-label": "可以这样回答", children: [
    options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "button",
      {
        type: "button",
        className: chat_default.option,
        disabled: done,
        "data-chosen": chosen === option || void 0,
        onClick: () => {
          setPicked(option), setError(void 0), controller.say(option).catch((e) => {
            setPicked(void 0), setError(e instanceof Error ? e.message : String(e));
          });
        },
        children: option
      },
      option
    )),
    error !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: chat_default.state, "data-tone": "bad", role: "alert", children: [
      "没发出去：",
      error
    ] })
  ] });
}

// src/client/chat/partial-json.ts
function parsePartial(text) {
  try {
    return object(JSON.parse(text));
  } catch {
  }
  let stack = [], inString = !1, escape = !1, keyPosition = !1, safe = 0;
  for (let i = 0; i < text.length; i++) {
    let c = text[i];
    if (inString) {
      escape ? escape = !1 : c === "\\" ? escape = !0 : c === '"' && (inString = !1, keyPosition || (safe = i + 1));
      continue;
    }
    if (c === '"') {
      inString = !0;
      continue;
    }
    c === "{" ? (stack.push("}"), keyPosition = !0, safe = i + 1) : c === "[" ? (stack.push("]"), keyPosition = !1, safe = i + 1) : c === "}" || c === "]" ? (stack.pop(), keyPosition = !1, safe = i + 1) : c === ":" ? keyPosition = !1 : c === "," && (safe = i, keyPosition = stack.at(-1) === "}");
  }
  let head;
  if (inString && !keyPosition) {
    head = text;
    let tail = /\\(?:u[0-9a-fA-F]{0,3})?$/.exec(head);
    tail && (escape || tail[0].startsWith("\\u")) && (head = head.slice(0, tail.index)), head += '"';
  } else head = text.slice(0, safe);
  for (let close of reopen(head)) head += close;
  try {
    return object(JSON.parse(head));
  } catch {
    return {};
  }
}
function reopen(head) {
  let stack = [], inString = !1, escape = !1;
  for (let c of head) {
    if (inString) {
      escape ? escape = !1 : c === "\\" ? escape = !0 : c === '"' && (inString = !1);
      continue;
    }
    c === '"' ? inString = !0 : c === "{" ? stack.push("}") : c === "[" ? stack.push("]") : (c === "}" || c === "]") && stack.pop();
  }
  return stack.reverse();
}
function object(value) {
  return typeof value == "object" && value !== null && !Array.isArray(value) ? value : {};
}

// src/client/chat/say.ts
var SAY_TOOL = "im_send", ours = /* @__PURE__ */ new Set();
function match(event) {
  let claim = (id, named, role) => {
    let key = String(id);
    return named && ours.add(key), ours.has(key) ? { id: key, role, exclusive: !0 } : null;
  };
  switch (event.type) {
    case "assistant/live-chunk": {
      let chunk = event.data.chunk;
      return chunk.type === "tool-call-delta" ? claim(chunk.id, chunk.name === SAY_TOOL, "start") : chunk.type === "block-end" && chunk.block.type === "tool-call" ? claim(chunk.block.id, chunk.block.name === SAY_TOOL, "start") : null;
    }
    case "tool/call":
      return claim(event.data.callId, event.data.name === SAY_TOOL, "start");
    case "tool/result":
      return event.data.surfaceOp === "replace" ? null : claim(event.data.message.source.callId, !1, "update");
    default:
      return null;
  }
}
function fold(state, event) {
  switch (event.type) {
    case "assistant/live-chunk": {
      if (state.sealed) return state;
      let chunk = event.data.chunk;
      return chunk.type === "tool-call-delta" ? { ...state, raw: state.raw + (chunk.argumentsDelta ?? "") } : { ...state, raw: chunk.block.arguments, sealed: !0 };
    }
    case "tool/call":
      return { ...state, raw: event.data.arguments, sealed: !0, turn: event.data.turn, time: event.time };
    case "tool/result": {
      let message = event.data.message, text = message.content.map((b) => typeof b.text == "string" ? b.text : "").join(`
`);
      return { ...state, sealed: !0, result: { text, isError: message.isError === !0 || event.data.error !== void 0 } };
    }
    default:
      return state;
  }
}
var parsed = /* @__PURE__ */ new WeakMap();
function argsOf(state) {
  let args = parsed.get(state);
  return args || (args = sayArgs(parsePartial(state.raw)), parsed.set(state, args)), args;
}
var sayDefinition = {
  kind: "pa-say",
  target: "chat",
  match: {
    "assistant/live-chunk": match,
    "tool/call": match,
    "tool/result": match
  },
  start: (_context, m) => fold({ raw: "", sealed: !1, turn: m.event.data.turn ?? 0, time: m.event.time }, m.event),
  update: (context, m) => fold(context.state, m.event),
  publication: (m) => m.event.type === "assistant/live-chunk" ? "animation-frame" : "immediate",
  buildViewNode: (context) => {
    let state = context.state, current = context.current.get("chat");
    if (state === void 0) return current ?? null;
    let location = context.start?.location ?? context.matches[0]?.location ?? { kind: "unresolved" }, interrupted = (location.kind === "step" && location.step.status === "closed" || (location.kind === "step" || location.kind === "turn") && location.turn.status === "closed") && state.result === void 0, args = argsOf(state), visibility = args.text === "" && args.files.length === 0 ? "hidden" : "visible", prev = current?.data, data = prev && prev.text === args.text && prev.streaming === !state.sealed && prev.result === state.result && prev.interrupted === interrupted && !state.sealed ? prev : { ...args, callId: context.id, turn: state.turn, time: state.time, streaming: !state.sealed, interrupted, ...state.result ? { result: state.result } : {} };
    return current && current.data === data && current.visibility === visibility && current.location === location ? current : {
      key: context.key,
      kind: "pa-say",
      id: context.id,
      target: "chat",
      anchorSeq: context.start?.event.seq ?? context.matches[0]?.event.seq ?? 0,
      location,
      visibility,
      groupTree: "turn",
      data
    };
  }
};

// src/client/chat/install.ts
function installChat(ctx, controller) {
  let share = () => ({ hooks: { pa: controller.state }, controller }), node = (key, component) => ctx.slots.inject("conversation.chat.node", () => ctx.slots.register(
    { name: "conversation.chat.node", key, priority: -100, inject: share },
    component
  ));
  return [
    ctx.uiConversation.events.register(sayDefinition),
    ctx.slots.inject("main.conversation", () => ctx.slots.register(
      { name: "main.conversation", priority: -100, inject: share },
      Main
    )),
    node("pa-say", Say),
    node("assistant-step", Step),
    node("user", UserRow),
    node("steering", UserRow),
    node("context", NoteRow),
    node("turn-trigger", NoteRow),
    node("turn-process", Process),
    node("turn-tail", Nothing),
    node("system-prompt", Nothing),
    node("unknown", Nothing)
  ];
}

// src/client/mode.ts
var import_dsh_client_store = require("@deepseek-ai/dsh-client-store");

// src/client/api.ts
async function call(path, init) {
  let response;
  try {
    response = await fetch(path, { credentials: "same-origin", ...init });
  } catch {
    throw new Error("连不上 DSH");
  }
  if (response.ok) return await response.json();
  if (response.status === 401) throw new Error("登录过期了，请用启动时打印的地址重新打开");
  let body = await response.json().catch(() => null);
  throw new Error(body?.error ?? `请求失败（${response.status}）`);
}
var bootstrap = () => call("/pa-ui/bootstrap"), readDay = (date) => call(`/pa-ui/day${date ? `?date=${date}` : ""}`), act = (action) => call("/pa-ui/action", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(action) });
function watchDay(onChange) {
  let source = new EventSource("/pa-ui/events"), opened = !1;
  return source.addEventListener("change", onChange), source.addEventListener("open", () => {
    opened && onChange(), opened = !0;
  }), () => {
    source.close();
  };
}

// src/client/mode.ts
var TODAY_PANEL = "pa-today", KEY = { mode: "pa-ui.mode", view: "pa-ui.view", coding: "pa-ui.coding", main: "pa-ui.main" }, load = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}, save = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
  }
}, PaController = class {
  state = (0, import_dsh_client_store.createSnapshotStore)({
    mode: load(KEY.mode) === "coding" ? "coding" : "pa",
    view: load(KEY.view) === "today" ? "today" : "chat",
    mainId: load(KEY.main) ?? void 0,
    phase: "loading",
    error: void 0,
    todayTick: 0
  });
  /** 已经落到 PA 的会话上；在那之前别的会话被打开算启动恢复，之后算用户自己去的 */
  settled = !1;
  attempt = 0;
  uninstall;
  coding;
  ctx;
  install;
  constructor(ctx, install) {
    this.ctx = ctx, this.install = install;
    try {
      this.coding = JSON.parse(load(KEY.coding) ?? "null") ?? void 0;
    } catch {
    }
  }
  start() {
    let stop = this.ctx.sessions.list.subscribe(() => {
      this.reconcile();
    });
    return this.state.getSnapshot().mode === "pa" && this.enter(), () => {
      stop(), this.attempt++, this.uninstall?.(), this.uninstall = void 0, delete document.documentElement.dataset.paUi;
    };
  }
  setMode(mode) {
    this.state.getSnapshot().mode !== mode && (mode === "coding" ? this.leave(!0) : (this.remember(), this.patch({ mode }), this.enter()));
  }
  openChat() {
    this.setView("chat");
    let { mainId, phase } = this.state.getSnapshot();
    if (phase !== "ready" || mainId === void 0) {
      this.openHome();
      return;
    }
    this.current() === mainId ? this.ctx.layout.selectPanel(null) : this.ctx.uiWorkspace.openSession(mainId);
  }
  openToday() {
    this.setView("today"), this.patch({ todayTick: this.state.getSnapshot().todayTick + 1 }), this.ctx.layout.selectPanel(TODAY_PANEL);
  }
  openTask(address) {
    this.setView("chat"), this.ctx.uiWorkspace.openSession(address);
  }
  async stopTask(id) {
    await this.ctx.sessions.scope(id)?.get("conversation")?.cancel();
  }
  /** 子任务的名字；不认识就没有。 */
  taskLabel(id) {
    let { mainId } = this.state.getSnapshot();
    return (mainId === void 0 ? void 0 : this.ctx.sessions.list.getSnapshot().projectionsBySession[mainId]?.values?.subagentCatalog)?.find((t) => t.id === id)?.label;
  }
  retry() {
    this.openHome();
  }
  /** 把一句话作为用户消息发给主会话；PA 正跑着就插话，同一轮就能看到。 */
  async say(text) {
    let { mainId } = this.state.getSnapshot(), session = mainId === void 0 ? void 0 : this.ctx.sessions.binding(mainId)?.session, conversation = mainId === void 0 ? void 0 : this.ctx.sessions.scope(mainId)?.get("conversation");
    if (session === void 0 || conversation === void 0) throw new Error("对话还没打开");
    if ((await conversation.sendSession(session, text, [], session.getSnapshot().running ? "steer" : "queue")).kind !== "success") throw new Error("请再试一次");
  }
  /** 主栏里正开着的会话。 */
  current() {
    let { byId } = this.ctx.sessions.list.getSnapshot();
    return Object.values(byId).find((row) => (row.retainedBy.mainView ?? 0) > 0)?.id;
  }
  patch(next) {
    this.state.set({ ...this.state.getSnapshot(), ...next });
  }
  setView(view) {
    save(KEY.view, view), this.patch({ view });
  }
  enter() {
    save(KEY.mode, "pa"), document.documentElement.dataset.paUi = "pa", this.uninstall ??= this.install(), this.settled = !1, this.state.getSnapshot().view === "today" && this.ctx.layout.selectPanel(TODAY_PANEL), this.openHome();
  }
  leave(restore) {
    save(KEY.mode, "coding"), this.attempt++, this.settled = !1, this.patch({ mode: "coding" }), restore && (this.ctx.layout.selectPanel(null), this.restoreCoding()), this.uninstall?.(), this.uninstall = void 0, document.documentElement.dataset.paUi = "coding";
  }
  restoreCoding() {
    let target = this.coding, id = typeof target == "string" ? target : target?.childSessionId;
    target !== void 0 && id !== void 0 && this.ctx.sessions.list.getSnapshot().byId[id] !== void 0 ? this.ctx.uiWorkspace.openSession(target) : this.ctx.uiWorkspace.startSession();
  }
  async openHome() {
    let attempt = ++this.attempt;
    this.state.getSnapshot().phase !== "ready" && this.patch({ phase: "loading", error: void 0 });
    try {
      let [home] = await Promise.all([bootstrap(), this.listReady()]);
      if (attempt !== this.attempt) return;
      let id = home.sessionId;
      if (save(KEY.main, id), this.ctx.sessions.list.getSnapshot().byId[id] === void 0 && (await this.ctx.sessions.create({ sessionId: id, cwd: home.cwd }), attempt !== this.attempt))
        return;
      this.patch({ mainId: id }), this.remember();
      let today = this.ctx.layout.panelInfo.getSnapshot().activePanelId === TODAY_PANEL, target = id;
      this.ctx.uiWorkspace.openSession(target), today && this.ctx.layout.selectPanel(TODAY_PANEL), this.settled = !0, this.patch({ phase: "ready", error: void 0 });
    } catch (error) {
      if (attempt !== this.attempt) return;
      this.patch({ phase: "error", error: error instanceof Error ? error.message : String(error) });
    }
  }
  listReady() {
    let { list } = this.ctx.sessions;
    return list.getSnapshot().phase === "ready" ? Promise.resolve() : new Promise((resolve) => {
      let stop = list.subscribe(() => {
        list.getSnapshot().phase === "ready" && (stop(), resolve());
      });
    });
  }
  /** 记住编程模式里正开着的会话，切回去时还在。 */
  remember() {
    let id = this.current();
    id === void 0 || this.owns(id) || (this.coding = this.ctx.sessions.subagentAddress(id) ?? id, save(KEY.coding, JSON.stringify(this.coding)));
  }
  /** 主会话自己，或它派出去的子任务。 */
  owns(id) {
    let { mainId } = this.state.getSnapshot(), { byId } = this.ctx.sessions.list.getSnapshot(), seen = /* @__PURE__ */ new Set();
    for (let at = id; at !== void 0 && !seen.has(at); ) {
      if (at === mainId) return !0;
      seen.add(at), at = this.ctx.sessions.subagentAddress(at)?.parentSessionId ?? byId[at]?.parentId;
    }
    return !1;
  }
  reconcile() {
    let { mode } = this.state.getSnapshot();
    if (mode !== "pa") return;
    let id = this.current();
    id === void 0 || this.owns(id) || (this.settled ? this.leave(!1) : this.remember());
  }
};

// src/client/steer.ts
var KEY2 = "settings.general.item";
function preferSteer(ctx) {
  let store, own = "queue", off, hold = () => {
    let value = store.getSnapshot();
    value !== "steer" && (own = value, store.set("steer"));
  }, attach = () => {
    store !== void 0 || (store = ctx.slots.entries(KEY2).find((e) => e.options.id === "composer-enter")?.inject?.()?.hooks?.busyEnter, store === void 0) || (own = store.getSnapshot(), off = store.subscribe(hold), hold());
  }, unwatch = ctx.slots.subscribe(KEY2, attach);
  return attach(), () => {
    unwatch(), off?.(), store?.set(own);
  };
}

// src/client/sidebar/Brand.tsx
var import_dsh_client_ui_primitives7 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/sidebar/sidebar.module.css
var sidebar_default = {
  top: "sidebar_top",
  mode: "sidebar_mode",
  below: "sidebar_below",
  railMode: "sidebar_railMode",
  mark: "sidebar_mark",
  brand: "sidebar_brand",
  nav: "sidebar_nav",
  item: "sidebar_item",
  glyph: "sidebar_glyph",
  label: "sidebar_label",
  badge: "sidebar_badge",
  heading: "sidebar_heading",
  chevron: "sidebar_chevron"
};

// src/client/sidebar/Brand.tsx
var import_jsx_runtime7 = require("react/jsx-runtime"), Mark = () => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_dsh_client_ui_primitives7.IconPanelLeftOutlineRegular, { className: sidebar_default.mark, size: 18 }), Brand = () => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: sidebar_default.brand, children: "Personal Agent" });
function SettingsButton({ wide, settingsOpen, settingsShortcut, openSettings }) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_dsh_client_ui_primitives7.Tooltip, { label: "设置", disabled: wide || settingsOpen, shortcutKeys: settingsShortcut?.keys, delayMs: 300, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    "button",
    {
      type: "button",
      className: sidebar_default.item,
      "data-wide": wide || void 0,
      "data-rail": !wide || void 0,
      "aria-label": "设置",
      "aria-haspopup": "dialog",
      "aria-expanded": settingsOpen,
      "aria-keyshortcuts": settingsShortcut?.aria,
      onClick: () => {
        openSettings();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: sidebar_default.glyph, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_dsh_client_ui_primitives7.IconSettingsOutlineRegular, { size: wide ? 16 : 18 }) }),
        wide && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: sidebar_default.label, children: "设置" })
      ]
    }
  ) });
}

// src/client/sidebar/ModeRow.tsx
var import_dsh_client_ui_primitives8 = require("@deepseek-ai/dsh-client-ui-primitives");
var import_jsx_runtime8 = require("react/jsx-runtime"), OPTIONS = [{ value: "pa", label: "PA" }, { value: "coding", label: "编程" }];
function ModeRow({ wide, children, controller, usePa }) {
  let mode = usePa((s) => s.mode), next = mode === "pa" ? "coding" : "pa";
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: sidebar_default.top, "data-wide": wide || void 0, children: [
    wide ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_dsh_client_ui_primitives8.SegmentedControl, { id: "pa-mode", label: "界面", className: sidebar_default.mode, value: mode, options: OPTIONS, onChange: (v) => {
      controller.setMode(v);
    } }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_dsh_client_ui_primitives8.Tooltip, { label: next === "pa" ? "切到 PA" : "切到编程", delayMs: 300, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: sidebar_default.railMode, "aria-label": next === "pa" ? "切到 PA" : "切到编程", onClick: () => {
      controller.setMode(next);
    }, children: mode === "pa" ? "PA" : "编程" }) }),
    mode === "coding" && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: sidebar_default.below, children })
  ] });
}

// src/client/sidebar/PaNav.tsx
var import_react5 = require("react"), import_dsh_client_ui_primitives9 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/ui/icons.tsx
var import_jsx_runtime9 = require("react/jsx-runtime"), Svg = ({ size, children }) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round", children }), ChatIcon = ({ size = 16 }) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Svg, { size, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("path", { d: "M8 2.1c3.5 0 6.2 2.4 6.2 5.5S11.5 13.1 8 13.1c-.8 0-1.5-.1-2.2-.3-.9.6-2 1-3.2 1 .4-.8.6-1.6.6-2.4A5.1 5.1 0 0 1 1.8 7.6c0-3.1 2.7-5.5 6.2-5.5Z" }) }), CalendarIcon = ({ size = 16 }) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Svg, { size, children: [
  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("rect", { x: "2.1", y: "3", width: "11.8", height: "10.9", rx: "2.2" }),
  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("path", { d: "M2.3 6.4h11.4M5.2 1.8v2.1M10.8 1.8v2.1" })
] });

// src/client/sidebar/PaNav.tsx
var import_jsx_runtime10 = require("react/jsx-runtime"), EMPTY = [], DONE_SHOWN = 5;
function PaNav({ wide, controller, usePa, useSessions, useSessionStatus, usePanelInfo }) {
  let mainId = usePa((s) => s.mainId), onToday = usePanelInfo((s) => s.activePanelId === TODAY_PANEL), current = useSessions((s) => Object.values(s.byId).find((r) => (r.retainedBy.mainView ?? 0) > 0)?.id), catalog = useSessions((s) => mainId === void 0 ? EMPTY : s.projectionsBySession[mainId]?.values?.subagentCatalog ?? EMPTY), runningIds = useSessionStatus((s) => catalog.filter((t) => s.get(t.id)?.running === !0).map((t) => t.id).join(`
`)), mainState = useSessionStatus((s) => {
    let status = mainId === void 0 ? void 0 : s.get(mainId);
    return status?.pendingInteraction !== void 0 && status.pendingInteraction !== null ? "ask" : status?.running === !0 ? "running" : "idle";
  }), [showDone, setShowDone] = (0, import_react5.useState)(!1), { active, done } = (0, import_react5.useMemo)(() => {
    let on = new Set(runningIds.split(`
`)), tasks = [...catalog].reverse();
    return { active: tasks.filter((t) => on.has(t.id)), done: tasks.filter((t) => !on.has(t.id)).slice(0, DONE_SHOWN) };
  }, [catalog, runningIds]), task = (t, running) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    Item,
    {
      wide: !0,
      label: t.label,
      current: !onToday && current === t.id,
      icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_dsh_client_ui_primitives9.StateDot, { state: running ? "ongoing" : "done" }),
      small: !0,
      onClick: () => {
        controller.openTask({ parentSessionId: mainId, childSessionId: t.id, mode: t.mode });
      }
    },
    t.id
  );
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: sidebar_default.nav, "data-wide": wide || void 0, role: "navigation", "aria-label": "Personal Agent", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      Item,
      {
        wide,
        label: "对话",
        current: !onToday && current === mainId,
        icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatIcon, { size: wide ? 16 : 18 }),
        badge: mainState === "ask" ? "等你" : void 0,
        running: mainState === "running",
        onClick: () => {
          controller.openChat();
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Item, { wide, label: "今天", current: onToday, icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CalendarIcon, { size: wide ? 16 : 18 }), onClick: () => {
      controller.openToday();
    } }),
    wide && active.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: sidebar_default.heading, children: "进行中" }),
      active.map((t) => task(t, !0))
    ] }),
    wide && done.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: sidebar_default.heading, "aria-expanded": showDone, onClick: () => {
        setShowDone((v) => !v);
      }, children: [
        "最近做完",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_dsh_client_ui_primitives9.IconChevronDownOutlineRegular, { className: sidebar_default.chevron, "data-open": showDone || void 0 })
      ] }),
      showDone && done.map((t) => task(t, !1))
    ] })
  ] });
}
function Item({ wide, label, icon, current, badge, running = !1, small = !1, onClick }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_dsh_client_ui_primitives9.Tooltip, { label, delayMs: 500, disabled: wide, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: sidebar_default.item, "data-small": small || void 0, "aria-label": wide ? void 0 : label, "aria-current": current ? "page" : void 0, onClick, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: sidebar_default.glyph, "aria-hidden": "true", children: icon }),
    wide && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: sidebar_default.label, title: label, children: label }),
    wide && badge !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: sidebar_default.badge, children: badge }),
    wide && badge === void 0 && running && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_dsh_client_ui_primitives9.StateDot, { state: "ongoing" })
  ] }) });
}

// src/client/today/TodayPage.tsx
var import_react8 = require("react"), import_dsh_client_ui_primitives11 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/today/Editor.tsx
var import_react6 = require("react"), import_dsh_client_ui_primitives10 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/today/today.module.css
var today_default = {
  pager: "today_pager",
  scroll: "today_scroll",
  page: "today_page",
  hero: "today_hero",
  stale: "today_stale",
  columns: "today_columns",
  side: "today_side",
  section: "today_section",
  sectionHead: "today_sectionHead",
  empty: "today_empty",
  schedule: "today_schedule",
  allDay: "today_allDay",
  allDayItem: "today_allDayItem",
  allDayTag: "today_allDayTag",
  timeline: "today_timeline",
  event: "today_event",
  time: "today_time",
  dot: "today_dot",
  eventBody: "today_eventBody",
  eventTop: "today_eventTop",
  eventTitle: "today_eventTitle",
  faint: "today_faint",
  notes: "today_notes",
  chip: "today_chip",
  now: "today_now",
  todos: "today_todos",
  cards: "today_cards",
  reminders: "today_reminders",
  add: "today_add",
  none: "today_none",
  todo: "today_todo",
  check: "today_check",
  todoBody: "today_todoBody",
  todoTitle: "today_todoTitle",
  due: "today_due",
  todoActions: "today_todoActions",
  doneToggle: "today_doneToggle",
  card: "today_card",
  cardTop: "today_cardTop",
  reminderTime: "today_reminderTime",
  channels: "today_channels",
  channel: "today_channel",
  dialog: "today_dialog",
  form: "today_form",
  fields: "today_fields",
  field: "today_field",
  textarea: "today_textarea",
  hint: "today_hint",
  formError: "today_formError",
  dialogFooter: "today_dialogFooter",
  grow: "today_grow",
  danger: "today_danger"
};

// src/client/today/Editor.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function Field({ label, children }) {
  let id = (0, import_react6.useId)();
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: today_default.field, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { htmlFor: id, children: label }),
    children(id)
  ] });
}
function useSubmit(submit, onClose) {
  let [busy, setBusy] = (0, import_react6.useState)(!1), [error, setError] = (0, import_react6.useState)();
  return { busy, error, setError, run: (action) => {
    setBusy(!0), setError(void 0), submit(action).then(onClose, (e) => {
      setError(e instanceof Error ? e.message : String(e)), setBusy(!1);
    });
  } };
}
function Shell({ title, busy, error, remove, onClose, onSubmit, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
    import_dsh_client_ui_primitives10.Modal,
    {
      open: !0,
      title,
      closeLabel: "关闭",
      onClose,
      className: today_default.dialog,
      footer: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: today_default.dialogFooter, children: [
        remove,
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: today_default.grow }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Button, { variant: "outline", onClick: onClose, children: "取消" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Button, { variant: "primary", disabled: busy, onClick: onSubmit, children: "保存" })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("form", { className: today_default.form, onSubmit: (e) => {
        e.preventDefault(), onSubmit();
      }, children: [
        children,
        error !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: today_default.formError, role: "alert", children: error }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "submit", hidden: !0 })
      ] })
    }
  );
}
var clockOf = (iso, timeZone) => {
  if (!iso || isDate(iso)) return "";
  let z = zoned(Date.parse(iso), timeZone);
  return `${pad(z.hour)}:${pad(z.minute)}`;
};
function defaultStart(date, timeZone) {
  let z = zoned(Date.now(), timeZone);
  return z.date === date && z.hour < 23 ? `${pad(z.hour + 1)}:00` : "09:00";
}
function EventEditor({ event, date, timeZone, submit, remove, onClose }) {
  let allDay0 = event ? event.allDay === !0 || isDate(event.start) : !1, start0 = event ? allDay0 ? "" : clockOf(event.start, timeZone) : defaultStart(date, timeZone), endDate0 = event?.end && !allDay0 ? dateOf(Date.parse(event.end), timeZone) : "", [title, setTitle] = (0, import_react6.useState)(event?.title ?? ""), [day, setDay] = (0, import_react6.useState)(event ? allDay0 ? event.start : dateOf(Date.parse(event.start), timeZone) : date), [allDay, setAllDay] = (0, import_react6.useState)(allDay0), [start, setStart] = (0, import_react6.useState)(start0), [end, setEnd] = (0, import_react6.useState)(event ? allDay0 ? "" : clockOf(event.end, timeZone) : ""), [location, setLocation] = (0, import_react6.useState)(event?.location ?? ""), [notes, setNotes] = (0, import_react6.useState)(event?.notes ?? ""), { busy, error, setError, run } = useSubmit(submit, onClose), repeating = event?.repeat !== void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    Shell,
    {
      title: event ? "日程" : "新日程",
      busy,
      error,
      onClose,
      onSubmit: () => {
        if (!title.trim()) {
          setError("写个标题");
          return;
        }
        if (!repeating && !day) {
          setError("选个日期");
          return;
        }
        if (!repeating && !allDay && !start) {
          setError("选个开始时间");
          return;
        }
        let range = () => {
          if (allDay) return { start: day, end: null };
          let endDay = endDate0 && end === clockOf(event?.end, timeZone) && day === dateOf(Date.parse(event.start), timeZone) ? endDate0 : end && end <= start ? addDays(day, 1) : day;
          return { start: zonedIso(day, start, timeZone), end: end ? zonedIso(endDay, end, timeZone) : null };
        };
        if (!event) {
          let r = range();
          run({ op: "event.add", event: {
            title: title.trim(),
            start: r.start,
            ...r.end ? { end: r.end } : {},
            ...allDay ? { allDay: !0 } : {},
            ...location.trim() ? { location: location.trim() } : {},
            ...notes.trim() ? { notes: notes.trim() } : {}
          } });
          return;
        }
        let patch = {};
        title.trim() !== event.title && (patch.title = title.trim()), location.trim() !== (event.location ?? "") && (patch.location = location.trim() || null), notes.trim() !== (event.notes ?? "") && (patch.notes = notes.trim() || null);
        let timeChanged = allDay !== allDay0 || start !== start0 || end !== (allDay0 ? "" : clockOf(event.end, timeZone)) || day !== (allDay0 ? event.start : dateOf(Date.parse(event.start), timeZone));
        if (!repeating && timeChanged) {
          let r = range();
          patch.start = r.start, patch.end = r.end, allDay !== allDay0 && (patch.allDay = allDay);
        }
        if (Object.keys(patch).length === 0) {
          onClose();
          return;
        }
        run({ op: "event.update", id: event.id, patch });
      },
      remove: event && (repeating ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Button, { variant: "ghost", className: today_default.danger, disabled: busy, onClick: () => {
          remove(event, !0);
        }, children: "删这一次" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Button, { variant: "ghost", className: today_default.danger, disabled: busy, onClick: () => {
          remove(event, !1);
        }, children: "删整组" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Button, { variant: "ghost", className: today_default.danger, disabled: busy, onClick: () => {
        remove(event, !1);
      }, children: "删除" })),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "标题", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Input, { id, "data-modal-autofocus": !0, value: title, onChange: (e) => {
          setTitle(e.target.value);
        } }) }),
        repeating ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: today_default.hint, children: [
          repeatText(event.repeat),
          "重复。标题、地点、备注会改整组；要改时间，直接跟 PA 说。"
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: today_default.fields, children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "日期", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Input, { id, type: "date", value: day, onChange: (e) => {
              setDay(e.target.value);
            } }) }),
            !allDay && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "开始", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Input, { id, type: "time", value: start, onChange: (e) => {
                setStart(e.target.value);
              } }) }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "结束", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Input, { id, type: "time", value: end, onChange: (e) => {
                setEnd(e.target.value);
              } }) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Checkbox, { checked: allDay, onChange: setAllDay, label: "全天" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "地点", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Input, { id, value: location, onChange: (e) => {
          setLocation(e.target.value);
        } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "备注", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("textarea", { id, className: today_default.textarea, rows: 3, value: notes, onChange: (e) => {
          setNotes(e.target.value);
        } }) })
      ]
    }
  );
}
function TodoEditor({ todo, timeZone, submit, remove, onClose }) {
  let day0 = todo.due ? isDate(todo.due) ? todo.due : dateOf(Date.parse(todo.due), timeZone) : "", time0 = clockOf(todo.due, timeZone), [title, setTitle] = (0, import_react6.useState)(todo.title), [day, setDay] = (0, import_react6.useState)(day0), [time, setTime] = (0, import_react6.useState)(time0), [notes, setNotes] = (0, import_react6.useState)(todo.notes ?? ""), { busy, error, setError, run } = useSubmit(submit, onClose);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    Shell,
    {
      title: "待办",
      busy,
      error,
      onClose,
      onSubmit: () => {
        if (!title.trim()) {
          setError("写个标题");
          return;
        }
        let patch = {};
        if (title.trim() !== todo.title && (patch.title = title.trim()), notes.trim() !== (todo.notes ?? "") && (patch.notes = notes.trim() || null), (day !== day0 || time !== time0) && (patch.due = day ? time ? zonedIso(day, time, timeZone) : day : null), Object.keys(patch).length === 0) {
          onClose();
          return;
        }
        run({ op: "todo.update", id: todo.id, patch });
      },
      remove: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Button, { variant: "ghost", className: today_default.danger, disabled: busy, onClick: () => {
        remove(todo);
      }, children: "删除" }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "标题", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Input, { id, "data-modal-autofocus": !0, value: title, onChange: (e) => {
          setTitle(e.target.value);
        } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: today_default.fields, children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "到期", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Input, { id, type: "date", value: day, onChange: (e) => {
            setDay(e.target.value);
          } }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "时间", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_dsh_client_ui_primitives10.Input, { id, type: "time", value: time, disabled: !day, onChange: (e) => {
            setTime(e.target.value);
          } }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Field, { label: "备注", children: (id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("textarea", { id, className: today_default.textarea, rows: 3, value: notes, onChange: (e) => {
          setNotes(e.target.value);
        } }) })
      ]
    }
  );
}

// src/client/today/useDay.ts
var import_react7 = require("react");
var POLL_MS = 6e4;
function useDay(date) {
  let [data, setData] = (0, import_react7.useState)(null), [error, setError] = (0, import_react7.useState)(null), [loading, setLoading] = (0, import_react7.useState)(!0), [now, setNow] = (0, import_react7.useState)(Date.now), ticket = (0, import_react7.useRef)(0), writes = (0, import_react7.useRef)(0), load2 = (0, import_react7.useCallback)(async () => {
    let mine = ++ticket.current;
    try {
      let next = await readDay(date);
      if (mine !== ticket.current || writes.current > 0) return;
      setData(next), setError(null);
    } catch (e) {
      if (mine !== ticket.current) return;
      setError(e instanceof Error ? e.message : String(e));
    }
    setNow(Date.now()), setLoading(!1);
  }, [date]);
  (0, import_react7.useEffect)(() => {
    setLoading(!0), load2();
    let refresh = () => {
      load2();
    }, stop = watchDay(refresh), timer = setInterval(refresh, POLL_MS), visible = () => {
      document.visibilityState === "visible" && refresh();
    };
    return document.addEventListener("visibilitychange", visible), () => {
      ticket.current++, stop(), clearInterval(timer), document.removeEventListener("visibilitychange", visible);
    };
  }, [load2]);
  let apply2 = (0, import_react7.useCallback)(async (action, optimistic) => {
    writes.current++, optimistic && setData((current) => current && optimistic(current));
    try {
      await act(action);
    } finally {
      writes.current--, await load2();
    }
  }, [load2]);
  return { data, error, loading, now, reload: () => {
    load2();
  }, apply: apply2 };
}

// src/client/today/TodayPage.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function TodayPage({ usePa }) {
  let [picked, setPicked] = (0, import_react8.useState)(), tick = usePa((s) => s.todayTick);
  (0, import_react8.useEffect)(() => {
    setPicked(void 0);
  }, [tick]);
  let day = useDay(picked), { data, now } = day, [editing, setEditing] = (0, import_react8.useState)(), [notice, setNotice] = (0, import_react8.useState)(), seq = (0, import_react8.useRef)(0), show = (text, undo) => {
    setNotice({ key: ++seq.current, text, ...undo ? { undo } : {} });
  }, tryApply = (action, optimistic) => day.apply(action, optimistic).catch((e) => {
    throw show(`没改成：${e instanceof Error ? e.message : String(e)}`), e;
  }), quietly = (p) => {
    p.catch(() => {
    });
  };
  if (!data) return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: chat_default.main, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("header", { className: chat_default.header, "data-pa-today": "", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { className: chat_default.title, children: "今天" }) }),
    day.error !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: chat_default.center, role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { children: [
        "没读到数据：",
        day.error
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.Button, { variant: "outline", onClick: day.reload, children: "再试一次" })
    ] })
  ] });
  let zone = data.timeZone, today = dateOf(now, zone), date = picked ?? data.date, go = (next) => {
    setPicked(next === today ? void 0 : next);
  }, plan = planDay(data.events ?? [], data.date, zone, now), removeTodo = (todo) => {
    setEditing(void 0), quietly(tryApply({ op: "todo.remove", id: todo.id }, (d) => ({ ...d, todos: d.todos?.filter((t) => t.id !== todo.id) ?? null })).then(() => {
      show(`删掉了「${todo.title}」`, { op: "todo.add", title: todo.title, ...todo.notes ? { notes: todo.notes } : {}, ...todo.due ? { due: todo.due } : {} });
    }));
  }, removeEvent = (event, once) => {
    setEditing(void 0);
    let { id, source: _s, repeat, ...rest } = event;
    quietly(tryApply({ op: "event.remove", id, ...once ? { once } : {} }, (d) => ({ ...d, events: d.events?.filter((e) => e.id !== id) ?? null })).then(() => {
      show(`删掉了「${event.title}」`, repeat ? void 0 : { op: "event.add", event: rest });
    }));
  };
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: chat_default.main, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("header", { className: chat_default.header, "data-pa-today": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { className: chat_default.title, children: dayTitle(date, today) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: chat_default.spacer }),
      data.channels !== null && data.channels.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Channels, { channels: data.channels }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.pager, children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconButton, { label: "前一天", onClick: () => {
          go(addDays(date, -1));
        }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.IconChevronLeftOutlineRegular, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.Button, { variant: "ghost", size: "sm", disabled: date === today, onClick: () => {
          go(today);
        }, children: "今天" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconButton, { label: "后一天", onClick: () => {
          go(addDays(date, 1));
        }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.IconChevronRightOutlineRegular, {}) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: today_default.scroll, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.page, "data-loading": day.loading && data.date !== date || void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.hero, children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("h2", { children: [
          shortDate(date, today),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: weekday(date) })
        ] }),
        date === today && data.events !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: headline(plan, now, !0) }),
        day.error !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: today_default.stale, role: "status", children: [
          "刚才没刷新成：",
          day.error
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.columns, children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Section, { title: "日程", action: data.events !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconButton, { label: "加日程", onClick: () => {
          setEditing({ kind: "event" });
        }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.IconPlusOutlineRegular, {}) }), children: data.events === null ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Empty, { title: "日程还没接上", text: "接上日程服务后，这里会显示每天的安排。" }) : data.events.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Empty, { title: date === today ? "今天没有安排" : "这天没有安排", text: "点右上角的加号，或者直接跟 PA 说一声。" }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Schedule, { plan, date: data.date, zone, now, onOpen: (event) => {
          setEditing({ kind: "event", event });
        } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.side, children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Section, { title: "待办", children: data.todos === null ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Empty, { title: "待办还没接上", text: "接上日程服务后，这里可以记要办的事。" }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            Todos,
            {
              todos: data.todos,
              zone,
              now,
              add: (title) => tryApply({ op: "todo.add", title }),
              toggle: (todo, done) => {
                quietly(tryApply({ op: "todo.update", id: todo.id, patch: { done } }, (d) => ({
                  ...d,
                  todos: d.todos?.map((t) => t.id === todo.id ? { ...t, done, ...done ? { doneAt: (/* @__PURE__ */ new Date()).toISOString() } : {} } : t) ?? null
                })));
              },
              open: (todo) => {
                setEditing({ kind: "todo", todo });
              },
              remove: removeTodo
            }
          ) }),
          data.cards !== null && data.cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Section, { title: "进行中的事", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Cards, { cards: data.cards, zone, now }) }),
          data.reminders !== null && upcoming(data.reminders, now).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Section, { title: "接下来的提醒", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Reminders, { reminders: upcoming(data.reminders, now), zone, now }) })
        ] })
      ] })
    ] }) }),
    editing?.kind === "event" && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(EventEditor, { event: editing.event, date, timeZone: zone, submit: tryApply, remove: removeEvent, onClose: () => {
      setEditing(void 0);
    } }),
    editing?.kind === "todo" && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TodoEditor, { todo: editing.todo, timeZone: zone, submit: tryApply, remove: removeTodo, onClose: () => {
      setEditing(void 0);
    } }),
    notice && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      import_dsh_client_ui_primitives11.Toast,
      {
        text: notice.text,
        holdMs: notice.undo ? 5e3 : 3e3,
        onDone: () => {
          setNotice(void 0);
        },
        ...notice.undo ? { actions: [{ prefix: "，", label: "撤销", onClick: () => {
          let undo = notice.undo;
          setNotice(void 0), quietly(tryApply(undo));
        } }] } : {}
      },
      notice.key
    )
  ] });
}
function IconButton({ label, onClick, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.Tooltip, { label, side: "bottom", delayMs: 300, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: ui_default.icon, "aria-label": label, onClick, children }) });
}
function Section({ title, action, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: today_default.section, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.sectionHead, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { children: title }),
      action
    ] }),
    children
  ] });
}
function Empty({ title, text }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.empty, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("strong", { children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: text })
  ] });
}
function Schedule({ plan, date, zone, now, onOpen }) {
  let rows = plan.slots.map((slot) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(EventRow, { slot, zone, now, onOpen }, slot.event.id));
  return plan.nowIndex !== null && rows.splice(plan.nowIndex, 0, /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.now, role: "separator", "aria-label": `现在 ${clock(now, zone)}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: clock(now, zone) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", {})
  ] }, "now")), /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.schedule, children: [
    plan.allDay.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: today_default.allDay, children: plan.allDay.map((event) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { type: "button", className: today_default.allDayItem, onClick: () => {
      onOpen(event);
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.allDayTag, children: "全天" }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.eventTitle, children: event.title }),
      event.location && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.faint, children: event.location })
    ] }, event.id)) }),
    plan.slots.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: today_default.timeline, "data-date": date, children: rows })
  ] });
}
function EventRow({ slot, zone, now, onOpen }) {
  let { event } = slot, state = slot.state === "now" ? event.end ? `还有 ${duration(slot.endMs - now)}` : "现在" : slot.state === "next" ? `${duration(slot.startMs - now)}后` : void 0, facts = [event.location, event.repeat && repeatText(event.repeat), slot.clash && "时间重叠"].filter(Boolean);
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { type: "button", className: today_default.event, "data-state": slot.state, onClick: () => {
    onOpen(event);
  }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: today_default.time, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: slot.fromBefore ? "接前一天" : clock(slot.startMs, zone) }),
      event.end && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
        slot.toAfter ? "次日" : "",
        clock(slot.endMs, zone)
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { className: today_default.dot, "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: today_default.eventBody, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: today_default.eventTop, children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.eventTitle, children: event.title }),
        state && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.chip, children: state })
      ] }),
      facts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.faint, children: facts.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { "data-warn": f === "时间重叠" || void 0, children: f }, i)) }),
      event.notes && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.notes, children: event.notes })
    ] })
  ] });
}
function Todos({ todos, zone, now, add, toggle, open, remove }) {
  let [draft, setDraft] = (0, import_react8.useState)(""), [showDone, setShowDone] = (0, import_react8.useState)(!1), { open: list, done } = splitTodos(todos, zone, now), submit = () => {
    let title = draft.trim();
    title && (setDraft(""), add(title).catch(() => {
      setDraft(title);
    }));
  }, row = (todo) => {
    let due = todo.done ? null : dueView(todo.due, zone, now);
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { className: today_default.todo, "data-done": todo.done || void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", role: "checkbox", "aria-checked": todo.done, "aria-label": `完成：${todo.title}`, className: today_default.check, onClick: () => {
        toggle(todo, !todo.done);
      }, children: todo.done && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.IconCheckOutlineRegular, {}) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { type: "button", className: today_default.todoBody, onClick: () => {
        open(todo);
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.todoTitle, children: todo.title }),
        todo.notes && !todo.done && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.notes, children: todo.notes })
      ] }),
      due && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.due, "data-tone": due.tone, children: due.text }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.todoActions, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconButton, { label: "删除", onClick: () => {
        remove(todo);
      }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.IconTrashOutlineRegular, {}) }) })
    ] }, todo.id);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.todos, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("form", { className: today_default.add, onSubmit: (e) => {
      e.preventDefault(), submit();
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.IconPlusOutlineRegular, {}),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("input", { value: draft, placeholder: "记一件要办的事，回车保存", "aria-label": "新待办", onChange: (e) => {
        setDraft(e.target.value);
      } })
    ] }),
    list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: today_default.none, children: done.length > 0 ? "今天的都办完了。" : "没有要办的事。" }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { children: list.map(row) }),
    done.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { type: "button", className: today_default.doneToggle, "aria-expanded": showDone, onClick: () => {
        setShowDone((v) => !v);
      }, children: [
        "今天办完 ",
        done.length,
        " 件",
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.IconChevronDownOutlineRegular, { "data-open": showDone || void 0 })
      ] }),
      showDone && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { children: done.map(row) })
    ] })
  ] });
}
function Cards({ cards, zone, now }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { className: today_default.cards, children: cards.map((card) => {
    let status = cardStatus(card), due = card.deadline ? dueView(card.deadline, zone, now) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { className: today_default.card, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.cardTop, children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.eventTitle, children: card.goal }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.chip, "data-tone": status.tone, children: status.text })
      ] }),
      card.next && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "下一步" }),
        card.next
      ] }),
      card.waiting && !(card.waiting === "用户" && status.text === "等你") && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "在等" }),
        card.waiting === "用户" ? "你" : card.waiting
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: today_default.faint, children: [
        card.owner && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: card.owner }),
        due && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { "data-warn": due.tone === "overdue" || void 0, children: due.tone === "overdue" ? due.text : `${due.text} 截止` }),
        agoText(card.updatedAt, now) && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: agoText(card.updatedAt, now) })
      ] })
    ] }, card.id);
  }) });
}
function Reminders({ reminders, zone, now }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { className: today_default.reminders, children: reminders.map((r) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.IconAlarmClockOutlineRegular, { size: 14 }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: today_default.reminderTime, children: whenText(r.at, zone, now) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: r.note || "提醒" })
  ] }, r.id)) });
}
var CHANNEL_STATE = {
  connected: { text: "已连上", tone: "ok" },
  reconnecting: { text: "重连中", tone: "wait" },
  connecting: { text: "连接中", tone: "wait" },
  "needs-login": { text: "要重新登录", tone: "bad" },
  failed: { text: "断开了", tone: "bad" }
};
function Channels({ channels }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: today_default.channels, children: channels.map((c) => {
    let state = CHANNEL_STATE[c.state] ?? { text: c.state, tone: "wait" }, text = c.state === "connected" && c.bound === !1 ? "还没绑定" : state.text;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_dsh_client_ui_primitives11.Tooltip, { label: `${channelLabel(c.id)}${text}${c.detail ? `：${c.detail}` : ""}`, side: "bottom", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: today_default.channel, "data-tone": text === "还没绑定" ? "wait" : state.tone, tabIndex: 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", {}),
      channelLabel(c.id),
      state.tone !== "ok" && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("em", { children: text })
    ] }) }, c.id);
  }) });
}

// src/client/index.ts
var name = "pa-ui", inject = ["slots", "sessions", "layout", "uiSession", "uiWorkspace", "uiConversation", "locale"];
function apply(ctx) {
  let install = () => {
    let disposers = [
      preferSteer(ctx),
      ...installChat(ctx, controller),
      ctx.slots.inject("main", () => ctx.slots.register({
        name: "main",
        key: TODAY_PANEL,
        inject: () => ({ hooks: { pa: controller.state }, controller })
      }, TodayPage)),
      ctx.slots.inject("sidebar.workspaces", () => ctx.slots.register({
        name: "sidebar.workspaces",
        priority: -100,
        inject: () => ({ hooks: { pa: controller.state }, controller, sessions: ctx.sessions })
      }, PaNav)),
      ctx.slots.inject("settings.launcher", () => ctx.slots.register({ name: "settings.launcher", priority: -100 }, SettingsButton)),
      ctx.slots.inject("conversation.input.plan", () => ctx.slots.register({ name: "conversation.input.plan", priority: -100 }, Nothing)),
      ctx.slots.inject("conversation.input.permission", () => ctx.slots.register({ name: "conversation.input.permission", priority: -100 }, Nothing)),
      ctx.slots.inject("sidebar.brand.mark", () => ctx.slots.register({ name: "sidebar.brand.mark", priority: -100 }, Mark)),
      ctx.slots.inject("sidebar.brand.name", () => ctx.slots.register({
        name: "sidebar.brand.name",
        priority: -100,
        inject: () => ({ controller })
      }, Brand))
    ];
    return () => {
      for (let dispose of disposers.reverse()) dispose();
    };
  }, controller = new PaController(ctx, install);
  ctx.slots.inject("sidebar.session.action", () => ctx.slots.register({
    name: "sidebar.session.action",
    id: "pa-ui.mode",
    order: -100,
    inject: () => ({ hooks: { pa: controller.state }, controller })
  }, ModeRow)), ctx.effect(() => controller.start(), "pa-ui: mode");
}

return module.exports}});
