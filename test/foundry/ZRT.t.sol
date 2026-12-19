// SPDX-License-Identifier: MIT

pragma solidity ^0.8.26;

import "forge-std/Test.sol";
import "../../contracts/ZRT.sol";

contract ZRTInvariantTest is Test {
    ZRT internal zrt;
    uint256 internal constant FIXED_SUPPLY = 1_000_000_000 * 10 ** 18;

    function setUp() public {
        zrt = new ZRT();
    }

    function invariant_fixedSupplyNeverChanges() public view {
        assertEq(zrt.totalSupply(), FIXED_SUPPLY);
    }

    function testFuzz_transferPreservesSupply(uint256 amount) public {
        address recipient = makeAddr("recipient");
        amount = bound(amount, 0, zrt.balanceOf(address(this)));

        zrt.transfer(recipient, amount);

        assertEq(zrt.totalSupply(), FIXED_SUPPLY);
    }

    function testFuzz_allowanceAndTransfer(address spender, uint256 amount) public {
        vm.assume(spender != address(0));
        vm.assume(spender != address(this));
        amount = bound(amount, 0, zrt.balanceOf(address(this)));

        zrt.approve(spender, amount);
        assertEq(zrt.allowance(address(this), spender), amount);
    }
}
