import { Box } from "@mui/material";
import ActivityCard from "./ActivityCard";
import type { Activity } from "../../../lib/types";

type props = {
  activities: Activity[];
  onSelectActivity: (activityId: string) => void;
  onDeleteActivity: (activityId: string) => void;
};

export default function ActivityList({
  activities,
  onSelectActivity,
  onDeleteActivity,
}: props) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {activities.map((activity) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          onSelect={onSelectActivity}
          onDelete={onDeleteActivity}
        />
      ))}
    </Box>
  );
}
