import type { ChildProfile, ChildSex } from "../api";

export type ChildProfileReadModel = {
  babyId: number;
  birth: string;
  createdAt: string;
  name: string;
  sex: ChildSex;
  updatedAt: string;
};

export const createChildProfileReadModel = ({
  baby_id: babyId,
  baby_name: name,
  birth,
  created_at: createdAt,
  sex,
  updated_at: updatedAt,
}: ChildProfile): ChildProfileReadModel => {
  return {
    babyId,
    birth,
    createdAt,
    name,
    sex,
    updatedAt,
  };
};
