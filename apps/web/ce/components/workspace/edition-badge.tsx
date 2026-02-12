import { observer } from "mobx-react";
// ui
import { Tooltip } from "@plane/propel/tooltip";
// hooks
import { usePlatformOS } from "@/hooks/use-platform-os";
import packageJson from "package.json";

export const WorkspaceEditionBadge = observer(function WorkspaceEditionBadge() {
  // platform
  const { isMobile } = usePlatformOS();

  return (
    <Tooltip tooltipContent={`Version: v${packageJson.version}`} isMobile={isMobile}>
      <span className="inline-flex min-w-24 select-none items-center justify-center rounded-2xl bg-custom-primary-100/20 px-2 py-1 text-center text-sm font-medium text-custom-primary-100">
        Community
      </span>
    </Tooltip>
  );
});
