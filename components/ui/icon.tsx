type IconName =
  | "fuel"
  | "star-outline"
  | "star-filled"
  | "location"
  | "close"
  | "transmission"
  | "vehicle";

type IconProps = {
  name: IconName;
  className?: string;
  width?: number;
  height?: number;
};

export function Icon({
  name,
  className,
  width = 20,
  height = 20,
}: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={width}
      height={height}
    >
      <use href={`/icons/sprite.svg#icon-${name}`} />
    </svg>
  );
}
