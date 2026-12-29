import { Meta, StoryFn } from "@storybook/react-vite";
import AgronodSupport from "./AgronodSupport";
import { Box } from "@mui/material";

export default {
  title: "Shared Components/Support",
  component: AgronodSupport,
  parameters: {
    componentSubtitle: "AgronodSupport button is used in Agronod and Agrosfär",
    docs: {
      description: {
        component: `<p>Component consist of button, menu with options and modal where we can see main support information.</p>`,
      },
    },
  },
  argTypes: {
    buttonSize: {
      control: {
        type: "radio",
        default: "large",
      },
      options: ["small", "large"],
    },
    menuPosition: {
      control: {
        type: "radio",
        default: "large",
      },
      options: ["top", "bottom"],
    },
    menuAlign: {
      description:
        "Which edge of the button the menu lines up with. Use <code>right</code> when the button sits at the right side of the page.",
      control: {
        type: "radio",
      },
      options: ["left", "right"],
    },
    supportEmail: {
      description: "When this is <code>undefined</code> email will be hidden",
      control: {
        type: "text",
      },
    },
    supportTelephone: {
      description:
        "When this is <code>undefined</code> telephone number will be hidden",
      control: {
        type: "text",
      },
    },
    respondTime: {
      description:
        "Custom message for respond time or any other additional info at the end.",
      control: {
        type: "text",
      },
    },
  },
} as Meta<typeof AgronodSupport>;

export const SupportDefault: StoryFn<typeof AgronodSupport> = (props) => (
  <AgronodSupport {...props} />
);
SupportDefault.args = {
  buttonSize: "large",
  menuPosition: "bottom",
  QALink: "https://www.agronod.com/fragor",
  supportEmail: "support@agronod.com",
  supportTelephone: "070 955 3720",
};

export const SupportBottomPositioned: StoryFn<typeof AgronodSupport> = (
  props
) => (
  <Box sx={{ position: "absolute", bottom: 0 }}>
    <AgronodSupport {...props} />
  </Box>
);
SupportBottomPositioned.args = {
  buttonSize: "large",
  menuPosition: "top",
  QALink: "https://www.agronod.com/fragor",
  supportEmail: "support@agronod.com",
  supportTelephone: "070 955 3720",
};

export const SupportFloatingAboveBottom: StoryFn<typeof AgronodSupport> = (
  props
) => (
  // "mui-fixed" lets MUI keep a fixed element in place while an open menu
  // locks page scroll and the scrollbar disappears.
  <Box className="mui-fixed" sx={{ position: "fixed", bottom: 120, right: 24 }}>
    <AgronodSupport {...props} />
  </Box>
);
SupportFloatingAboveBottom.args = {
  buttonSize: "large",
  menuPosition: "top",
  menuAlign: "right",
  QALink: "https://www.agronod.com/fragor",
  supportEmail: "support@agronod.com",
  supportTelephone: "070 955 3720",
};
SupportFloatingAboveBottom.parameters = {
  docs: {
    description: {
      story:
        "The button floats above other fixed content, away from the viewport edge. The menu opens above the button, lined up with its right edge. Give the fixed wrapper the class <code>mui-fixed</code> so it stays in place while the menu is open.",
    },
    // A fixed element would escape the docs page; render it in its own frame.
    story: { inline: false, height: 320 },
  },
};

export const SupportWithoutPhoneNumber: StoryFn<typeof AgronodSupport> = (
  props
) => (
  <Box sx={{ position: "absolute", bottom: 0 }}>
    <AgronodSupport {...props} />
  </Box>
);
SupportWithoutPhoneNumber.args = {
  buttonSize: "large",
  menuPosition: "top",
  QALink: "https://www.agronod.com/fragor",
  supportEmail: "support@agronod.com",
  supportTelephone: undefined,
};

export const SupportWithoutEmail: StoryFn<typeof AgronodSupport> = (props) => (
  <Box sx={{ position: "absolute", bottom: 0 }}>
    <AgronodSupport {...props} />
  </Box>
);
SupportWithoutEmail.args = {
  buttonSize: "large",
  menuPosition: "top",
  QALink: "https://www.agronod.com/fragor",
  supportEmail: undefined,
  supportTelephone: "070 955 3720",
};

export const SupportWithCustomTimeMessage: StoryFn<typeof AgronodSupport> = (
  props
) => (
  <Box sx={{ position: "absolute", bottom: 0 }}>
    <AgronodSupport {...props} />
  </Box>
);
SupportWithCustomTimeMessage.args = {
  buttonSize: "large",
  menuPosition: "top",
  QALink: "https://www.agronod.com/fragor",
  supportEmail: "support@agronod.com",
  supportTelephone: "070 955 3720",
  respondTime: "We do not respond on weekends!",
};

export const SupportMobileVersion: StoryFn<typeof AgronodSupport> = (props) => (
  <Box sx={{ position: "absolute", bottom: 0 }}>
    <AgronodSupport {...props} />
  </Box>
);
SupportMobileVersion.args = {
  menuPosition: "top",
  QALink: "https://www.agronod.com/fragor",
  supportEmail: undefined,
  supportTelephone: "070 955 3720",
  isMobile: true,
};
