export const getDisplayName = (user) => {
  if (!user) return "";
  const name = [user.firstname, user.lastname].filter(Boolean).join(" ").trim();
  return name || user.email || "Account";
};

export const getInitials = (user) => {
  if (!user) return "NR";
  const initials = [user.firstname, user.lastname]
    .filter(Boolean)
    .map((part) => part.trim().charAt(0))
    .join("")
    .toUpperCase();
  if (initials) return initials.slice(0, 2);
  return (user.email || "NR").slice(0, 2).toUpperCase();
};
