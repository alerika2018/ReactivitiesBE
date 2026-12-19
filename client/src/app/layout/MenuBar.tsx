import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Container,
  MenuList,
  MenuItem,
  Button,
} from "@mui/material";
import { Group } from "@mui/icons-material";

type Props = {
  onFormOpen: () => void;
};

export default function MenuBar(props: Props) {
  const { onFormOpen } = props;
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          backgroundImage:
            "linear-gradient(90deg, #3b0a45 0%, #6a1b9a 50%, #9c27b0 100%)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Group fontSize="large" />
              <Typography variant="h4">Things to do</Typography>
            </Box>
            <MenuList
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                p: 0,
              }}
            >
              <MenuItem
                sx={{
                  fontSize: "1.2rem",
                  textTransform: "uppercase",
                  fontWeight: "bold",
                  color: "inherit",
                }}
              >
                Activities
              </MenuItem>
              <MenuItem
                sx={{
                  fontSize: "1.2rem",
                  textTransform: "uppercase",
                  fontWeight: "bold",
                  color: "inherit",
                }}
              >
                About
              </MenuItem>
              <MenuItem
                sx={{
                  fontSize: "1.2rem",
                  textTransform: "uppercase",
                  fontWeight: "bold",
                  color: "inherit",
                }}
              >
                Contact
              </MenuItem>
            </MenuList>
            <Button
              size="large"
              variant="contained"
              color="warning"
              onClick={() => onFormOpen()}
            >
              Create activity
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
