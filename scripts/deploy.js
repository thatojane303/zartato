const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function deployZRT() {
  const ZRT = await hre.ethers.getContractFactory("ZRT");
  const zrt = await ZRT.deploy();
  await zrt.waitForDeployment();
  return zrt;
}

async function main() {
  const zrt = await deployZRT();
  const address = await zrt.getAddress();
  const deployment = await zrt.deploymentTransaction().wait();
  const network = await hre.ethers.provider.getNetwork();

  const metadata = {
    network: hre.network.name,
    chainId: Number(network.chainId),
    contract: "ZRT",
    address,
    deployTransactionHash: deployment.hash,
    compiler: "0.8.26",
    fixedSupply: (await zrt.FIXED_SUPPLY()).toString()
  };

  const outputDirectory = path.join(__dirname, "..", "deployments");
  fs.mkdirSync(outputDirectory, { recursive: true });
  fs.writeFileSync(
    path.join(outputDirectory, `${hre.network.name}.json`),
    `${JSON.stringify(metadata, null, 2)}\n`
  );

  console.log(`ZRT deployed to ${address}`);
  console.log(`Deployment metadata written to deployments/${hre.network.name}.json`);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}

module.exports = { deployZRT };
