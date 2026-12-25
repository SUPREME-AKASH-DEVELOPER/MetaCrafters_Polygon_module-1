const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("StreetNft", () => {
  let nft, owner, other;
  beforeEach(async () => {
    [owner, other] = await ethers.getSigners();
    nft = await ethers.deployContract("StreetNft");
  });

  it("mints a batch and remembers each picture and prompt", async () => {
    await nft.batchMintNFT(["ipfs://a", "ipfs://b"], ["a wet road", "a dry road"]);
    await nft.batchMintNFT(["ipfs://c"], ["a snowy road"]);
    expect(await nft.balanceOf(owner.address)).to.equal(3);
    expect(await nft.tokenURI(2)).to.equal("ipfs://c");
    expect(await nft.promptDescription(1)).to.equal("a dry road");
  });

  it("needs one prompt for every picture", async () => {
    await expect(nft.batchMintNFT(["ipfs://a"], [])).to.be.revertedWith("Mismatched arrays length");
  });

  it("lets only the owner mint", async () => {
    await expect(nft.connect(other).batchMintNFT(["ipfs://a"], ["x"])).to.be.revertedWithCustomError(nft, "OwnableUnauthorizedAccount");
  });

  it("knows nothing about a token that doesn't exist", async () => {
    await expect(nft.tokenURI(0)).to.be.revertedWith("ERC721Metadata: URI query for nonexistent token");
  });
});
