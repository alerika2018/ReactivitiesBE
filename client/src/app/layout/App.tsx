import { useCallback, useState } from "react";
import type { Activity } from "../../lib/types";
import MenuBar from "./MenuBar";
import { Box, Container, CssBaseline, Typography } from "@mui/material";
import Dashboard from "../../features/activities/dashboard/Dashboard";
import { useActivities } from "../../lib/hooks/useActivities";

function App() {
  const [selectedActivity, setSelectedActivity] = useState<
    Activity | undefined
  >(undefined);
  const [edit, setEdit] = useState(false);

  const { activities, isPending } = useActivities();

  const handleSelectActivity = useCallback(
    (activityId: string) => {
      const activity = activities!.find((a) => a.id === activityId);
      if (activity) {
        setSelectedActivity(activity);
      } else {
        setSelectedActivity(undefined);
      }
    },
    [activities],
  );

  const handleCancelSelectActivity = () => {
    setSelectedActivity(undefined);
  };

  const handleFormOpen = useCallback(
    (activityId?: string) => {
      if (activityId) {
        handleSelectActivity(activityId);
      } else {
        setSelectedActivity(undefined);
      }
      setEdit(true);
    },
    [handleSelectActivity],
  );

  const handleFormClose = () => {
    setEdit(false);
  };

  return (
    <Box sx={{ backgroundColor: "#eeeeee", minHeight: "100vh" }}>
      <CssBaseline />
      <MenuBar onFormOpen={handleFormOpen} />
      <Container maxWidth="xl" sx={{ mt: 3 }}>
        {!activities || isPending ? (
          <Typography>Loading activities...</Typography>
        ) : (
          <Dashboard
            activities={activities}
            onSelectActivity={handleSelectActivity}
            onCancelSelectActivity={handleCancelSelectActivity}
            selectedActivity={selectedActivity}
            edit={edit}
            onCloseForm={handleFormClose}
            onOpenForm={handleFormOpen}
          />
        )}
      </Container>
    </Box>
  );
}

export default App;
