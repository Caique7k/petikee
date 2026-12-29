"use client";

import {
  ArrowDown,
  ArrowUpRight,
  CalendarBlank,
  Cookie,
  BowlFood,
  Drop,
  HeartStraight,
  InstagramLogo,
  MapPin,
  SoccerBall,
  Tag,
  WhatsappLogo,
  type Icon,
  type IconProps,
} from "@phosphor-icons/react";

const icons = {
  "arrow-down": ArrowDown,
  "arrow-up-right": ArrowUpRight,
  "bowl-food": BowlFood,
  calendar: CalendarBlank,
  cookie: Cookie,
  drop: Drop,
  heart: HeartStraight,
  instagram: InstagramLogo,
  "map-pin": MapPin,
  "soccer-ball": SoccerBall,
  tag: Tag,
  whatsapp: WhatsappLogo,
} satisfies Record<string, Icon>;

export type PetikeeIconName = keyof typeof icons;

type PetikeeIconProps = { name: PetikeeIconName } & IconProps;

export function PetikeeIcon({ name, ...props }: PetikeeIconProps) {
  const IconComponent = icons[name];
  return <IconComponent {...props} />;
}
