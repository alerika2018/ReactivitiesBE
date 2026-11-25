import { useActivities } from "../../../lib/hooks/useActivities";
import type { Activity } from "../../../lib/types";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";

type Props = {
  selectedActivity?: Activity;
  onCancel?: () => void;
  onOpenForm?: (activityId?: string) => void;
};

export default function ActivityDetails({
  selectedActivity,
  onCancel,
  onOpenForm,
}: Props) {
  const { activities } = useActivities();
  const activity = activities?.find((x) => x.id === selectedActivity?.id);

  return (
    <Card sx={{ minWidth: 275, borderRadius: 3 }}>
      <CardMedia
        component="img"
        height="250"
        src={`/images/categoryImages/${activity?.category.toLowerCase()}.jpg`}
        alt={activity?.category}
      />
      <CardContent>
        <Typography variant="h5">{activity?.title}</Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: "light" }}>
          {activity?.date}
        </Typography>
        <Typography variant="body1">{activity?.description}</Typography>
      </CardContent>
      <CardActions>
        <Button onClick={() => onOpenForm?.(activity?.id)} color="primary">
          Edit
        </Button>
        <Button onClick={() => onCancel?.()} color="inherit">
          Cancel
        </Button>
      </CardActions>
    </Card>
  );
}
