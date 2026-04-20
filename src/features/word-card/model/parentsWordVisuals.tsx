import {
  AppleIcon,
  BananaIcon,
  CarrotIcon,
  CryingIcon,
  DadIcon,
  DovesIcon,
  FamilyIcon,
  GroceryIcon,
  HappinessIcon,
  HomeIcon,
  LoveIcon,
  MomIcon,
  PencilIcon,
  RobotIcon,
  SisterIcon,
  SonIcon,
  SportsIcon,
  StrawberryIcon,
  ToothIcon,
  WritingIcon,
} from "@/shared/assets/icons";
import type { ReactNode } from "react";

export const PARENTS_WORD_ICON_KEY = {
  APPLE: "apple",
  BANANA: "banana",
  CARROT: "carrot",
  CRYING: "crying",
  DAD: "dad",
  HAPPINESS: "happiness",
  LOVE: "love",
  MOM: "mom",
  PENCIL: "pencil",
  ROBOT: "robot",
  SISTER: "sister",
  SON: "son",
  STRAWBERRY: "strawberry",
  TOOTH: "tooth",
  WRITING: "writing",
} as const;

export type ParentsWordIconKey =
  (typeof PARENTS_WORD_ICON_KEY)[keyof typeof PARENTS_WORD_ICON_KEY];

export function renderParentsCategoryIcon(
  categoryId: string,
  size = 28,
): ReactNode {
  switch (categoryId) {
    case "family":
      return <FamilyIcon height={size} width={size} />;
    case "food":
      return <GroceryIcon height={size} width={size} />;
    case "emotion":
      return <DovesIcon height={size} width={size} />;
    case "activity":
      return <SportsIcon height={size} width={size} />;
    case "place":
      return <HomeIcon height={size} width={size} />;
    default:
      return <PencilIcon height={size} width={size} />;
  }
}

export function renderParentsWordIcon(
  iconKey: ParentsWordIconKey,
  size = 20,
): ReactNode {
  switch (iconKey) {
    case PARENTS_WORD_ICON_KEY.APPLE:
      return <AppleIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.BANANA:
      return <BananaIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.CARROT:
      return <CarrotIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.CRYING:
      return <CryingIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.DAD:
      return <DadIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.HAPPINESS:
      return <HappinessIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.LOVE:
      return <LoveIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.MOM:
      return <MomIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.ROBOT:
      return <RobotIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.SISTER:
      return <SisterIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.SON:
      return <SonIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.STRAWBERRY:
      return <StrawberryIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.TOOTH:
      return <ToothIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.WRITING:
      return <WritingIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.PENCIL:
    default:
      return <PencilIcon height={size} width={size} />;
  }
}
