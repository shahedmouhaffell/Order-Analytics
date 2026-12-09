import { createDefaultEsmPreset } from "ts-jest";

const preset = createDefaultEsmPreset();

export default {
  ...preset,
  testEnvironment: "node",
  testMatch: ["<rootDir>/tests/**/*.test.ts"],
  extensionsToTreatAsEsm: [".ts"],
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
};
