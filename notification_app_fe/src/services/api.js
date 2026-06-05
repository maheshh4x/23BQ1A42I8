const TOKEN = import.meta.env.VITE_API_TOKEN;

export const fetchNotifications = async () => {
  const response = await fetch(
    "http://4.224.186.213/evaluation-service/notifications",
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await response.json();
  return data.notifications;
};