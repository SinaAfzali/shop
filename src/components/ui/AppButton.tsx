import Button, { type ButtonProps } from "@mui/material/Button";

type AppButtonIntent = "primary" | "secondary" | "quiet";

type AppButtonProps = ButtonProps & {
  intent?: AppButtonIntent;
};

export default function AppButton({
  intent = "primary",
  variant,
  color,
  ...props
}: AppButtonProps) {
  const resolvedVariant = variant ?? (intent === "quiet" ? "soft" : "contained");
  const resolvedColor = color ?? (intent === "secondary" ? "secondary" : "primary");

  return <Button variant={resolvedVariant} color={resolvedColor} {...props} />;
}
