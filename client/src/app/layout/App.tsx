import { useCallback, useEffect, useState } from "react";
import type { Activity } from "../../lib/types";
import axios from "axios";
import MenuBar from "./MenuBar";
import { Box, Container, CssBaseline } from "@mui/material";
import Dashboard from "../../features/activities/dashboard/Dashboard";

function App() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<
    Activity | undefined
  >(undefined);
  const [edit, setEdit] = useState(false);

  const handleSelectActivity = useCallback(
    (activityId: string) => {
      const activity = activities.find((a) => a.id === activityId);
      if (activity) {
        setSelectedActivity(activity);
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

  const handleFormSubmit = useCallback((activity: Activity) => {
    if (activity.id) {
      setActivities((prevActivities) =>
        prevActivities.map((a) => (a.id === activity.id ? activity : a)),
      );
    } else {
      const newActivity = { ...activity, id: crypto.randomUUID() };
      setSelectedActivity(newActivity);
      setActivities((prevActivities) => [...prevActivities, newActivity]);
    }
    setEdit(false);
  }, []);

  const handleDeleteActivity = useCallback(
    (activityId: string) => {
      setActivities((prevActivities) =>
        prevActivities.filter((a) => a.id !== activityId),
      );
      if (selectedActivity?.id === activityId) {
        setSelectedActivity(undefined);
      }
    },
    [selectedActivity],
  );

  useEffect(() => {
    axios
      .get<Activity[]>("https://localhost:5001/api/activities/")
      .then((response) => setActivities(response.data));
  }, []);

  return (
    <Box sx={{ backgroundColor: "#eeeeee" }}>
      <CssBaseline />
      <MenuBar onFormOpen={handleFormOpen} />
      <Container maxWidth="xl" sx={{ mt: 3 }}>
        <Dashboard
          activities={activities}
          onSelectActivity={handleSelectActivity}
          onCancelSelectActivity={handleCancelSelectActivity}
          selectedActivity={selectedActivity}
          edit={edit}
          onCloseForm={handleFormClose}
          onOpenForm={handleFormOpen}
          onFormSubmit={handleFormSubmit}
          onDeleteActivity={handleDeleteActivity}
        />
      </Container>
    </Box>
  );
}

export default App;
