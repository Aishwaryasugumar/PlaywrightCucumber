module.exports = {
  default: {
    requireModule: ["ts-node/register"],
    require: [
      "features/stepDefinitions/*.ts",
      "utils/hooks.ts"
    ],
    paths: ["features/*.feature"],
    format: ["progress"]
  }
};