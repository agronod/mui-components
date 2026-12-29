import { Box, Fab, Menu, MenuItem, MenuProps } from "@mui/material";
import { useState } from "react";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlined";
import AgronodSupportDialog from "./components/AgronodSupportDialog";
import { AgronodTypography } from "../AgronodTypography";
import { AgronodButton } from "../AgronodButton";

// Distance in px between the button and the menu.
const MENU_GAP_ABOVE = 8;
const MENU_GAP_BELOW = 5;

export interface AgronodSupportProps {
  buttonSize: "small" | "large";
  menuPosition: "top" | "bottom";
  /** Which edge of the button the menu lines up with. Use "right" when the button sits at the right side of the page. */
  menuAlign?: "left" | "right";
  QALink: string;
  supportEmail?: string;
  supportTelephone?: string;
  respondTime?: string;
  isMobile?: boolean;
}

export default function AgronodSupport(props: AgronodSupportProps) {
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const menuAlign = props.menuAlign ?? "left";
  // The gap is part of the origin, not a margin on the paper, so Popover
  // includes it when it keeps the menu inside the viewport.
  const menuOrigins: Pick<MenuProps, "anchorOrigin" | "transformOrigin"> =
    props.menuPosition === "top"
      ? {
          anchorOrigin: { vertical: -MENU_GAP_ABOVE, horizontal: menuAlign },
          transformOrigin: { vertical: "bottom", horizontal: menuAlign },
        }
      : {
          anchorOrigin: { vertical: "bottom", horizontal: menuAlign },
          transformOrigin: { vertical: -MENU_GAP_BELOW, horizontal: menuAlign },
        };
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <>
      <Box sx={{ cursor: "pointer", display: "flex", alignItems: "center" }}>
        {props.isMobile ? (
          <>
            <AgronodButton
              variant="text"
              disableRipple={true}
              onClick={handleClick}
              startIcon={
                <Box>
                  <HelpOutlineIcon sx={{ mt: "4px", fontSize: "24px" }} />
                </Box>
              }
              sx={theme => ({
                minWidth: 0,
                color: theme.palette.text.primary,
                fontSize: 16,
                fontWeight: 400,
                ":hover": {
                  color: theme.palette.text.primary,
                }
              })}
            >
              Hjälp
            </AgronodButton>
          </>
        ) : props.buttonSize === "large" ? (
          <Fab
            id="supportButton"
            aria-controls={open ? "basic-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
            disableRipple={true}
            onClick={handleClick}
            variant="extended"
            sx={(theme) => ({
              border: "1px solid",
              borderColor: theme.palette.border,
              backgroundColor: theme.palette.white,
              color: theme.palette.text.primary,
              gap: 1,
              boxShadow: "none",
              textTransform: "none",
              "&:active": {
                boxShadow: "none",
              },
              "&:hover": {
                borderColor: theme.palette.input.border,
                backgroundColor: theme.palette.white,
              },
              "&:focus-visible": {
                boxShadow: `0px 0px 0px 4.5px ${theme.palette.white}`,
                borderColor: theme.palette.white,
                outline: `2px solid ${theme.palette.text.primary}`,
              },
            })}
          >
            <QuestionMarkIcon
              fontSize="medium"
              sx={(theme) => ({
                color: theme.palette.icon.secondary,
              })}
            />
            Hjälp
          </Fab>
        ) : (
          <Fab
            id="supportButton"
            aria-controls={open ? "basic-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
            disableRipple={true}
            onClick={handleClick}
            variant="extended"
            sx={(theme) => ({
              height: "32px",
              border: "1px solid",
              borderColor: theme.palette.border,
              backgroundColor: theme.palette.white,
              color: theme.palette.text.primary,
              gap: 0.5,
              boxShadow: "none",
              textTransform: "none",
              "&:active": {
                boxShadow: "none",
              },
              "&:hover": {
                borderColor: theme.palette.input.border,
                backgroundColor: theme.palette.white,
              },
              "&:focus-visible": {
                boxShadow: `0px 0px 0px 4.5px ${theme.palette.white}`,
                borderColor: theme.palette.white,
                outline: `2px solid ${theme.palette.text.primary}`,
              },
            })}
          >
            <QuestionMarkIcon
              fontSize="small"
              sx={(theme) => ({
                color: theme.palette.icon.secondary,
              })}
            />
            Hjälp
          </Fab>
        )}
        <Menu
          elevation={0}
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          {...menuOrigins}
          slotProps={{
            list: {
              "aria-labelledby": "supportButton",
            },
          }}
        >
          <MenuItem
            onClick={() => {
              handleClose();
              setSupportModalOpen(true);
            }}
          >
            <AgronodTypography variant="body1"> Kontakta oss</AgronodTypography>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleClose();
              window.open(props.QALink, "_blank");
            }}
          >
            <AgronodTypography variant="body1">
              Vanliga frågor
            </AgronodTypography>
          </MenuItem>
        </Menu>
      </Box>
      <AgronodSupportDialog
        isOpen={supportModalOpen}
        onClose={() => setSupportModalOpen(false)}
        supportEmail={props.supportEmail}
        supportTelephone={props.supportTelephone}
        respondTime={props.respondTime}
      />
    </>
  );
}
