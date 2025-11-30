
async function main() {
  const Contract = await ethers.getContractFactory("HealthRecords");
  const c = await Contract.deploy();
  await c.waitForDeployment();
  console.log("Deployed at:", c.target);
}
main();
