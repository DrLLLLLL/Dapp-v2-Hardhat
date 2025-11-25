import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const Product = await hre.ethers.getContractFactory("Product");
  const product = await Product.deploy();

  await product.waitForDeployment();

  console.log("Product contract address:", await product.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});