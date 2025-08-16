import * as React from "react";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

export default function SnickBar({ open, tost }) {
  const action = (
    <React.Fragment>
      <Button color="secondary" size="small">
        UNDO
      </Button>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        // onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  return (
    <div>
      <Stack spacing={2} sx={{ maxWidth: 600 }}>
        <Snackbar
          open={open}
          autoHideDuration={6000}
          // onClose={handleClose}
          message="Note archived"
          action={action}
        >
          <Alert
            // onClose={handleClose}
            severity={tost.severity}
            variant="filled"
            sx={{ width: "100%" }}
          >
            {tost.message}
          </Alert>
        </Snackbar>
      </Stack>
    </div>
  );
}
