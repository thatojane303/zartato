// SPDX-License-Identifier: MIT

pragma solidity ^0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title ZRT
/// @notice ZRT is a fixed-supply utility token for the ZarTATO community-action
/// ecosystem in South Africa. ZRT is not an investment, security, or
/// speculative asset.
/// @dev This contract has no mint or burn function, owner role, or upgrade
/// mechanism. The entire fixed supply is allocated to the deployer.
contract ZRT is ERC20 {
    /// @notice The permanent maximum and initial supply of ZRT.
    uint256 public constant FIXED_SUPPLY = 1_000_000_000 * 10 ** 18;

    /// @notice Deploys ZRT and assigns the complete fixed supply to the deployer.
    /// @dev The constructor is intentionally not parameterized. Deploying this
    /// contract again creates a separate fixed-supply instance.
    constructor() ERC20("ZarTATO", "ZRT") {
        _mint(msg.sender, FIXED_SUPPLY);
    }
}
