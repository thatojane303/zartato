const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ZRT", function () {
  async function deployFixture() {
    const [deployer, recipient, other] = await ethers.getSigners();
    const ZRT = await ethers.getContractFactory("ZRT");
    const zrt = await ZRT.deploy();
    await zrt.waitForDeployment();
    return { zrt, deployer, recipient, other };
  }

  it("mints the complete fixed supply to the deployer", async function () {
    const { zrt, deployer } = await deployFixture();
    const supply = await zrt.FIXED_SUPPLY();

    expect(await zrt.totalSupply()).to.equal(supply);
    expect(await zrt.balanceOf(deployer.address)).to.equal(supply);
  });

  it("transfers tokens and emits Transfer", async function () {
    const { zrt, deployer, recipient } = await deployFixture();
    const amount = ethers.parseEther("100");

    await expect(zrt.transfer(recipient.address, amount))
      .to.emit(zrt, "Transfer")
      .withArgs(deployer.address, recipient.address, amount);

    expect(await zrt.balanceOf(recipient.address)).to.equal(amount);
  });

  it("rejects transfers to the zero address", async function () {
    const { zrt } = await deployFixture();

    await expect(zrt.transfer(ethers.ZeroAddress, 1))
      .to.be.revertedWithCustomError(zrt, "ERC20InvalidReceiver")
      .withArgs(ethers.ZeroAddress);
  });

  it("rejects transfers exceeding the sender balance", async function () {
    const { zrt, deployer, recipient } = await deployFixture();

    await expect(
      zrt.connect(recipient).transfer(deployer.address, 1)
    )
      .to.be.revertedWithCustomError(zrt, "ERC20InsufficientBalance")
      .withArgs(recipient.address, 0, 1);
  });

  it("does not mint or burn supply through public operations", async function () {
    const { zrt, recipient, other } = await deployFixture();
    const supply = await zrt.totalSupply();

    await zrt.transfer(recipient.address, ethers.parseEther("1"));
    await zrt.connect(recipient).transfer(other.address, ethers.parseEther("1"));

    expect(await zrt.totalSupply()).to.equal(supply);
  });
});
