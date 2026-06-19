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
import GreenSvg from "@/shared/assets/icons/Green.svg";
import AngryPng from "@/shared/assets/icons/icon-angry.png";
import BagPng from "@/shared/assets/icons/icon-bag.png";
import BreadPng from "@/shared/assets/icons/icon-bread.png";
import ClothesPng from "@/shared/assets/icons/icon-clothes.png";
import DollPng from "@/shared/assets/icons/icon-doll.png";
import HungryPng from "@/shared/assets/icons/icon-hungry.png";
import JuicePng from "@/shared/assets/icons/icon-juice.png";
import KimbapPng from "@/shared/assets/icons/icon-kimbap.png";
import RicePng from "@/shared/assets/icons/icon-rice.png";
import SadPng from "@/shared/assets/icons/icon-sad.png";
import SleepyPng from "@/shared/assets/icons/icon-sleepy.png";
import ToyPng from "@/shared/assets/icons/icon-toy.png";
import TvPng from "@/shared/assets/icons/icon-tv.png";
import WaterPng from "@/shared/assets/icons/icon-water.png";
import type { ReactNode } from "react";
import { Image } from "react-native";

export const PARENTS_WORD_ICON_KEY = {
  APPLE: "apple",
  BANANA: "banana",
  CARROT: "carrot",
  CRYING: "crying",
  DAD: "dad",
  DOLL: "doll",
  BAG: "bag",
  BREAD: "bread",
  CLOTHES: "clothes",
  HOME: "home",
  HAPPINESS: "happiness",
  HUNGRY: "hungry",
  JUICE: "juice",
  KIMBAP: "kimbap",
  LOVE: "love",
  MOM: "mom",
  PENCIL: "pencil",
  RICE: "rice",
  ROBOT: "robot",
  SAD: "sad",
  SISTER: "sister",
  SLEEPY: "sleepy",
  SON: "son",
  SPORTS: "sports",
  STRAWBERRY: "strawberry",
  TOOTH: "tooth",
  TOY: "toy",
  TV: "tv",
  WATER: "water",
  WRITING: "writing",
} as const;

export type ParentsWordIconKey =
  (typeof PARENTS_WORD_ICON_KEY)[keyof typeof PARENTS_WORD_ICON_KEY];

function renderPngIcon(source: number, size: number) {
  return (
    <Image
      resizeMode="contain"
      source={source}
      style={{ height: size, width: size }}
    />
  );
}

function renderGreenSvgIcon(size: number) {
  return <GreenSvg height={size} width={size} />;
}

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
    case PARENTS_WORD_ICON_KEY.BAG:
      return renderPngIcon(BagPng, size);
    case PARENTS_WORD_ICON_KEY.BANANA:
      return <BananaIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.BREAD:
      return renderPngIcon(BreadPng, size);
    case PARENTS_WORD_ICON_KEY.CARROT:
      return <CarrotIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.CLOTHES:
      return renderPngIcon(ClothesPng, size);
    case PARENTS_WORD_ICON_KEY.CRYING:
      return <CryingIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.DAD:
      return <DadIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.DOLL:
      return renderPngIcon(DollPng, size);
    case PARENTS_WORD_ICON_KEY.HOME:
      return <HomeIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.HAPPINESS:
      return <HappinessIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.HUNGRY:
      return renderPngIcon(HungryPng, size);
    case PARENTS_WORD_ICON_KEY.JUICE:
      return renderPngIcon(JuicePng, size);
    case PARENTS_WORD_ICON_KEY.KIMBAP:
      return renderPngIcon(KimbapPng, size);
    case PARENTS_WORD_ICON_KEY.LOVE:
      return <LoveIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.MOM:
      return <MomIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.RICE:
      return renderPngIcon(RicePng, size);
    case PARENTS_WORD_ICON_KEY.ROBOT:
      return <RobotIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.SAD:
      return renderPngIcon(SadPng, size);
    case PARENTS_WORD_ICON_KEY.SISTER:
      return <SisterIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.SLEEPY:
      return renderPngIcon(SleepyPng, size);
    case PARENTS_WORD_ICON_KEY.SON:
      return <SonIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.SPORTS:
      return <SportsIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.STRAWBERRY:
      return <StrawberryIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.TOOTH:
      return <ToothIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.TOY:
      return renderPngIcon(ToyPng, size);
    case PARENTS_WORD_ICON_KEY.TV:
      return renderPngIcon(TvPng, size);
    case PARENTS_WORD_ICON_KEY.WATER:
      return renderPngIcon(WaterPng, size);
    case PARENTS_WORD_ICON_KEY.WRITING:
      return <WritingIcon height={size} width={size} />;
    case PARENTS_WORD_ICON_KEY.ANGRY:
      return renderPngIcon(AngryPng, size);
    case PARENTS_WORD_ICON_KEY.PENCIL:
    default:
      return <PencilIcon height={size} width={size} />;
  }
}

export function renderParentsWordVisual({
  iconKey,
  imageUrl,
  size = 20,
}: {
  iconKey: ParentsWordIconKey;
  imageUrl?: string | null;
  size?: number;
}): ReactNode {
  const normalizedImageUrl = imageUrl?.trim();

  if (normalizedImageUrl) {
    return (
      <Image
        resizeMode="contain"
        source={{ uri: normalizedImageUrl }}
        style={{
          borderRadius: size / 5,
          height: size,
          width: size,
        }}
      />
    );
  }

  if (iconKey === PARENTS_WORD_ICON_KEY.PENCIL) {
    return renderGreenSvgIcon(size);
  }

  return renderParentsWordIcon(iconKey, size);
}
