const hre = require("hardhat");

async function deployZRT() {
  const ZRT = await hre.ethers.getContractFactory("ZRT");
  const zrt = await ZRT.deploy();
  await zrt.waitForDeployment();
  return zrt;
}

async function main() {
  const zrt = await deployZRT();
  console.log(`ZRT deployed to ${await zrt.getAddress()}`);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = { deployZRT };
