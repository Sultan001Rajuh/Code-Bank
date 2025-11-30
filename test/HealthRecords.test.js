
const { expect } = require("chai");

describe("HealthRecords", function () {
  it("stores and retrieves records", async function () {
    const Contract = await ethers.getContractFactory("HealthRecords");
    const c = await Contract.deploy();
    const [owner, user] = await ethers.getSigners();

    await c.addRecord(user.address, "Blood pressure normal");
    const rec = await c.getRecords(user.address);

    expect(rec.length).to.equal(1);
  });

  it("emits event", async function () {
    const Contract = await ethers.getContractFactory("HealthRecords");
    const c = await Contract.deploy();
    const [owner, user] = await ethers.getSigners();

    await expect(c.addRecord(user.address, "OK"))
      .to.emit(c, "RecordAdded");
  });
});
