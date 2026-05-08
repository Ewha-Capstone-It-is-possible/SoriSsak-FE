const DEFAULT_TEST_BABY_ID = 3;

const createTestBabyId = () => {
  const configuredTestBabyId = Number.parseInt(
    process.env.EXPO_PUBLIC_TEST_BABY_ID ?? "",
    10,
  );

  if (Number.isNaN(configuredTestBabyId) || configuredTestBabyId <= 0) {
    return DEFAULT_TEST_BABY_ID;
  }

  return configuredTestBabyId;
};

export const TEST_BABY_ID = createTestBabyId();
