import {
  Card,
  CardContent,
  Typography,
  CardActions,
  Chip,
  Box,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import FindInPageIcon from "@mui/icons-material/FindInPage";
import type { Activity } from "../../../lib/types";
import { useActivities } from "../../../lib/hooks/useActivities";

type CardProps = {
  activity: Activity;
  onSelect: (activityId: string) => void;
  selectedActivity: Activity | undefined;
};

export default function ActivityCard({
  activity,
  onSelect,
  selectedActivity,
}: CardProps) {
  const { deleteActivity } = useActivities();

  return (
    <Card
      sx={{
        minWidth: 275,
        borderRadius: 3,
        backgroundColor: activity.isCancelled ? "lightgray" : "white",
      }}
    >
      <CardContent>
        <Typography gutterBottom sx={{ color: "text.secondary", fontSize: 24 }}>
          {activity.title}
        </Typography>
        <Typography component="div" sx={{ fontSize: 12 }}>
          {activity.date}
        </Typography>
        <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
          {activity.description}
        </Typography>
      </CardContent>
      <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
        <Chip
          size="small"
          variant="outlined"
          color="secondary"
          sx={{ borderRadius: 3 }}
          label={
            activity.category.charAt(0).toUpperCase() +
            activity.category.slice(1)
          }
        />
        <Box sx={{ display: "flex" }}>
          <IconButton
            size="small"
            color="primary"
            aria-label="View activity details"
            title="View activity details"
            onClick={() => onSelect(activity.id)}
          >
            <FindInPageIcon />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            aria-label="Delete activity"
            title="Delete activity"
            disabled={deleteActivity.isPending}
            onClick={async () => {
              await deleteActivity?.mutateAsync(activity.id);
              if (selectedActivity?.id === activity.id) {
                onSelect("");
              }
            }}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      </CardActions>
    </Card>
  );
}
