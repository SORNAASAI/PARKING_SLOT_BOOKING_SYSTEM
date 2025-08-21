import React from "react";
import { List, ListItem, ListItemText, Typography, Button } from "@mui/material";
import { useNotifications } from "../../context/NotificationContext";

const NotificationList = () => {
  const { notifications, markNotificationAsRead } = useNotifications();

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h5" gutterBottom>Notifications</Typography>
      <List>
        {notifications.map((n) => (
          <ListItem key={n.id} divider>
            <ListItemText
              primary={n.message}
              secondary={new Date(n.createdAt).toLocaleString()}
              style={{ fontWeight: n.read ? "normal" : "bold" }}
            />
            {!n.read && (
              <Button variant="outlined" size="small" onClick={() => markNotificationAsRead(n.id)}>
                Mark as Read
              </Button>
            )}
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default NotificationList;
