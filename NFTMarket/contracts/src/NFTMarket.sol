// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract NFTMarket {
    IERC20 public paymentToken;

    struct Listing {
        address seller;
        address nftContract;
        uint256 tokenId;
        uint256 price;
        bool active;
    }

    mapping(bytes32 => Listing) public listings;

    // 📢 事件
    event NFTListed(
        bytes32 indexed listingId,
        address indexed seller,
        uint256 tokenId,
        uint256 price
    );

    event NFTBought(
        bytes32 indexed listingId,
        address indexed buyer,
        address indexed seller,
        uint256 tokenId,
        uint256 price
    );

    constructor(address _paymentToken) {
        paymentToken = IERC20(_paymentToken);
    }

    // 上架
    function list(
        address nftContract,
        uint256 tokenId,
        uint256 price
    ) external returns (bytes32) {
        require(price > 0, "Price must be > 0");

        bytes32 listingId = keccak256(
            abi.encodePacked(nftContract, tokenId, msg.sender, block.timestamp)
        );

        listings[listingId] = Listing({
            seller: msg.sender,
            nftContract: nftContract,
            tokenId: tokenId,
            price: price,
            active: true
        });

        IERC721(nftContract).transferFrom(msg.sender, address(this), tokenId);

        // 📢 触发事件
        emit NFTListed(listingId, msg.sender, tokenId, price);

        return listingId;
    }

    // 购买
    function buyNFT(bytes32 listingId) external {
        Listing storage listing = listings[listingId];
        require(listing.active, "Not active");

        listing.active = false;

        paymentToken.transferFrom(msg.sender, listing.seller, listing.price);
        IERC721(listing.nftContract).transferFrom(address(this), msg.sender, listing.tokenId);

        // 📢 触发事件
        emit NFTBought(listingId, msg.sender, listing.seller, listing.tokenId, listing.price);
    }
}
