// @description Uses circular server icons in the macOS server rail and closed folders
// @version 0.2.3
// @author Sunbird local build
"use strict";
(() => {
  // plugins/circular-server-icons/src/index.ts
  var settings = phoenix.settings.define({
    enabled: {
      type: "switch",
      title: "Use circular server icons",
      default: true,
      onChange: apply
    }
  });
  function apply(enabled) {
    if (enabled && !phoenix.ui.setCircularServerIcons?.(true)) {
      phoenix.log.warn("The native server rail renderer is unavailable.");
    } else if (!enabled) {
      phoenix.ui.setCircularServerIcons?.(false);
    }
  }
  apply(settings.enabled);
  phoenix.onUnload(() => apply(false));
})();
