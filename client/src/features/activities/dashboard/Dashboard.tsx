import { Grid } from "@mui/material";
import type { Activity } from "../../../lib/types";
import ActivityList from "./ActivityList";
import ActivityDetails from "../details/ActivityDetails";
import ActivityForm from "../form/ActivityForm";

type props = {
  activities: Activity[];
  onSelectActivity: (activityId: string) => void;
  onCancelSelectActivity: () => void;
  selectedActivity?: Activity | undefined;
  edit: boolean;
  onOpenForm: (activityId?: string) => void;
  onCloseForm: () => void;
};

export default function Dashboard(props: props) {
  const {
    activities,
    selectedActivity,
    onSelectActivity,
    onCancelSelectActivity,
    edit,
    onOpenForm,
    onCloseForm,
  } = props;
  return (
    <Grid container spacing={8}>
      <Grid size={7}>
        <ActivityList
          activities={activities}
          onSelectActivity={onSelectActivity}
          onCancel={onCancelSelectActivity}
          selectedActivity={selectedActivity}
        />
      </Grid>
      <Grid size={5}>
        {selectedActivity && !edit && (
          <ActivityDetails
            selectedActivity={selectedActivity}
            onCancel={onCancelSelectActivity}
            onOpenForm={onOpenForm}
          />
        )}
        {edit && (
          <ActivityForm
            closeForm={onCloseForm}
            selectedActivity={selectedActivity}
          />
        )}
      </Grid>
    </Grid>
  );
}
